-- ============================================================================
-- STAGE 04: OWN-ROW ONLY ON student_dashboard_stats, subject_progress,
--           user_badges, AND study_group_members
-- NOTE: `student_dashboard_stats` and `subject_progress` may be SQL views on live DB.
-- This block inspects pg_class.relkind and applies security_invoker / revokes on
-- views OR RLS own-row policies on tables safely without crashing.
-- NOTE ON study_group_members: Strict `auth.uid() = user_id` hides peer members
-- on `/study-groups` (`src/app/study-groups/page.tsx:168`); move member roster
-- fetching to a server API route if keeping strict own-row SELECT.
-- ============================================================================

-- 1. student_dashboard_stats & subject_progress (table OR view)
DO $$
DECLARE
  obj TEXT;
  rk CHAR;
  pol RECORD;
BEGIN
  FOREACH obj IN ARRAY ARRAY['student_dashboard_stats', 'subject_progress']
  LOOP
    SELECT c.relkind INTO rk
    FROM pg_class c
    JOIN pg_namespace n ON c.relnamespace = n.oid
    WHERE n.nspname = 'public' AND c.relname = obj;

    IF rk = 'v' THEN
      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', obj);
      EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon', obj);
      EXECUTE format('GRANT SELECT ON public.%I TO authenticated, service_role', obj);
    ELSIF rk IN ('r', 'p') THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', obj);
      FOR pol IN
        SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = obj
      LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, obj);
      END LOOP;
      EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT USING (auth.uid() = user_id OR auth.role() = ''service_role'')', obj || '_select_own', obj);
      EXECUTE format('REVOKE INSERT, UPDATE, DELETE ON public.%I FROM PUBLIC, anon, authenticated', obj);
    END IF;
  END LOOP;
END $$;

-- 2. user_badges: own-row SELECT only; mutations by server/service_role only
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = 'user_badges'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.user_badges', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "user_badges_select_own_only"
  ON public.user_badges
  FOR SELECT
  USING (auth.uid() = user_id OR auth.role() = 'service_role');

REVOKE INSERT, UPDATE, DELETE ON public.user_badges FROM PUBLIC, anon, authenticated;

-- 3. study_group_members: own-row SELECT / INSERT / DELETE only
ALTER TABLE public.study_group_members ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = 'study_group_members'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.study_group_members', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "study_group_members_select_own_only"
  ON public.study_group_members
  FOR SELECT
  USING (auth.uid() = user_id OR auth.role() = 'service_role');

CREATE POLICY "study_group_members_insert_own_only"
  ON public.study_group_members
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "study_group_members_delete_own_only"
  ON public.study_group_members
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
