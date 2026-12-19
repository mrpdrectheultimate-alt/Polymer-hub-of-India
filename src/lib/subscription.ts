export interface SubscriptionProfileLike {
  subscription_status?: string | null
  subscription_end_date?: string | null
}

/**
 * Single source of truth for checking whether a user currently holds an active Premium pass.
 *
 * Rules:
 * - Requires `subscription_status` to be `'premium'` or `'active'`.
 * - Requires `subscription_end_date` to be a valid future timestamp (`> now`).
 * - A `null` `subscription_end_date` NEVER counts as Premium (prevents forever-free accounts).
 *   Institutional HOD-seat grants must set an explicit `subscription_end_date`.
 */
export function hasActivePremium(
  profile: SubscriptionProfileLike | null | undefined,
  now: Date = new Date()
): boolean {
  if (!profile) return false

  const status = profile.subscription_status?.toLowerCase().trim()
  if (status !== 'premium' && status !== 'active') {
    return false
  }

  if (!profile.subscription_end_date) {
    return false
  }

  const endMs = Date.parse(profile.subscription_end_date)
  if (Number.isNaN(endMs)) {
    return false
  }

  return endMs > now.getTime()
}
