import { NextResponse } from 'next/server'
import { createClient as createServerClient } from '@/lib/supabase/server'
import { getAdminClient } from '@/lib/supabase/admin'
import { isUserAdmin } from '@/lib/admin'

export const dynamic = 'force-dynamic'

/**
 * Daily scheduled maintenance endpoint that downgrades expired Premium passes
 * (and any legacy `'premium'` / `'active'` rows missing `subscription_end_date`) back to `'free'`.
 *
 * Authorized via `Authorization: Bearer <CRON_SECRET>` or an active Admin session.
 */
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')
  const secret = process.env.CRON_SECRET

  let isAuthorized = false

  if (secret && authHeader === `Bearer ${secret}`) {
    isAuthorized = true
  } else {
    try {
      const userClient = createServerClient()
      const { data: { user } } = await userClient.auth.getUser()
      if (user) {
        const { data: profile } = await userClient
          .from('profiles')
          .select('role, is_admin')
          .eq('id', user.id)
          .single()
        if (isUserAdmin(user, profile)) {
          isAuthorized = true
        }
      }
    } catch {
      // ignore auth check failure
    }
  }

  if (!isAuthorized) {
    return new Response('Unauthorized', { status: 401 })
  }

  const adminDb = getAdminClient()
  const nowIso = new Date().toISOString()
  const runId = `expire_sub_${Date.now()}`

  await adminDb.from('cron_execution_logs').insert({
    run_id: runId,
    job_name: 'expire-subscriptions',
    started_at: nowIso,
    status: 'running',
  })

  try {
    // 1. Downgrade expired rows (`subscription_end_date <= now`)
    const { data: expiredRows, error: expErr } = await adminDb
      .from('profiles')
      .update({
        subscription_status: 'free',
        subscription_end_date: null,
        updated_at: nowIso,
      })
      .in('subscription_status', ['premium', 'active'])
      .lte('subscription_end_date', nowIso)
      .select('id')

    if (expErr) throw expErr

    // 2. Downgrade any non-expiring rows where `subscription_end_date IS NULL`
    const { data: nullEndRows, error: nullErr } = await adminDb
      .from('profiles')
      .update({
        subscription_status: 'free',
        updated_at: nowIso,
      })
      .in('subscription_status', ['premium', 'active'])
      .is('subscription_end_date', null)
      .select('id')

    if (nullErr) throw nullErr

    const prunedBeforeIso = new Date(Date.now() - 2 * 86400_000).toISOString()

    // 3. Delete expired AI rate-limit counters older than 2 days
    const { data: deletedLimits, error: limitDelErr } = await adminDb
      .from('ai_rate_limits')
      .delete()
      .lt('window_expires_at', prunedBeforeIso)
      .select('bucket_key')

    if (limitDelErr) {
      // Non-fatal if migration hasn't created ai_rate_limits yet
      console.warn('ai_rate_limits cleanup skipped:', limitDelErr.message)
    }

    const downgradedCount = (expiredRows?.length ?? 0) + (nullEndRows?.length ?? 0)
    const prunedRateLimitsCount = deletedLimits?.length ?? 0

    await adminDb
      .from('cron_execution_logs')
      .update({
        status: 'completed',
        records_processed: downgradedCount + prunedRateLimitsCount,
        completed_at: new Date().toISOString(),
      })
      .eq('run_id', runId)

    return NextResponse.json({
      success: true,
      downgradedCount,
      expiredCount: expiredRows?.length ?? 0,
      nullEndDateCount: nullEndRows?.length ?? 0,
      prunedRateLimitsCount,
      checkedAt: nowIso,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    await adminDb
      .from('cron_execution_logs')
      .update({
        status: 'failed',
        error_summary: message,
        completed_at: new Date().toISOString(),
      })
      .eq('run_id', runId)

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
