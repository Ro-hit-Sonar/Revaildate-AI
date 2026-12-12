/**
 * Phase A / phase B switch. While false, every auth action opens the
 * OnboardingPausedDialog instead of talking to an auth provider.
 * NEXT_PUBLIC_* values are inlined at build time.
 */
export const ONBOARDING_OPEN = process.env.NEXT_PUBLIC_ONBOARDING_OPEN === "true"

/**
 * Date sign-ups reopen, from NEXT_PUBLIC_ONBOARDING_REOPENS (ISO date).
 * Returns a display string like "January 15, 2027", or null when unset,
 * invalid or already in the past. Callers then say "Sign-ups reopen soon."
 */
export function getOnboardingReopenDate(now: Date = new Date()): string | null {
  const raw = process.env.NEXT_PUBLIC_ONBOARDING_REOPENS
  if (!raw) return null
  const date = new Date(raw)
  if (Number.isNaN(date.getTime()) || date.getTime() <= now.getTime()) return null
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date)
}

/**
 * Sticky "we are upgrading" notice on every page. On unless
 * NEXT_PUBLIC_UPGRADE_NOTICE is "false"; turn it off once the full site is live.
 */
export const UPGRADE_NOTICE = process.env.NEXT_PUBLIC_UPGRADE_NOTICE !== "false"

/** Go-live time for the upgrade countdown, from NEXT_PUBLIC_SITE_LIVE_AT (ISO datetime). */
export function getSiteLiveAt(): Date | null {
  const raw = process.env.NEXT_PUBLIC_SITE_LIVE_AT
  if (!raw) return null
  const date = new Date(raw)
  return Number.isNaN(date.getTime()) ? null : date
}
