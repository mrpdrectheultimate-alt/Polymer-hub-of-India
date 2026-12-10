'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, BookOpenCheck, ArrowRight, Loader2, LogIn } from 'lucide-react'

interface LessonCompletionButtonProps {
  lessonId: string
  lessonSlug: string
  initialCompleted: boolean
  isSignedIn: boolean
  hasActiveQuiz: boolean
}

export default function LessonCompletionButton({
  lessonId,
  lessonSlug,
  initialCompleted,
  isSignedIn,
  hasActiveQuiz,
}: LessonCompletionButtonProps) {
  const [completed, setCompleted] = useState(initialCompleted)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleMarkAsRead = async () => {
    if (!isSignedIn || completed || loading) return
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/lessons/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId, slug: lessonSlug }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Could not update lesson progress.')
        return
      }

      setCompleted(true)
    } catch {
      setError('Network error while saving progress.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="my-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {completed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <BookOpenCheck className="w-5 h-5 text-orange shrink-0" />
            )}
            <h3 className="font-display font-bold text-base text-slate-900">
              {completed ? 'Lesson Completed' : 'Finished reading this lesson?'}
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {completed
              ? 'This lesson is recorded as completed in your curriculum tracker.'
              : 'Mark this lesson as read to record completion in your progress tracker.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isSignedIn ? (
            <Link
              href={`/login?next=/lessons/${lessonSlug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold uppercase tracking-wide rounded-xl transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In to Mark as Read
            </Link>
          ) : completed ? (
            <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs font-bold uppercase tracking-wide rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Marked as Read
            </span>
          ) : (
            <button
              type="button"
              onClick={handleMarkAsRead}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange hover:bg-orange/90 disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-wide rounded-xl transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark as Read
                </>
              )}
            </button>
          )}

          {hasActiveQuiz && (
            <Link
              href={`/quiz/${lessonSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-bold uppercase tracking-wide rounded-xl transition-colors"
            >
              Topic Quiz (Not Yet Expert-Reviewed)
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-3 text-xs text-rose-600 font-medium">{error}</p>
      )}
    </div>
  )
}
