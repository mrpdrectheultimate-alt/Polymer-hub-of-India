-- ============================================================================
-- STAGE 02 (RUN AFTER DEPLOY 2 IS LIVE): LOCK public.profiles SELECT + SAFE VIEW
-- Drops broad `SELECT` policies on `public.profiles` so anon/students can read
-- ONLY their own row, and creates `public.public_profiles` with display-name-only
-- projection (no full legal name + college_name pairing, no email, no billing/roles).
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 1. Drop ALL existing SELECT/ALL policies on public.profiles so no USING (true) policy survives
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND cmd IN ('SELECT', 'ALL')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.profiles', pol.policyname);
  END LOOP;
END $$;

-- 2. Lock direct profiles SELECT strictly to own row (or service_role)
CREATE POLICY "profiles_select_own_only"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id OR auth.role() = 'service_role');

-- 3. Public non-PII projection: first-name display_name + avatar + XP/progress only
-- Omits email, role, is_hod, is_recruiter, subscription_*, razorpay_*, and college_name.
DROP VIEW IF EXISTS public.public_profiles;
CREATE VIEW public.public_profiles
WITH (security_barrier = true) AS
SELECT
  id,
  COALESCE(NULLIF(split_part(trim(full_name), ' ', 1), ''), 'Learner') AS display_name,
  avatar_url,
  xp_points,
  current_streak,
  total_lessons_completed,
  total_quizzes_passed
FROM public.profiles;

REVOKE ALL ON public.public_profiles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_profiles TO service_role;

-- Also restrict any legacy `public.leaderboard` view from exposing full_name + college_name
DO $$
DECLARE
  rk CHAR;
BEGIN
  SELECT c.relkind INTO rk
  FROM pg_class c
  JOIN pg_namespace n ON c.relnamespace = n.oid
  WHERE n.nspname = 'public' AND c.relname = 'leaderboard';

  IF rk = 'v' THEN
    EXECUTE 'REVOKE ALL ON public.leaderboard FROM PUBLIC, anon, authenticated';
    EXECUTE 'GRANT SELECT ON public.leaderboard TO service_role';
  END IF;
END $$;
