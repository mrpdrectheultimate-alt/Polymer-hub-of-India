-- ============================================================
-- POLYMERHUB — EXACT 30-DAY / 365-DAY PASS & REFUND WEBHOOK SUPPORT
-- Migration: 20261211000001_webhook_30day_pass_and_refunds.sql
-- ============================================================

-- Ensure payment_history status allows 'refunded' alongside existing statuses
DO $$
DECLARE
  v_conname TEXT;
BEGIN
  FOR v_conname IN
    SELECT c.conname
    FROM pg_constraint c
    JOIN pg_class t ON c.conrelid = t.oid
    JOIN pg_namespace n ON t.relnamespace = n.oid
    WHERE n.nspname = 'public'
      AND t.relname = 'payment_history'
      AND c.contype = 'c'
      AND pg_get_constraintdef(c.oid) ILIKE '%status%'
  LOOP
    EXECUTE format('ALTER TABLE public.payment_history DROP CONSTRAINT %I', v_conname);
  END LOOP;

  ALTER TABLE public.payment_history
    ADD CONSTRAINT payment_history_status_check
    CHECK (status IN ('pending', 'success', 'failed', 'refunded'));
END $$;

CREATE OR REPLACE FUNCTION public.process_payment_webhook_event(
  p_event_id TEXT,
  p_event_type TEXT,
  p_payload_hash TEXT,
  p_user_id UUID,
  p_payment_id TEXT,
  p_order_id TEXT,
  p_amount NUMERIC,
  p_currency TEXT,
  p_status TEXT,
  p_plan TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_existing_event RECORD;
  v_resolved_user_id UUID;
  v_current_sub_end TIMESTAMPTZ;
  v_current_status TEXT;
  v_current_payment_id TEXT;
  v_base_date TIMESTAMPTZ;
  v_sub_end TIMESTAMPTZ;
  v_is_annual BOOLEAN;
BEGIN
  -- 1. Event-level Deduplication Check
  SELECT * INTO v_existing_event FROM public.payment_webhook_events WHERE event_id = p_event_id;
  IF FOUND THEN
    RETURN jsonb_build_object('status', 'duplicate_event', 'message', 'Webhook event already processed');
  END IF;

  -- 2. Log webhook event receipt
  INSERT INTO public.payment_webhook_events (event_id, event_type, payload_hash, processing_status)
  VALUES (p_event_id, p_event_type, p_payload_hash, 'received');

  -- Serialize concurrent events for the same payment/event to prevent double extension
  PERFORM pg_advisory_xact_lock(hashtext(COALESCE(p_payment_id, p_event_id)));

  -- 3. Process payment.captured or order.paid events
  IF p_event_type IN ('payment.captured', 'order.paid') THEN
    IF p_payment_id IS NOT NULL AND EXISTS (
      SELECT 1 FROM public.payment_history
      WHERE razorpay_payment_id = p_payment_id AND status = 'success'
    ) THEN
      UPDATE public.payment_webhook_events
      SET processing_status = 'processed', processed_at = NOW()
      WHERE event_id = p_event_id;

      RETURN jsonb_build_object('status', 'already_processed', 'message', 'Payment already applied');
    END IF;

    SELECT subscription_end_date, subscription_status
    INTO v_current_sub_end, v_current_status
    FROM public.profiles
    WHERE id = p_user_id;

    IF v_current_status = 'premium' AND v_current_sub_end IS NOT NULL AND v_current_sub_end > NOW() THEN
      v_base_date := v_current_sub_end;
    ELSE
      v_base_date := NOW();
    END IF;

    v_is_annual := (p_plan ILIKE '%annual%') OR (p_amount IN (1429, 142900));

    IF v_is_annual THEN
      v_sub_end := v_base_date + INTERVAL '365 days';
    ELSE
      v_sub_end := v_base_date + INTERVAL '30 days';
    END IF;

    UPDATE public.profiles
    SET
      subscription_status = 'premium',
      subscription_end_date = v_sub_end,
      razorpay_payment_id = p_payment_id,
      razorpay_order_id = p_order_id,
      updated_at = NOW()
    WHERE id = p_user_id;

    INSERT INTO public.payment_history (user_id, razorpay_order_id, razorpay_payment_id, amount, currency, status, plan, paid_at)
    VALUES (p_user_id, p_order_id, p_payment_id, p_amount, p_currency, 'success', p_plan, NOW())
    ON CONFLICT (razorpay_payment_id) DO UPDATE
    SET status = 'success', paid_at = NOW();

    UPDATE public.payment_webhook_events
    SET processing_status = 'processed', processed_at = NOW()
    WHERE event_id = p_event_id;

    RETURN jsonb_build_object(
      'status', 'success',
      'message', 'Entitlement updated and payment logged atomically',
      'plan', CASE WHEN v_is_annual THEN 'premium_annual' ELSE 'premium_monthly' END,
      'subscription_end_date', v_sub_end
    );

  ELSIF p_event_type = 'refund.processed' THEN
    v_resolved_user_id := p_user_id;
    IF v_resolved_user_id IS NULL AND p_payment_id IS NOT NULL THEN
      SELECT user_id
      INTO v_resolved_user_id
      FROM public.payment_history
      WHERE razorpay_payment_id = p_payment_id
      LIMIT 1;
    END IF;

    SELECT razorpay_payment_id
    INTO v_current_payment_id
    FROM public.profiles
    WHERE id = v_resolved_user_id;

    IF v_resolved_user_id IS NOT NULL AND (v_current_payment_id IS NULL OR p_payment_id IS NULL OR v_current_payment_id = p_payment_id) THEN
      UPDATE public.profiles
      SET
        subscription_status = 'free',
        subscription_end_date = NULL,
        updated_at = NOW()
      WHERE id = v_resolved_user_id;
    END IF;

    IF p_payment_id IS NOT NULL THEN
      UPDATE public.payment_history
      SET status = 'refunded'
      WHERE razorpay_payment_id = p_payment_id;
    END IF;

    UPDATE public.payment_webhook_events
    SET processing_status = 'processed', processed_at = NOW()
    WHERE event_id = p_event_id;

    RETURN jsonb_build_object('status', 'refund_processed', 'message', 'Refund logged and entitlement revoked');

  ELSIF p_event_type = 'payment.failed' THEN
    INSERT INTO public.payment_history (user_id, razorpay_order_id, razorpay_payment_id, amount, currency, status, plan, paid_at)
    VALUES (p_user_id, p_order_id, p_payment_id, p_amount, p_currency, 'failed', p_plan, NOW())
    ON CONFLICT (razorpay_payment_id) DO NOTHING;

    UPDATE public.payment_webhook_events
    SET processing_status = 'processed', processed_at = NOW()
    WHERE event_id = p_event_id;

    RETURN jsonb_build_object('status', 'success', 'message', 'Payment failure logged');

  ELSE
    UPDATE public.payment_webhook_events
    SET processing_status = 'processed', processed_at = NOW()
    WHERE event_id = p_event_id;

    RETURN jsonb_build_object('status', 'ignored', 'message', 'Event type ignored');
  END IF;

EXCEPTION WHEN OTHERS THEN
  UPDATE public.payment_webhook_events
  SET processing_status = 'failed'
  WHERE event_id = p_event_id;

  RAISE EXCEPTION 'Webhook atomic transaction failed: %', SQLERRM;
END;
$$;

REVOKE ALL ON FUNCTION public.process_payment_webhook_event(TEXT,TEXT,TEXT,UUID,TEXT,TEXT,NUMERIC,TEXT,TEXT,TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.process_payment_webhook_event(TEXT,TEXT,TEXT,UUID,TEXT,TEXT,NUMERIC,TEXT,TEXT,TEXT) TO service_role;
