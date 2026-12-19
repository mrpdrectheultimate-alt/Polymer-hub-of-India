import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { projectId, commentText } = await request.json()
    if (!projectId || !commentText) {
      return NextResponse.json({ error: 'Missing required fields: projectId, commentText' }, { status: 400 })
    }

    const { data: comment, error } = await supabase
      .from('project_comments')
      .insert({
        project_id: projectId,
        user_id: user.id,
        comment_text: commentText
      })
      .select('*')
      .single()

    if (error) {
      console.error('Project comment insert error:', error.message)
      return NextResponse.json({ error: 'Failed to post comment' }, { status: 500 })
    }

    const { data: prof } = await getAdminClient()
      .from('profiles')
      .select('id, full_name')
      .eq('id', user.id)
      .maybeSingle()
    const displayName = typeof prof?.full_name === 'string' && prof.full_name.trim()
      ? prof.full_name.trim().split(/\s+/)[0]
      : 'Learner'

    return NextResponse.json({
      success: true,
      comment: { ...comment, profiles: { id: user.id, full_name: displayName } },
    })
  } catch (error) {
    console.error('Comments POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
