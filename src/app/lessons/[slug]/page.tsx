import { notFound } from 'next/navigation'
import Link from 'next/link'
import { cookies } from 'next/headers'
import { unstable_cache } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import { getAdminClient } from '@/lib/supabase/admin'
import { hasActivePremium } from '@/lib/subscription'

import {
  ArrowLeft,
  ArrowRight,
  Lock,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  Target,
  FlaskConical,
  FileCheck,
  Share2
} from 'lucide-react'
import { LessonShareBar } from '@/components/WhatsAppShare'
import DownloadNotes from '@/components/DownloadNotes'
import TechnicalMarkdownRenderer from '@/components/TechnicalMarkdownRenderer'
import { LessonNotes } from '@/components/LessonNotes'
import LessonCompletionButton from '@/components/LessonCompletionButton'
import MaterialMachineProductTriad from '@/components/MaterialMachineProductTriad'

import LessonReadingProgress from '@/components/LessonReadingProgress'

type UserProgressRow = {
  status?: string | null
  quiz_passed?: boolean | null
  quiz_score?: number | null
}

// ─── Domain color map ─────────────────────────────────────────────────────────

const DOMAIN: Record<string, { color: string; bg: string; label: string; tag: string }> = {
  'polymer-chemistry':         { color: '#2563EB', bg: '#EFF6FF', label: 'Chemistry & Science', tag: 'Foundation' },
  'polymer-processing':        { color: '#EA580C', bg: '#FFF7ED', label: 'Processing & Manufacturing', tag: 'Manufacturing' },
  'mould-design':              { color: '#EA580C', bg: '#FFF7ED', label: 'Processing & Manufacturing', tag: 'Engineering' },
  'polymer-testing':           { color: '#7C3AED', bg: '#F5F3FF', label: 'Testing & QA/QC', tag: 'QA / QC' },
  'rubber-technology':         { color: '#EA580C', bg: '#FFF7ED', label: 'Processing & Manufacturing', tag: 'Elastomers' },
  'recycling-technology':      { color: '#15803D', bg: '#F0FDF4', label: 'Circular Economy', tag: 'Recycling' },
  'sustainable-plastics':      { color: '#15803D', bg: '#F0FDF4', label: 'Circular Economy', tag: 'Bioplastics' },
  'polymer-composites':        { color: '#2563EB', bg: '#EFF6FF', label: 'Advanced Materials', tag: 'Composites' },
  'entrepreneurship-plastics': { color: '#CA8A04', bg: '#FEFCE8', label: 'Business', tag: 'Entrepreneurship' },
  'medical-plastics':          { color: '#7C3AED', bg: '#F5F3FF', label: 'Specialised', tag: 'Medical' },
  'polymer-rheology':          { color: '#EA580C', bg: '#FFF7ED', label: 'Processing & Manufacturing', tag: 'Advanced' },
  'additives-compounding':     { color: '#2563EB', bg: '#EFF6FF', label: 'Chemistry & Science', tag: 'Formulation' },
  'plastic-packaging-engineering': { color: '#15803D', bg: '#F0FDF4', label: 'Applications', tag: 'Packaging' },
  'life-cycle-assessment':     { color: '#15803D', bg: '#F0FDF4', label: 'Circular Economy', tag: 'Sustainability' },
  'color-science-masterbatches': { color: '#CA8A04', bg: '#FEFCE8', label: 'Specialised', tag: 'Design' },
}

// ─── Cached Public Lesson Queries ─────────────────────────────────────────────

const getCachedLesson = unstable_cache(
  async (slug: string) => {
    const supabase = process.env.SUPABASE_SERVICE_ROLE_KEY
      ? getAdminClient()
      : createPublicClient()
    const { data } = await supabase
      .from('lessons')
      .select('*, subjects(name, slug)')
      .eq('slug', slug)
      .single()
    return data
  },
  ['lesson-detail-by-slug'],
  { revalidate: 60 }
)

const getCachedSubjectLessons = unstable_cache(
  async (subjectId: string) => {
    const supabase = process.env.SUPABASE_SERVICE_ROLE_KEY
      ? getAdminClient()
      : createPublicClient()
    const { data } = await supabase
      .from('lessons')
      .select('id, title, slug, order_index, is_premium')
      .eq('subject_id', subjectId)
      .order('order_index')
    return data ?? []
  },
  ['subject-lessons-rail'],
  { revalidate: 60 }
)

const getCachedLessonHasActiveQuiz = unstable_cache(
  async (lessonId: string): Promise<boolean> => {
    const supabase = createPublicClient()
    const { data: quiz } = await supabase
      .from('quizzes')
      .select('id')
      .eq('lesson_id', lessonId)
      .eq('is_published', true)
      .maybeSingle()

    if (!quiz?.id) return false

    const { count } = await supabase
      .from('quiz_questions')
      .select('id', { count: 'exact', head: true })
      .eq('quiz_id', quiz.id)

    return (count ?? 0) > 0
  },
  ['lesson-has-active-quiz'],
  { revalidate: 300 }
)

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params

  // Fetch cached lesson + subject
  const lesson = await getCachedLesson(resolvedParams.slug)

  if (!lesson) notFound()

  const cookieStore = await cookies()
  const hasSupabaseCookie = cookieStore
    .getAll()
    .some((c) => c.name.startsWith('sb-'))

  let session = null
  const supabase = hasSupabaseCookie ? createClient() : null
  if (supabase) {
    const { data } = await supabase.auth.getSession()
    session = data.session
  }

  const subjectSlug = (lesson.subjects as unknown as { slug: string })?.slug ?? ''
  const subjectName = (lesson.subjects as unknown as { name: string })?.name ?? ''
  const domain = DOMAIN[subjectSlug] ?? { color: '#2563EB', bg: '#EFF6FF', label: 'Polymer Engineering', tag: 'Lesson' }

  // Subscription check
  let isPremium = false
  let userProgress: UserProgressRow | null = null

  if (session && supabase) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_status, subscription_end_date')
      .eq('id', session.user.id)
      .single()
    isPremium = hasActivePremium(profile)

    // Get user progress for this lesson
    const { data: prog } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', session.user.id)
      .eq('lesson_id', lesson.id)
      .single()
    userProgress = prog

    // Mark as reading if not already started (no passive XP award on page view)
    if (!userProgress) {
      await supabase.from('user_progress').upsert({
        user_id: session.user.id,
        lesson_id: lesson.id,
        status: 'reading',
        started_at: new Date().toISOString(),
        last_active_at: new Date().toISOString(),
      }, { onConflict: 'user_id,lesson_id' })
    }
  }

  const isContentLocked = lesson.is_premium && !isPremium

  // Adjacent lessons & active quiz availability (cached)
  const [allLessons, hasActiveQuiz] = await Promise.all([
    getCachedSubjectLessons(lesson.subject_id),
    getCachedLessonHasActiveQuiz(lesson.id),
  ])

  const currentIndex = allLessons?.findIndex(l => l.id === lesson.id) ?? -1
  const prevLesson = currentIndex > 0 ? allLessons![currentIndex - 1] : null
  const nextLesson = currentIndex < (allLessons?.length ?? 0) - 1 ? allLessons![currentIndex + 1] : null

  // Format lesson index uniformly (e.g. Lesson 03)
  const displayLessonNumber = String(Math.max(1, (lesson.order_index ?? 0) + 1)).padStart(2, '0')

  const isCompleted = userProgress?.status === 'completed' || userProgress?.quiz_passed === true

  return (
    <div className="min-h-screen bg-[#FAF8F5]">

      {/* ─── STICKY TOP BREADCRUMB & PROGRESS BAR ─── */}
      <div className="sticky top-[72px] sm:top-[76px] 2xl:top-[84px] z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200/90 px-3.5 sm:px-8 py-2 flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto whitespace-nowrap text-xs font-mono mobile-touch-scroll">
          <Link href="/subjects" className="text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1 font-medium min-h-[36px]">
            <ArrowLeft className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Subjects</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
          <Link href={`/subjects/${subjectSlug}`} className="font-bold text-[#2563EB] hover:underline flex-shrink-0 truncate max-w-[140px] sm:max-w-[220px]">
            {subjectName}
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
          <span className="text-slate-800 font-bold truncate max-w-[140px] sm:max-w-[280px]">
            L{displayLessonNumber} · {lesson.title}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <LessonReadingProgress lessonTitle={lesson.title} />
          {!isContentLocked && (
            <DownloadNotes
              lessonSlug={lesson.slug}
              lessonTitle={lesson.title}
              isPremium={isPremium}
              compact={true}
            />
          )}
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span className="hidden sm:inline">Completed</span>
            </span>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* ─── MAIN LESSON WORKSPACE (COL 1-3) ─── */}
          <article className="lg:col-span-3 space-y-8 max-w-[76ch] mx-auto w-full">

            {/* ── CARD 01: MODULAR LESSON TITLE & CONTEXT CARD ── */}
            <header className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
              <div className="flex items-center gap-2.5 flex-wrap mb-4">
                <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-[#1E40AF] border border-blue-200">
                  {domain.label}
                </span>
                <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                  Lesson {displayLessonNumber}
                </span>
                <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 border border-slate-200/60 flex items-center gap-1">
                  <FileCheck className="w-3 h-3 text-[#2563EB]" />
                  Part of 19 subjects
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-4 tracking-tight">
                {lesson.title}
              </h1>

              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed border-l-3 border-[#2563EB] pl-4 mb-5">
                {lesson.summary}
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pt-4 border-t border-slate-100 flex-wrap">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
                  ~35 min technical deep-dive
                </span>
                <span>·</span>
                <span>Based on standard polymer engineering syllabi</span>
              </div>
            </header>

            {/* ── CARD 02: WHY THIS MATTERS & LEARNING OBJECTIVES ── */}
            <div className="bg-gradient-to-br from-blue-50/70 via-white to-slate-50 border border-blue-200/80 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4" />
                </div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  01 · Why This Matters in Industry &amp; GATE XE5
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed">
                Applied across petrochemical refining, compounding plants, mold-flow simulations, and automotive part manufacturing using standard ASTM/ISO testing protocols.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white border border-blue-100 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0 mt-0.5">
                    1
                  </span>
                  <p className="text-xs text-slate-700 font-sans leading-snug">
                    <strong className="text-slate-900">Molecular Mechanism:</strong> Master conformational physics, transition temperatures, and reaction kinetics.
                  </p>
                </div>
                <div className="p-3 bg-white border border-blue-100 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0 mt-0.5">
                    2
                  </span>
                  <p className="text-xs text-slate-700 font-sans leading-snug">
                    <strong className="text-slate-900">Process &amp; Quality:</strong> Predict viscosity behavior, solve moulding defects, and apply ASTM/ISO testing standards.
                  </p>
                </div>
              </div>
            </div>

            {/* ── PREMIUM LOCK BANNER (If free/guest user opens a Premium lesson) ── */}
            {isContentLocked && (
              <div className="border border-amber-200 bg-amber-50/70 rounded-3xl p-8 text-center space-y-4 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 mx-auto flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {session ? 'Premium Lesson Locked' : 'Full Lesson Access'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto leading-relaxed">
                    {session
                      ? 'This lesson is part of the 25 Premium modules. Unlock all 216 lessons, AI Tutor queries without a daily cap (subject to fair use), and all 12 virtual testing benches with a ₹149 / 30-day pass.'
                      : 'Sign in or upgrade to access complete lesson text, formulas, and curriculum progress tracking across all 216 lessons.'}
                  </p>
                </div>
                <div className="flex justify-center gap-3 pt-2 flex-wrap">
                  {session ? (
                    <>
                      <Link
                        href="/pricing"
                        className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-xl transition-colors shadow-xs"
                      >
                        Upgrade to Premium (₹149 · 30 days) →
                      </Link>
                      <Link
                        href="/subjects"
                        className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-mono text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        Browse Free Lessons
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-xl transition-colors shadow-xs"
                      >
                        Sign In Free →
                      </Link>
                      <Link
                        href="/pricing"
                        className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-mono text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        View Pro Features
                      </Link>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ── CARD 03: CORE TECHNICAL LESSON BODY (UNBOXED KaTeX & VECTOR GRAPHS) ── */}
            {!isContentLocked && (
              <>
                <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider mb-6 pb-3 border-b border-slate-100">
                    <FlaskConical className="w-4 h-4 text-[#2563EB]" />
                    <span>02 · Technical Theory &amp; Governing Equations</span>
                  </div>

                  <TechnicalMarkdownRenderer
                    content={lesson.content}
                    domainColor={domain.color}
                    domainBg={domain.bg}
                  />
                </section>

                {/* ── CARD 04: MATERIAL · MACHINE · PRODUCT BLUEPRINT ── */}
                <MaterialMachineProductTriad
                  subjectSlug={subjectSlug}
                  lessonSlug={lesson.slug}
                  lessonTitle={lesson.title}
                />

                {/* ── CARD 06: LESSON COMPLETION ("MARK AS READ") & OPTIONAL QUIZ LINK ── */}
                <LessonCompletionButton
                  lessonId={lesson.id}
                  lessonSlug={lesson.slug}
                  initialCompleted={isCompleted}
                  isSignedIn={Boolean(session)}
                  hasActiveQuiz={hasActiveQuiz}
                />

                {/* ── CARD 07: SHARE TOOLS ── */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                  <LessonShareBar
                    lessonTitle={lesson.title}
                    lessonUrl={`https://polymerhubofindia.com/lessons/${lesson.slug}`}
                    subjectName={subjectName}
                    lessonSummary={lesson.summary}
                  />
                </div>

                {/* ── CARD 09: PRIVATE NOTES DRAWER ── */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                  <LessonNotes lessonSlug={lesson.slug} />
                </div>

                {/* ── CARD 10: PREV / NEXT NAVIGATION ── */}
                <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {prevLesson ? (
                    <Link
                      href={`/lessons/${prevLesson.slug}`}
                      className="p-4 bg-white border border-slate-200 rounded-2xl hover:border-slate-400 hover:shadow-xs transition-all group flex items-center gap-3"
                    >
                      <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Previous Lesson</div>
                        <div className="font-bold text-xs sm:text-sm text-slate-900 truncate">{prevLesson.title}</div>
                      </div>
                    </Link>
                  ) : <div />}

                  {nextLesson ? (
                    <Link
                      href={`/lessons/${nextLesson.slug}`}
                      className="p-4 bg-[#2563EB] hover:bg-blue-700 text-white rounded-2xl shadow-xs hover:shadow-md transition-all group flex items-center justify-end gap-3 text-right"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-blue-200 uppercase tracking-wider">Next Lesson</div>
                        <div className="font-bold text-xs sm:text-sm truncate">{nextLesson.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <Link
                      href={`/subjects/${subjectSlug}`}
                      className="p-4 bg-white border border-slate-200 rounded-2xl hover:border-slate-400 transition-all flex items-center justify-end gap-3 text-right"
                    >
                      <div>
                        <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Subject Completed</div>
                        <div className="font-bold text-xs sm:text-sm text-slate-900">Back to {subjectName}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  )}
                </nav>
              </>
            )}

          </article>

          {/* ─── SIDEBAR: CURRICULUM SYLLABUS RAIL ─── */}
          <aside className="lg:col-span-1 space-y-4 sticky top-24 self-start">

            {/* Subject Syllabus List */}
            <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                <div className="font-mono text-[10px] font-bold text-[#2563EB] uppercase tracking-wider">
                  {domain.label}
                </div>
                <h2 className="font-display text-sm font-bold text-slate-900 mt-0.5 leading-tight">
                  {subjectName}
                </h2>
                <p className="text-[10px] font-mono text-slate-500 mt-1">
                  {allLessons?.length ?? 0} Curriculum Lessons
                </p>
              </div>

              <div className="max-h-[calc(100vh-280px)] overflow-y-auto divide-y divide-slate-100 text-xs">
                {allLessons?.map((l, i) => {
                  const isCurrent = l.id === lesson.id
                  const formattedIndex = String(i + 1).padStart(2, '0')
                  return (
                    <Link
                      key={l.id}
                      href={`/lessons/${l.slug}`}
                      className={`flex items-center gap-2.5 px-3.5 py-3 transition-colors ${
                        isCurrent
                          ? 'bg-blue-50 text-[#1E40AF] font-bold border-l-3 border-[#2563EB]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`font-mono text-[10px] font-bold w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
                        isCurrent ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {formattedIndex}
                      </span>
                      <span className="truncate flex-1 font-sans">
                        {l.title}
                      </span>
                      {l.is_premium && !isPremium && (
                        <Lock className="w-3 h-3 text-slate-400 flex-shrink-0" />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>

          </aside>

        </div>
      </div>

      {/* ─── SINGLE STICKY AI COPILOT LAUNCH BUTTON ─── */}
      <div className="fixed bottom-20 right-4 sm:right-6 z-40">
        <Link
          href={`/ai-tutor`}
          className="flex items-center gap-2 px-4 py-3 bg-[#2563EB] hover:bg-blue-700 text-white rounded-2xl font-mono text-xs font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          <span>Ask AI Copilot</span>
        </Link>
      </div>

    </div>
  )
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const lesson = await getCachedLesson(resolvedParams.slug)

  if (!lesson) return { title: 'Lesson Not Found' }

  return {
    title: `${lesson.title} | PolymerHub Engineering Lab`,
    description: `${lesson.summary} | Part of ${(lesson.subjects as unknown as { name: string })?.name} on PolymerHub.`,
  }
}
