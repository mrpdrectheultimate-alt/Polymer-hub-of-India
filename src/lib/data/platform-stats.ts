import { getAdminClient } from '@/lib/supabase/admin'
import { ADMIN_EMAILS } from '@/lib/admin'

// Offline/error build fallback is 0 so the UI hides signup counters when live Supabase data is unavailable.
const VERIFIED_BASELINE_SIGNUPS = 0

/**
 * Fetches verified, non-admin real user signup count directly from Supabase.
 * Excludes founder/admin accounts so only genuine learner/engineer signups are shown.
 * Must strictly run on the server (ISR / Server Components).
 */
export async function getRealSignupCount(): Promise<number> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return VERIFIED_BASELINE_SIGNUPS
  }

  try {
    const supabase = getAdminClient()

    const { data: profiles, error } = await supabase
      .from('profiles')
      .select('id, email, role')

    if (error || !profiles) {
      console.warn('Unable to fetch profiles signup count:', error?.message)
      return VERIFIED_BASELINE_SIGNUPS
    }

    const adminSet = new Set(ADMIN_EMAILS.map((e) => e.toLowerCase()))

    const realProfiles = profiles.filter((p) => {
      const role = typeof p.role === 'string' ? p.role.toLowerCase() : ''
      if (role === 'admin' || role === 'organization_owner') return false
      const email = typeof p.email === 'string' ? p.email.trim().toLowerCase() : ''
      if (email && adminSet.has(email)) return false
      return true
    })

    // Also include unique waitlist entries if waitlist table exists in remote DB
    let extraWaitlistCount = 0
    try {
      const { data: waitlistRows, error: waitlistErr } = await supabase
        .from('waitlist')
        .select('email')

      if (!waitlistErr && waitlistRows) {
        const existingEmails = new Set(
          realProfiles
            .map((p) => (typeof p.email === 'string' ? p.email.trim().toLowerCase() : ''))
            .filter(Boolean)
        )
        for (const w of waitlistRows) {
          const wEmail = typeof w.email === 'string' ? w.email.trim().toLowerCase() : ''
          if (wEmail && !adminSet.has(wEmail) && !existingEmails.has(wEmail)) {
            existingEmails.add(wEmail)
            extraWaitlistCount++
          }
        }
      }
    } catch {
      // Waitlist table not provisioned yet; skip silently
    }

    return realProfiles.length + extraWaitlistCount
  } catch (err) {
    console.warn('getRealSignupCount error:', err)
    return VERIFIED_BASELINE_SIGNUPS
  }
}
