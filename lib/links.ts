/**
 * Every link target on the marketing site, in one place.
 * Phase A: pages that don't exist yet are remapped to real targets
 * (GitHub README, in-page sections). Session 4 repoints the auth links.
 */
export const GITHUB_URL = "https://github.com/Ro-hit-Sonar/Revaildate-AI"
export const DOCS_URL = `${GITHUB_URL}#readme`

/** Session 4: /signup, or the OnboardingPausedDialog while ONBOARDING_OPEN is false. */
export const GET_STARTED_HREF = "/#start"
/** Session 4: /signin. */
export const SIGN_IN_HREF = "/#start"

export type NavLink = { label: string; href: string; expandable?: boolean; external?: boolean }

export const MAIN_NAV: NavLink[] = [
  { label: "Features", href: "/#features", expandable: true },
  { label: "CLI", href: "/#cli", expandable: true },
  { label: "Review", href: "/#review" },
  { label: "Docs", href: DOCS_URL, external: true },
]

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "PRODUCT",
    links: [
      { label: "Starter kit", href: "/#kit" },
      { label: "CLI", href: "/#cli" },
      { label: "AI review", href: "/#review" },
      { label: "Local checks", href: "/#checks" },
    ],
  },
  {
    title: "DEVELOPERS",
    links: [
      { label: "Documentation", href: DOCS_URL, external: true },
      { label: "CLI reference", href: DOCS_URL, external: true },
      { label: "GitHub", href: GITHUB_URL, external: true },
    ],
  },
]

/** Session 4 builds these pages. */
export const LEGAL_LINKS: NavLink[] = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
]
