-- ============================================================================
-- STAGE 03: LOCK quizzes & quiz_questions SELECT TO PUBLISHED QUIZZES ONLY
-- Compatible with `src/app/quiz/[lessonSlug]/page.tsx` (which filters `is_published = true`)
-- and stops unauthenticated/free PostgREST reads of the 67 unpublished quizzes.
-- ============================================================================

ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;

-- 1. Drop existing permissive policies on quizzes
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'quizzes'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.quizzes', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "quizzes_select_published_only"
  ON public.quizzes
  FOR SELECT
  USING (is_published = true OR auth.role() = 'service_role');

REVOKE INSERT, UPDATE, DELETE ON public.quizzes FROM PUBLIC, anon, authenticated;

-- 2. Drop existing permissive policies on quiz_questions
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'quiz_questions'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.quiz_questions', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "quiz_questions_select_published_only"
  ON public.quiz_questions
  FOR SELECT
  USING (
    auth.role() = 'service_role'
    OR EXISTS (
      SELECT 1
      FROM public.quizzes q
      WHERE q.id = quiz_questions.quiz_id
        AND q.is_published = true
    )
  );

REVOKE INSERT, UPDATE, DELETE ON public.quiz_questions FROM PUBLIC, anon, authenticated;
