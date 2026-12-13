-- ============================================================================
-- STAGE 01a (SAFE TO RUN BEFORE DEPLOY 2): LOCK ROLES, RECRUITER, HOD & BILLING
-- Closes the critical privilege-escalation holes (self-made admin, recruiter,
-- HOD, and free Premium) immediately without breaking `/api/chat`, `xp.ts`, or
-- `/api/library/progress` prior to Deploy 2.
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 1. Revoke broad table-level privileges; explicitly block DELETE from client roles
REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM PUBLIC, anon;
REVOKE UPDATE, DELETE ON public.profiles FROM authenticated;

-- Allow-list: harmless user-editable profile fields PLUS temporary counter fields
-- (xp_points / queries_used / streaks / totals remain granted ONLY until Stage 01b after Deploy 2)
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

-- 2. Dynamically drop ALL existing INSERT / UPDATE / ALL policies on public.profiles
--    (so no legacy permissive policy survives under any unknown policy name),
--    and preserve SELECT temporarily until Stage 02 locks SELECT to own-row only.
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND cmd IN ('INSERT', 'UPDATE', 'ALL')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.profiles', pol.policyname);
  END LOOP;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND cmd IN ('SELECT', 'ALL')
  ) THEN
    EXECUTE 'CREATE POLICY "profiles_select_temp_until_stage02" ON public.profiles FOR SELECT USING (true)';
  END IF;
END $$;

-- Restrict client self-INSERT so new profiles start strictly as free students
CREATE POLICY "profiles_insert_own_safe"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = id
    AND COALESCE(role, 'student') = 'student'
    AND COALESCE(is_hod, false) = false
    AND COALESCE(is_recruiter, false) = false
    AND COALESCE(subscription_status, 'free') = 'free'
    AND subscription_end_date IS NULL
    AND razorpay_payment_id IS NULL
    AND razorpay_order_id IS NULL
    AND COALESCE(xp_points, 0) = 0
    AND COALESCE(queries_used, 0) = 0
  );

-- 3. Restrict client UPDATE RLS policy to own row
CREATE POLICY "profiles_update_own_safe"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 4. BEFORE UPDATE trigger locking critical privilege and billing columns now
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

DROP TRIGGER IF EXISTS trg_protect_profile_sensitive_columns ON public.profiles;
CREATE TRIGGER trg_protect_profile_sensitive_columns
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_sensitive_columns();
