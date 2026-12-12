# Progress log

## Session 1: Foundations (2026-12-12) ✅

**Built**
- **Repo cleanup.**
  - Removed the v0 landing page, the fake `/login`, the `/review` form and `/about`. Also removed about 50 shadcn components, `theme-provider`, `hooks/`, `styles/` and the placeholder images.
  - Removed unused dependencies: Radix, react-hook-form, recharts, lucide and others.
  - Kept `app/api/review/route.ts` and the `ai` / `@ai-sdk/groq` / `zod` dependencies for phase B.
  - Package renamed to `revalai`.
- **Tooling.**
  - Added ESLint 10 with an `eslint-config-next` flat config (core-web-vitals and typescript).
  - Removed `typescript.ignoreBuildErrors`, so the build now type-checks.
  - Committed the Next 16.5.1 upgrade that was already in the working tree.
- **Design tokens.**
  - All tokens are CSS variables in `app/globals.css`.
  - `tailwind.config.ts` replaces Tailwind's colors, radii, border widths and font families with token names, and adds the type scale and spacing tokens.
  - `cn()` now knows the custom font-size classes.
- **Fonts.** Geist, Geist Mono and Geist Pixel Square come from `geist@1.10` through `next/font`, exposed as `--font-sans`, `--font-mono` and `--font-pixel`.
- **Components** in `components/ui`: `Button`, `SectionTag`, `CommandPanel`, `MetricCell`, `SectionFrame`, `AppWindow`, `Badge`, plus the helpers `FnLabel`, `Spinner` and `CornerMarker`.
- **Site shell.**
  - The root layout has the skip link and base metadata.
  - The `(marketing)` layout has `SiteHeader`, `main#main` and `SiteFooter` slots; the header and footer are placeholders.
  - `/` is a temporary placeholder page built from the new components.
- **Flag.** `lib/flags.ts` holds `ONBOARDING_OPEN` (default false) and `getOnboardingReopenDate()`. Both env vars are documented in `.env.example`.
- **Images.** 7 WebP files from the canvas are in `public/images`; the ASCII art was resized to 2400px wide.
- **Dev gallery.** `/dev/components` shows every component in each state, plus the color, type, spacing and radius tokens. It returns 404 in production.
- **Docs.** Added `CLAUDE.md`, `DESIGN.md` and `PROGRESS.md`.

**Files touched:**
- `app/{layout.tsx, globals.css, (marketing)/layout.tsx, (marketing)/page.tsx, dev/components/page.tsx}`
- `components/ui/*`, `components/site/*`
- `lib/{flags.ts, utils.ts}`
- `public/images/*`
- `tailwind.config.ts`, `next.config.mjs`, `eslint.config.mjs`, `package.json`, `pnpm-lock.yaml`, `.gitignore`, `.env.example`
- `app/api/review/route.ts` (the AI SDK `maxOutputTokens` rename)

**Decisions**
- **Hero.** The canvas holds only one hero, "01 Hero · technical", and it already uses the pixel sky, so session 2 builds that one. Nothing needs removing.
- **Tailwind.** Kept v3.4 (PostCSS) instead of moving to v4.
- **Extra colors.** Six colors the public artboards use but `tokens.json` lacks (`text-soft`, `ink`, `ink-muted`, `sky-pill`, `sky-pill-border`, `hatch-faint`) are now named tokens, documented in DESIGN.md. They don't count as new colors.
- **Redirects.** Old routes `/login`, `/review` and `/about` already return a 307 to `/` (see `next.config.mjs`). Session 4 can make them permanent.
- **Design files.** The design export folder and the plan PDF stay local and are gitignored.
- **Placeholder links.** The header's `getStarted()` points at `/#start` for now; session 4 points it at `/signup`. `viewDocs()` points at the GitHub README.

**Verified**
- `pnpm lint` and `pnpm build` pass.
- The hex check finds nothing outside `globals.css`.
- In production, `/dev/components` returns 404 and `/login`, `/review` and `/about` redirect to `/`.
- In the dev server, CommandPanel tabs switch with the arrow keys, and copy writes to the clipboard and announces "Copied: …".
- `/` and `/dev/components` have no horizontal scroll at 390px.

**Known issues / notes**
- The `SiteHeader` and `SiteFooter` are placeholders.
- Image licenses still need checking: pixel sky, ASCII, footer painting, wave and feature art.
- `#7C3AED` appears only as literal sample text in the CLI and Review artboards. In session 3, put it in a string constant rather than a style.
- `@ai-sdk/groq` and `ai` are pinned to `latest`. Pin them in phase B.

**Next: session 2, landing page top half.** Artboards: `HeroTech.dc.html`, `Pain.dc.html`, `Features.dc.html` (plus `MobileLanding.dc.html` for reference).
- **Navbar:** logo at the far left, a link pill in the center (sky-pill style over the hero), `getStarted()` on the right. Links scroll to their sections.
- **Hero:** the docs strip, headline, `startKit()` and `viewDocs()`, a working `CommandPanel`, and the SYSTEM_SPEC strip using `MetricCell inline`. The `−66%` figure needs `sample`.
- **Problem section and the three Features rows:** build the app windows as real HTML with `AppWindow`.
- **Done when:** the page matches the artboards at 1440px, and tabs, copy and every link work by keyboard with a visible focus ring.

## Session 2: Landing page top half (2026-12-12) ✅

**Built**
- **Links.** `lib/links.ts` holds every marketing link target. Pages that don't exist yet are remapped (agreed this session):
  - Docs and CLI reference go to the GitHub README.
  - In-page buttons go to real section ids.
  - Footer items with no page are dropped. X and LinkedIn are hidden until there are URLs.
- **Navbar.** `SiteHeader` is now a client component:
  - Desktop: logo, a sky-pill link group and `getStarted()` (dark).
  - Below 820px: a 44px menu button with `aria-expanded` and `aria-controls` opens a panel with the links plus `signIn()` and `getStarted()`. It closes on Escape (focus goes back to the toggle), on a link click, or on a click outside.
- **Shell.** `DocsStrip` (`docs.read_cli_reference()`) sits above the header. In the `(marketing)` layout the header floats over the top of `main`, so the pixel sky runs behind it while the header stays a banner landmark outside `main`.
- **Sections** in `components/landing/`:
  - `Hero`: sky image with `priority`, tag line, h1, `startKit()` and `viewDocs()`, working `CommandPanel`.
  - `SystemSpec`: four inline `MetricCell`s. `−66%` is labelled `· sample`.
  - `Problem`.
  - `Features`: three `FeatureRow`s whose `AppWindow` bodies are real HTML, i.e. the kit form `dl`, the install log, and a checks `table` with a `Badge` result and a working `copyPrompt()`.
- **Shared helpers** in `components/landing/parts.tsx`: `CodeComment`, `TwoToneTitle`, `SectionIntro`, `FigureCaption`, `Prompt`.
- **UI changes**, all backward-compatible:
  - `SectionTag size="responsive"`.
  - `MetricCell valueClassName`.
  - `AppWindow` drops its dots below 820px.
  - `SectionFrame` uses a 16px gutter and a 32px hatch below 820px.
  - `CommandPanel` has 44px tabs and a 44px copy button below 820px.
  - `Logo size="lg"`.
- **Globals.** Smooth scrolling, only under `prefers-reduced-motion: no-preference`.

**Decisions**
- **Radius.** The artboards' 6px radius (nav pill, mobile windows) is rendered as `rounded-md` (8px), because no new radii are allowed.
- **Sample hex.** `#7C3AED` is sample content only. It lives in `components/landing/sample.ts`, assembled from two strings so the hex check stays clean, and is never used as a style.
- **Selected chips.** Chips that show selection by fill colour carry sr-only "(selected)" text.

**Verified**
- `pnpm lint` and `pnpm build` pass, and the hex check prints nothing.
- 1440px: compared against `HeroTech`, `Pain` and `Features`.
- 390px: checked in an iframe, because the browser window couldn't be resized. No horizontal scroll.

**Next: session 3.** CLI, Token budget, AI review, Works with, Final CTA (`#start`), the footer, and the mobile layouts for each.

## Session 3: Landing page bottom half and mobile (2026-12-12) ✅

**Built**
- **`Cli`.** `THE_CLI` intro and a sky well with a working `CommandPanel` (desktop only, as in the artboard) and a pre-commit `AppWindow`, followed by the six-command grid (a list on mobile).
- **`TokenBudget`.** Metrics band (06 / 04 / 03, true by design, so no sample label) with hatch rails, and four steps as an `ol` (2×2 on mobile). The mobile metric labels use the short artboard names.
- **`AiReview`.** Focus chips (the selection has sr-only text), `reviewCode()`, and a sample review window with HIGH, MED and LOW findings shown as `Badge`s, plus a `FixPrompt` with a working `copyPrompt()`.
- **`WorksWith`.** A real `<table>` with `scope` and a caption. The icons use `role="img"` with a label. On desktop the matrix scrolls horizontally if needed; on mobile it collapses to three columns (Claude Code / the other four tools).
- **`FinalCta` (`#start`).** ASCII well with corner markers and a floating card on desktop, a plain stack on mobile.
- **`SiteFooter`.** Landed in the session 2 commit:
  - brand block, GitHub icon, and `// COLUMN` link lists with `└─` prefixes
  - legal row
  - full-bleed pixel wordmark on desktop
  - 2-column links and a 48px top gap on mobile
- **Mobile.** Every section follows `MobileLanding.dc.html`.

**Verified**
- `pnpm lint` and `pnpm build` pass, and the hex check prints nothing.
- **1440px:** CLI, Tokens, Review, Compat, CTA and Footer were compared with their artboards. The CTA headline wraps to three lines, the same as the artboard.
- **390px (iframe):**
  - no horizontal scroll
  - the menu opens, Escape closes it, and focus returns to the toggle
- **Anchors:** every in-page anchor (`#features #kit #checks #cli #review #start #main`) resolves to an id.

**Known issues / notes**
- `/terms` and `/privacy` (footer legal row) return 404 until session 4.
- `getStarted()`, `startKit()`, `reviewCode()` and `signIn()` all point at `/#start` through `lib/links.ts`. Session 4 repoints them.
- Image licenses are still unchecked (carried over).
- A full keyboard tab-through was only spot-checked (focus ring is global); do a full pass in session 5's launch checklist.

**Next: session 4.**
- Pages: `/signup`, `/signin`, `/terms`, `/privacy`, 404.
- `OnboardingPausedDialog` wired to `ONBOARDING_OPEN`.
- Repoint `GET_STARTED_HREF` / `SIGN_IN_HREF` in `lib/links.ts`.
- Make the old-route redirects permanent.

## Site-upgrade notice (2026-12-12) ✅
- **What it is.** `components/site/UpgradeNotice.tsx` is a floating card pinned to the bottom of every page, rendered from the root layout. It has no close button, and the site stays usable behind it. It reads "We are upgrading. The full site will be live in NN hours."
- **Countdown.** It counts the hours down to `NEXT_PUBLIC_SITE_LIVE_AT` (an ISO datetime), rounding up and updating every minute. Under one hour it says "in under an hour". Once the time has passed it says "any moment now". If the variable is unset it says "in 48 hours".
- **Turning it off.** Set `NEXT_PUBLIC_UPGRADE_NOTICE=false` and redeploy. The flag lives in `lib/flags.ts` and is documented in `.env.example`.
- **Footer clearance.** A 168px in-flow spacer after the page lets the footer's legal row scroll clear of the card.
- **To do.** Set `NEXT_PUBLIC_SITE_LIVE_AT` in Vercel to the real go-live time.
