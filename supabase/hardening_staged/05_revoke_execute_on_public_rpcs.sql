-- ============================================================================
-- STAGE 05: REVOKE PUBLIC / ANON / AUTHENTICATED EXECUTE ON INTERNAL RPCs
-- Verified across entire codebase: ZERO browser ('use client') files call .rpc().
-- All server-side callers (`challenges`, `challenges/review`, `community/events`,
-- `community/mentors`, and `payment/webhook`) invoke RPCs via `getAdminClient()`.
-- ============================================================================

DO $$
DECLARE
  fn RECORD;
BEGIN
  FOR fn IN
    SELECT p.oid::regprocedure AS sig, p.proname, p.prorettype
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public'
      AND p.proname = ANY (ARRAY[
        'activate_premium_entitlement',
        'award_xp',
        'reset_daily_queries',
        'rls_auto_enable',
        'process_payment_webhook_event',
        'can_access_lesson',
        'get_notes_summary',
        'get_user_subject_progress',
        'match_lesson_chunks',
        'increment_xp'
      ])
  LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', fn.sig);

    -- Event trigger functions (`event_trigger`) cannot be granted directly via RPC
    IF fn.prorettype <> 'event_trigger'::regtype THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', fn.sig);
    END IF;
  END LOOP;
END $$;
