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
