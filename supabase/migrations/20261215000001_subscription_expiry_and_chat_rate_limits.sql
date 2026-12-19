BEGIN;

-- ============================================================================
-- MIGRATION: Enforce Premium subscription_end_date in RLS & Add Atomic AI Chat Rate Limits
-- Verified against live `pg_policies` output (2026-12-16):
--   lessons had: "Free lessons are publicly readable", "Public can view published lessons"
--   videos had:  "Allow public read access to academically approved videos",
--                "Free videos are publicly readable", "Public can view videos"
-- Review carefully before running in Supabase SQL Editor.
-- ============================================================================

-- 1. Enforce subscription_end_date on `public.lessons`
-- Drops status-only and unfiltered published policies; adds strict expiry-checked
-- read policy plus staff draft-visibility policy.
-- Rule: NULL subscription_end_date NEVER grants Premium access.
DROP POLICY IF EXISTS "Free lessons are publicly readable" ON public.lessons;
DROP POLICY IF EXISTS "Public can view published lessons" ON public.lessons;
DROP POLICY IF EXISTS "Staff can view all lessons" ON public.lessons;

CREATE POLICY "Free lessons are publicly readable"
  ON public.lessons
  FOR SELECT
  USING (
    is_published = true
    AND (
      COALESCE(is_premium, false) = false
      OR (
        auth.uid() IS NOT NULL
        AND EXISTS (
          SELECT 1
          FROM public.profiles p
          WHERE p.id = auth.uid()
            AND p.subscription_status IN ('premium', 'active')
            AND p.subscription_end_date IS NOT NULL
            AND p.subscription_end_date > NOW()
        )
      )
    )
  );

CREATE POLICY "Staff can view all lessons"
  ON public.lessons
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role IN ('admin', 'content_reviewer', 'editor')
    )
  );

-- 2. Enforce subscription_end_date on `public.videos`
-- Drops all 3 existing bypass/status-only SELECT policies; adds strict expiry-checked
-- read policy plus staff draft-visibility policy.
DROP POLICY IF EXISTS "Public can view videos" ON public.videos;
DROP POLICY IF EXISTS "Allow public read access to academically approved videos" ON public.videos;
DROP POLICY IF EXISTS "Free videos are publicly readable" ON public.videos;
DROP POLICY IF EXISTS "Staff can view all videos" ON public.videos;

CREATE POLICY "Free videos are publicly readable"
  ON public.videos
  FOR SELECT
  USING (
    status = 'published'
    AND embed_status IN ('working', 'blocked')
    AND academic_review_status IN ('approved', 'approved_with_caveat')
    AND (
      COALESCE(is_premium, false) = false
      OR (
        auth.uid() IS NOT NULL
        AND EXISTS (
          SELECT 1
          FROM public.profiles p
          WHERE p.id = auth.uid()
            AND p.subscription_status IN ('premium', 'active')
            AND p.subscription_end_date IS NOT NULL
            AND p.subscription_end_date > NOW()
        )
      )
    )
  );

CREATE POLICY "Staff can view all videos"
  ON public.videos
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role IN ('admin', 'content_reviewer', 'editor')
    )
  );

-- 3. Keep internal helper `can_access_lesson` consistent with expiry enforcement
-- (Execution remains revoked from PUBLIC, anon, and authenticated via Stage 05.)
CREATE OR REPLACE FUNCTION public.can_access_lesson(p_user_id UUID, p_lesson_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_is_premium_lesson BOOLEAN;
  v_is_published BOOLEAN;
  v_has_active_pass BOOLEAN;
BEGIN
  SELECT is_premium, is_published
  INTO v_is_premium_lesson, v_is_published
  FROM public.lessons
  WHERE id = p_lesson_id;

  IF NOT FOUND OR COALESCE(v_is_published, false) = false THEN
    RETURN false;
  END IF;

  IF COALESCE(v_is_premium_lesson, false) = false THEN
    RETURN true;
  END IF;

  IF p_user_id IS NULL THEN
    RETURN false;
  END IF;

  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = p_user_id
      AND p.subscription_status IN ('premium', 'active')
      AND p.subscription_end_date IS NOT NULL
      AND p.subscription_end_date > NOW()
  ) INTO v_has_active_pass;

  RETURN COALESCE(v_has_active_pass, false);
END;
$$;

REVOKE ALL ON FUNCTION public.can_access_lesson(UUID, UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.can_access_lesson(UUID, UUID) TO service_role;

-- 4. Atomic AI Tutor rate-limit counters (serverless-safe across all instances;
-- expired rows > 2 days old are pruned daily by /api/cron/expire-subscriptions)
CREATE TABLE IF NOT EXISTS public.ai_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 0,
  window_expires_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.ai_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ai_rate_limits FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.consume_ai_rate_limit(
  p_bucket_key TEXT,
  p_limit INTEGER,
  p_window_seconds INTEGER
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_new_expiry TIMESTAMPTZ := NOW() + make_interval(secs => GREATEST(1, p_window_seconds));
  v_count INTEGER;
  v_expiry TIMESTAMPTZ;
BEGIN
  INSERT INTO public.ai_rate_limits (bucket_key, request_count, window_expires_at, updated_at)
  VALUES (p_bucket_key, 1, v_new_expiry, v_now)
  ON CONFLICT (bucket_key) DO UPDATE
  SET
    request_count = CASE
      WHEN public.ai_rate_limits.window_expires_at <= v_now THEN 1
      WHEN public.ai_rate_limits.request_count <= p_limit THEN public.ai_rate_limits.request_count + 1
      ELSE public.ai_rate_limits.request_count
    END,
    window_expires_at = CASE
      WHEN public.ai_rate_limits.window_expires_at <= v_now THEN v_new_expiry
      ELSE public.ai_rate_limits.window_expires_at
    END,
    updated_at = v_now
  RETURNING request_count, window_expires_at INTO v_count, v_expiry;

  RETURN jsonb_build_object(
    'allowed', v_count <= p_limit,
    'count', LEAST(v_count, p_limit),
    'limit', p_limit,
    'remaining', GREATEST(0, p_limit - v_count),
    'reset_at', v_expiry
  );
END;
$$;

REVOKE ALL ON FUNCTION public.consume_ai_rate_limit(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_rate_limit(TEXT, INTEGER, INTEGER) TO service_role;

COMMIT;
