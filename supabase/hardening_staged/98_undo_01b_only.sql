-- ============================================================================
-- UNDO STAGE 01b ONLY (RESTORES EXACT STAGE 01a STATE FOR `public.profiles`)
-- Does NOT touch Stage 01a role/billing locks, Stage 03 quiz policies, or
-- `20261215000001` lessons/videos/ai_rate_limits policies.
-- Wrap in BEGIN/COMMIT so privileges and trigger swap atomically.
-- ============================================================================

BEGIN;

-- 1. Restore Stage 01a column UPDATE grants on `public.profiles`
--    (adds back temporary counter columns without loosening role/billing locks)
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
  updated_at,
  xp_points,
  queries_used,
  queries_reset_at,
  total_ai_queries,
  current_streak,
  longest_streak,
  last_active_date,
  total_lessons_completed,
  total_quizzes_passed
) ON public.profiles TO authenticated;

-- 2. Restore exact Stage 01a `protect_profile_sensitive_columns()` trigger function
--    (keeps role, is_hod, is_recruiter, recruiter_company, college_name for HOD,
--     subscription_status, subscription_end_date, razorpay_payment_id, razorpay_order_id locked)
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

  RETURN NEW;
END;
$$;

COMMIT;
