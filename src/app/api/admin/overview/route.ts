import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminClient } from '@/lib/supabase/admin'
import { isUserAdmin } from '@/lib/admin'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const adminDb = getAdminClient()
    const { data: callerProfile } = await adminDb
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle()

    if (!isUserAdmin(user, callerProfile)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const [
      { count: fbCount },
      { count: fbNewCount },
      { count: updCount },
      { count: totalUsers },
      { data: premiumProfiles },
      { count: pendPayCount },
      { count: totalProgress },
      { data: completedProgress },
      { data: quizAttempts },
      { data: allProfiles },
      { count: totalBadges },
      { count: totalGroups },
      { data: lessons },
      { data: allProgress },
      { data: recentUsers },
    ] = await Promise.all([
      adminDb.from('feedback').select('*', { count: 'exact', head: true }),
      adminDb.from('feedback').select('*', { count: 'exact', head: true }).eq('status', 'new'),
      adminDb.from('daily_updates').select('*', { count: 'exact', head: true }),
      adminDb.from('profiles').select('*', { count: 'exact', head: true }),
      adminDb
        .from('profiles')
        .select('id')
        .in('subscription_status', ['premium', 'active'])
        .gt('subscription_end_date', new Date().toISOString()),
      adminDb.from('payment_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      adminDb.from('user_progress').select('*', { count: 'exact', head: true }),
      adminDb.from('user_progress').select('quiz_score').eq('status', 'completed'),
      adminDb.from('quiz_attempts').select('score_percentage, passed'),
      adminDb.from('profiles').select('total_ai_queries, xp_points, current_streak'),
      adminDb.from('user_badges').select('*', { count: 'exact', head: true }),
      adminDb.from('study_groups').select('*', { count: 'exact', head: true }),
      adminDb.from('lessons').select('id, title, subject_id, subjects(name, slug)').order('order_index'),
      adminDb.from('user_progress').select('lesson_id, status, quiz_score, quiz_passed'),
      adminDb
        .from('profiles')
        .select('id, full_name, college_name, subscription_status, subscription_end_date, created_at, queries_used')
        .order('created_at', { ascending: false })
        .limit(20),
    ])

    const scoredCompleted = (completedProgress || []).filter((p) => p.quiz_score !== null)
    const avgScore =
      scoredCompleted.length > 0
        ? Math.round(scoredCompleted.reduce((a, b) => a + (b.quiz_score ?? 0), 0) / scoredCompleted.length)
        : null

    const totalAiQueries = allProfiles?.reduce((a, p) => a + (p.total_ai_queries ?? 0), 0) ?? 0
    const totalXp = allProfiles?.reduce((a, p) => a + (p.xp_points ?? 0), 0) ?? 0
    const totalStreak = allProfiles?.reduce((a, p) => a + (p.current_streak ?? 0), 0) ?? 0
    const avgStreak =
      allProfiles && allProfiles.length > 0
        ? Math.round((totalStreak / allProfiles.length) * 10) / 10
        : 0
    const premiumCount = premiumProfiles?.length ?? 0

    type SubjectJoin = { name?: string; slug?: string } | { name?: string; slug?: string }[] | null
    const lessonStats = (lessons && allProgress)
      ? lessons
          .map((lesson) => {
            const lessonProgress = allProgress.filter((p) => p.lesson_id === lesson.id)
            const reads = lessonProgress.length
            const completions = lessonProgress.filter((p) => p.status === 'completed').length
            const scores = lessonProgress.filter((p) => p.quiz_score !== null).map((p) => p.quiz_score!)
            const lessonAvg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null
            const rawSubj = lesson.subjects as SubjectJoin
            const subj = Array.isArray(rawSubj) ? rawSubj[0] : rawSubj

            return {
              lesson_id: lesson.id,
              lesson_title: lesson.title,
              subject_name: subj?.name ?? '',
              subject_slug: subj?.slug ?? '',
              reads,
              completions,
              avg_score: lessonAvg,
              completion_rate: reads > 0 ? Math.round((completions / reads) * 100) : 0,
            }
          })
          .sort((a, b) => b.reads - a.reads)
      : []

    return NextResponse.json({
      hubStats: {
        feedbackTotal: fbCount ?? 0,
        feedbackNew: fbNewCount ?? 0,
        updatesTotal: updCount ?? 0,
        profilesTotal: totalUsers ?? 0,
        subscribersTotal: premiumCount,
        pendingPaymentsTotal: pendPayCount ?? 0,
      },
      overview: {
        total_users: totalUsers ?? 0,
        premium_users: premiumCount,
        total_lessons_read: totalProgress ?? 0,
        total_quiz_attempts: quizAttempts?.length ?? 0,
        avg_quiz_score: avgScore,
        total_ai_queries: totalAiQueries,
        revenue_estimate: premiumCount * 149,
        total_xp: totalXp,
        avg_streak: avgStreak,
        total_badges: totalBadges ?? 0,
        total_study_groups: totalGroups ?? 0,
      },
      lessonStats,
      recentUsers: (recentUsers ?? []).map((u) => ({
        ...u,
        ai_queries_today: u.queries_used ?? 0,
      })),
    })
  } catch (error) {
    console.error('Admin overview route error:', error)
    return NextResponse.json({ error: 'Failed to load admin overview' }, { status: 500 })
  }
}
