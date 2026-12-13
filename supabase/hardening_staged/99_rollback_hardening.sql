-- ============================================================================
-- STAGE 99: EMERGENCY ROLLBACK SCRIPT (REVERSES STAGES 01–05 IF NEEDED)
-- Re-run only if an unexpected client regression occurs before code updates.
-- Prefer fixing client callers or using Stage 00 exported DDL to match exact
-- prior state.
-- ============================================================================

-- Rollback Stage 01 (profiles column privileges & trigger)
DROP TRIGGER IF EXISTS trg_protect_profile_sensitive_columns ON public.profiles;
DROP POLICY IF EXISTS "profiles_insert_own_safe" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_own_safe" ON public.profiles;
DROP POLICY IF EXISTS "profiles_select_temp_until_stage02" ON public.profiles;
GRANT INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

-- Rollback Stage 02 (profiles SELECT & view)
DROP VIEW IF EXISTS public.public_profiles;
DROP POLICY IF EXISTS "profiles_select_own_only" ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

-- Rollback Stage 03 (quizzes & quiz_questions)
DROP POLICY IF EXISTS "quizzes_select_published_only" ON public.quizzes;
CREATE POLICY "Public can view quizzes"
  ON public.quizzes FOR SELECT USING (true);
DROP POLICY IF EXISTS "quiz_questions_select_published_only" ON public.quiz_questions;
CREATE POLICY "Public can view quiz_questions"
  ON public.quiz_questions FOR SELECT USING (true);

-- Rollback Stage 04 (user_badges & study_group_members)
DROP POLICY IF EXISTS "user_badges_select_own_only" ON public.user_badges;
CREATE POLICY "Users can view user badges"
  ON public.user_badges FOR SELECT USING (true);
DROP POLICY IF EXISTS "study_group_members_select_own_only" ON public.study_group_members;
CREATE POLICY "Study group memberships are viewable by everyone"
  ON public.study_group_members FOR SELECT USING (true);

-- Note: Stage 05 RPC revokes should NOT be rolled back broadly without checking
-- Stage 00 routine_privileges export; keep payment/admin RPCs locked to service_role.
