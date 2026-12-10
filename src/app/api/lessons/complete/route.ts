import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { lessonId, slug } = body ?? {}

    if (!lessonId || typeof lessonId !== 'string') {
      return NextResponse.json({ error: 'Missing lessonId' }, { status: 400 })
    }

    const { data: existingProgress } = await supabase
      .from('user_progress')
      .select('status, started_at, completed_at')
      .eq('user_id', user.id)
      .eq('lesson_id', lessonId)
      .maybeSingle()

    if (existingProgress?.status === 'completed') {
      return NextResponse.json({
        completed: true,
        alreadyCompleted: true,
        xpAwarded: 0,
      })
    }

    const now = new Date().toISOString()
    const { error: upsertError } = await supabase
      .from('user_progress')
      .upsert(
        {
          user_id: user.id,
          lesson_id: lessonId,
          status: 'completed',
          started_at: existingProgress?.started_at ?? now,
          completed_at: existingProgress?.completed_at ?? now,
          last_active_at: now,
        },
        { onConflict: 'user_id,lesson_id' }
      )

    if (upsertError) {
      console.error('Lesson completion upsert error:', upsertError)
      return NextResponse.json({ error: 'Failed to mark lesson as read' }, { status: 500 })
    }

    return NextResponse.json({
      completed: true,
      alreadyCompleted: false,
      xpAwarded: 0,
    })
  } catch (error: unknown) {
    console.error('Lesson complete error:', error)
    const message = error instanceof Error ? error.message : 'Server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
