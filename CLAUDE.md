# RevalAI: rules for Claude Code

Start every session by reading this file and `PROGRESS.md`. The full design system is in `DESIGN.md`.

@AGENTS.md. This is Next.js **16**. Read the matching guide in `node_modules/next/dist/docs/` before using any Next API.

## Ground rules
1. **Free tiers only.** Vercel Hobby now; Supabase free and the Groq free tier come in phase B.
2. **The design canvas is the source of truth.** Build each page from its artboard, using the RevalAI tokens, Geist fonts and `components/ui`. Add no new colors, fonts or radii.
3. **Static first.** Phase A pages make no database calls and no AI calls.
4. **One flag.** `NEXT_PUBLIC_ONBOARDING_OPEN` (in `lib/flags.ts`) decides whether auth actions open the paused popup or the real flow.
5. **Numbers must be true by design or labeled as a sample.** Use `<MetricCell sample />`. No invented benchmarks.
6. **Every page passes the launch checklist** (accessibility, metadata, mobile at 390px) before it ships.

## Commands
```bash
pnpm dev      # http://localhost:3000; component gallery at /dev/components (dev only)
pnpm lint     # eslint flat config (eslint.config.mjs)
pnpm build    # must pass with type-checking on (no ignoreBuildErrors)
```
Hex check, which must print nothing:
`grep -rnE '#[0-9a-fA-F]{3,8}\b' app components lib --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '^app/globals.css'`

## Folder layout
```
app/
  layout.tsx               root: Geist fonts, base metadata, skip link
  globals.css              ALL design tokens (the only file allowed to hold hex/rgb)
  (marketing)/layout.tsx   site shell: SiteHeader / <main id="main"> / SiteFooter
  (marketing)/page.tsx     landing page (sessions 2–3)
  signup/ signin/          auth pages (session 4)
  terms/ privacy/          legal pages (session 4)
  not-found.tsx            404 (session 4)
  dev/components/          dev-only gallery; calls notFound() in production
  api/review/route.ts      phase B: Groq via the Vercel AI SDK (unused in phase A)
components/
  ui/                      design-system primitives (see below)
  site/                    Logo, SiteHeader, SiteFooter
  landing/                 one file per landing section
  auth/                    OnboardingPausedDialog, auth forms
lib/flags.ts               ONBOARDING_OPEN, getOnboardingReopenDate()
lib/utils.ts               cn(): clsx + tailwind-merge, which knows the type scale
public/images/             WebP images from the design canvas
```

## Tokens to Tailwind
The CSS variables live in `app/globals.css`, and `tailwind.config.ts` maps them, so classes use token names.
- **Colors** replace Tailwind's palette: `bg-obsidian`, `bg-charcoal`, `border-graphite`, `text-text-muted`, `text-text-faint`, `text-syntax-comment`, `text-accent-slate`, `text-signal-pass`, … `slate-500` and similar don't exist.
- **Type scale:** `text-display-xl|lg|md`, `text-heading-sm`, `text-body`, `text-body-sm`, `text-mono-tag|button|nav|caption|code`, `text-pixel-metric|numeral`. Pair them with `font-sans|mono|pixel`.
- **Spacing:** Tailwind's default numeric scale plus `space-1 … space-32` (for example `p-space-12`, `gap-space-6`), `h-hatch-band` and `size-corner-marker`.
- **Radius:** `rounded-none|xs|sm|md` only.
- **Border:** `border` is always the 1px hairline.
- **Width:** `max-w-container` (1200px) and `max-w-prose` (60ch).
- **Utilities:** `.hatch`, `.hatch-solid`, `.hatch-faint`, `.pixelated`, plus the `nav:` breakpoint at 820px.
- Arbitrary pixel values such as `text-[12px]` or `px-[14px]` are fine when an artboard uses an off-scale size. Arbitrary **colors** are not.

## Components (`components/ui`, import from `@/components/ui`)
| Component | Notes |
|---|---|
| `Button` | `label` is rendered as `label()`. Variants `primary · secondary · dark · ghost`, sizes `sm` (36px) and `lg` (44px). Supports `loading` / `loadingLabel` and `disabled`. With `href` it renders a `next/link`. `buttonClasses()` gives the same styles for custom elements. |
| `SectionTag` | UPPER_SNAKE tag with a `+` square. Sizes `md` and `sm`. |
| `CommandPanel` | Client component. Package-manager tabs (arrow keys, Home and End) and `copyCommand()` with a live-region confirmation. |
| `MetricCell` | Pixel-font number plus a caption. `inline` or `block`; `sample` adds the "· sample" label. |
| `SectionFrame` | The 1200px framed column with `hatchTop`, `hatchBottom`, `bottomBorder` and corner markers. |
| `AppWindow` | Mock window chrome for the feature illustrations, built as real HTML. |
| `Badge` | `pass · fail · neutral · accent`. Always includes a word, never color alone. |
| `FnLabel`, `Spinner`, `CornerMarker` | Small helpers. |

## Design sources (local, gitignored)
- `RevalidateAI Landing Page-project/` is the canvas export: artboards in `*.dc.html`, `canvas.json` and `ds/revalidateai/tokens.json`.
  - To view it: `cd "RevalidateAI Landing Page-project" && python3 -I -m http.server`, then open an artboard file.
  - Artboard file names and routes are listed in `DESIGN.md`.
- `RevalAI build plan.pdf` is the five-session plan, including the onboarding-popup spec.

## Session workflow
1. Before writing code, list the files you will change.
2. When done, `pnpm lint` and `pnpm build` must pass.
3. Check the pages at 1440px and 390px.
4. Commit with a clear message.
5. Add a session entry to `PROGRESS.md` that includes the next goal.
