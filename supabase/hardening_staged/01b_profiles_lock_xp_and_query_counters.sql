-- ============================================================================
-- STAGE 01b (RUN ONLY AFTER DEPLOY 2 IS LIVE): LOCK XP & AI QUERY COUNTERS
-- Requires Deploy 2 server routes (`/api/chat`, `/api/library/progress`,
-- `/api/xp/award`, `/api/quiz/submit`, `src/lib/xp.ts`) to use `getAdminClient()`.
-- ============================================================================

-- 1. Narrow authenticated column GRANT UPDATE strictly to harmless user profile fields
REVOKE UPDATE ON public.profiles FROM authenticated;

GRANT UPDATE (
  full_name,
  avatar_url,
  bio,
  goals,
  college_name,
  education_level,
  branch,
  graduation_year,
  target_path,
  updated_at
) ON public.profiles TO authenticated;

-- 2. Upgrade trigger to ALSO lock xp_points, queries_used, streaks, and completion counters
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  IF session_user IN ('postgres', 'supabase_admin')
     OR current_setting('role', true) = 'service_role' THEN
    RETURN NEW;
  END IF;

  IF OLD.role IS DISTINCT FROM NEW.role THEN
    RAISE EXCEPTION 'Unauthorized: role cannot be modified directly.';
  END IF;
  IF OLD.is_hod IS DISTINCT FROM NEW.is_hod THEN
    RAISE EXCEPTION 'Unauthorized: is_hod cannot be modified directly.';
  END IF;
  IF OLD.is_recruiter IS DISTINCT FROM NEW.is_recruiter THEN
    RAISE EXCEPTION 'Unauthorized: is_recruiter cannot be modified directly.';
  END IF;
  IF OLD.recruiter_company IS DISTINCT FROM NEW.recruiter_company THEN
    RAISE EXCEPTION 'Unauthorized: recruiter_company cannot be modified directly.';
  END IF;
  IF OLD.is_hod IS TRUE AND OLD.college_name IS DISTINCT FROM NEW.college_name THEN
    RAISE EXCEPTION 'Unauthorized: college_name cannot be changed for HOD accounts.';
  END IF;
  IF OLD.subscription_status IS DISTINCT FROM NEW.subscription_status THEN
    RAISE EXCEPTION 'Unauthorized: subscription_status cannot be modified directly.';
  END IF;
  IF OLD.subscription_end_date IS DISTINCT FROM NEW.subscription_end_date THEN
    RAISE EXCEPTION 'Unauthorized: subscription_end_date cannot be modified directly.';
  END IF;
  IF OLD.razorpay_payment_id IS DISTINCT FROM NEW.razorpay_payment_id THEN
    RAISE EXCEPTION 'Unauthorized: razorpay_payment_id cannot be modified directly.';
  END IF;
  IF OLD.razorpay_order_id IS DISTINCT FROM NEW.razorpay_order_id THEN
    RAISE EXCEPTION 'Unauthorized: razorpay_order_id cannot be modified directly.';
  END IF;
  IF OLD.xp_points IS DISTINCT FROM NEW.xp_points THEN
    RAISE EXCEPTION 'Unauthorized: xp_points cannot be modified directly.';
  END IF;
  IF OLD.queries_used IS DISTINCT FROM NEW.queries_used THEN
    RAISE EXCEPTION 'Unauthorized: queries_used cannot be modified directly.';
  END IF;
  IF OLD.queries_reset_at IS DISTINCT FROM NEW.queries_reset_at THEN
    RAISE EXCEPTION 'Unauthorized: queries_reset_at cannot be modified directly.';
  END IF;
  IF OLD.total_ai_queries IS DISTINCT FROM NEW.total_ai_queries THEN
    RAISE EXCEPTION 'Unauthorized: total_ai_queries cannot be modified directly.';
  END IF;
  IF OLD.current_streak IS DISTINCT FROM NEW.current_streak
     OR OLD.longest_streak IS DISTINCT FROM NEW.longest_streak
     OR OLD.last_active_date IS DISTINCT FROM NEW.last_active_date THEN
    RAISE EXCEPTION 'Unauthorized: streak fields cannot be modified directly.';
  END IF;
  IF OLD.total_lessons_completed IS DISTINCT FROM NEW.total_lessons_completed
     OR OLD.total_quizzes_passed IS DISTINCT FROM NEW.total_quizzes_passed THEN
    RAISE EXCEPTION 'Unauthorized: completion counters cannot be modified directly.';
  END IF;

  RETURN NEW;
END;
$$;
