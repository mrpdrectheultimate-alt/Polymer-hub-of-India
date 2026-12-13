import { NextRequest, NextResponse } from 'next/server'
import { getAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

function toDisplayName(fullName?: string | null): string {
  const first = typeof fullName === 'string' ? fullName.trim().split(/\s+/)[0] : ''
  return first || 'Learner'
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const idsParam = searchParams.get('ids')
    const groupId = searchParams.get('groupId')
    const adminDb = getAdminClient()

    if (groupId) {
      const { data: memberLinks, error: memErr } = await adminDb
        .from('study_group_members')
        .select('user_id')
        .eq('group_id', groupId)
        .limit(100)
      if (memErr) throw memErr

      const userIds = Array.from(new Set((memberLinks || []).map((m) => m.user_id).filter(Boolean))).slice(0, 100)
      if (userIds.length === 0) {
        return NextResponse.json({ members: [] })
      }

      const { data: profs, error: profErr } = await adminDb
        .from('profiles')
        .select('id, full_name, avatar_url, xp_points')
        .in('id', userIds)
        .order('xp_points', { ascending: false })
        .limit(100)
      if (profErr) throw profErr

      const members = (profs || []).map((p) => {
        const displayName = toDisplayName(p.full_name)
        return {
          id: p.id,
          display_name: displayName,
          full_name: displayName,
          avatar_url: p.avatar_url ?? null,
          college_name: null,
          xp_points: p.xp_points ?? 0,
        }
      })
      return NextResponse.json({ members })
    }

    if (idsParam) {
      const ids = Array.from(
        new Set(
          idsParam
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 100)
        )
      )
      if (ids.length === 0) {
        return NextResponse.json({ profiles: [] })
      }

      const { data: profs, error } = await adminDb
        .from('profiles')
        .select('id, full_name, avatar_url, xp_points')
        .in('id', ids)
      if (error) throw error

      const profiles = (profs || []).map((p) => {
        const displayName = toDisplayName(p.full_name)
        return {
          id: p.id,
          display_name: displayName,
          full_name: displayName,
          avatar_url: p.avatar_url ?? null,
          xp_points: p.xp_points ?? 0,
        }
      })
      return NextResponse.json({ profiles })
    }

    return NextResponse.json({ profiles: [] })
  } catch (error) {
    console.error('Public profiles route error:', error)
    return NextResponse.json({ error: 'Failed to load public profiles' }, { status: 500 })
  }
}
