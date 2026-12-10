-- Add explicit publish gate to curriculum quizzes so only expert-audited quizzes are visible to learners.
ALTER TABLE public.quizzes
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_quizzes_is_published
  ON public.quizzes (is_published);
