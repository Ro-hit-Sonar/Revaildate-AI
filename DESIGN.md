# RevalAI design system

This file condenses `RevalidateAI Landing Page-project/ds/revalidateai/tokens.json` and the canvas artboards. In code, every value is a CSS variable in `app/globals.css`, and Tailwind classes use the same names (see CLAUDE.md).

## Character
The look is a dark, technical grid. It uses hairline frames, a diagonal hatch, small graphite corner markers and mono "code" labels. There is a single cool accent, used rarely. Pixel and ASCII art supply the imagery.

## Color
| Token | Value | Use |
|---|---|---|
| `black` | #000000 | Contrast canvas: code panels, command boxes, image wells, footer band. Never the page background. |
| `obsidian` | #0A0A0A | Page background. |
| `charcoal` | #101010 | Card and panel fills, gutters, outer rails. |
| `grid-line` | #1A1A1A | Hairline grid, dashed guides, hatch stripes. Structure only, never text. |
| `graphite` | #282828 | Every border and frame, section-tag fill, secondary button fill, corner markers. |
| `graphite-light` | #3A3A3A | The tag's `+` square, secondary hover fill, corner markers. |
| `white` | #FFFFFF | Headlines, the bright line of two-tone headings, primary button fill. |
| `text-muted` | #A1A1A1 | Body copy (7.7:1 on obsidian). |
| `text-dim` | #8C8C8C | The grey first line of two-tone headlines, secondary values (5.8:1). |
| `text-faint` | #7A7A7A | Mono captions, metric labels, footer meta, inactive tabs. 4.6:1, the minimum allowed for text. |
| `syntax-comment` | #4D4D4D | **Decorative only:** the `/* */` around copy and the `()` on disabled labels. Fails 4.5:1, so it never carries meaning. |
| `accent-slate` | #8FA6C8 | The one accent: ASCII and dither art, code keywords and strings, focus rings, the active tab underline. |
| `accent-slate-deep` | #3E5272 | Low-density art cells, code selection. Decorative. |
| `signal-pass` | #5DBB7A | Pass and healthy states. Always paired with a word. |
| `signal-fail` | #E5664F | Fail, blocked and issue states. Always paired with a word. |

**Artboard-only colors.** The public artboards use these values but `tokens.json` doesn't list them. They are named here so no hex appears in components. Use them only where the artboard does.
| Token | Value | Where |
|---|---|---|
| `text-soft` | #D4D4D4 | Problem chips, soft code text in the Review and CLI panels, primary-button hover (State 06) |
| `ink` | #1C1C1C | Hero copy and nav links on the light pixel sky |
| `ink-muted` | #5C6B72 | Hero `::`, `/* */` and `[+]` on the light sky |
| `sky-pill` / `sky-pill-border` | rgba white 45% / rgba obsidian 12% | Hero nav pill (with `backdrop-blur`) |
| `hatch-faint` | #141414 | Faint hatch variant |

`#7C3AED` appears in the CLI and Review artboards only as **literal sample text** (an "off-palette" finding). It is content, not a color to style with.

## Typography
The fonts are Geist (`font-sans`), Geist Mono (`font-mono`) and Geist Pixel Square (`font-pixel`), all from the `geist` npm package through `next/font`.
| Style | Size / line-height / tracking | Use |
|---|---|---|
| display-xl | 72 / 1 / -0.04em | Hero headline only, two lines max. The hero artboard uses `clamp(40px, 5.2vw, 72px)` with -0.045em tracking. |
| display-lg | 56 / 1.02 / -0.035em | Section headlines: first line `text-dim`, second line `white`, wrapped in `syntax-comment` `/* */`. |
| display-md | 40 / 1.06 / -0.03em | Sub-section headlines, pull quotes, closing CTA. |
| heading-sm | 24 / 1.2 / -0.02em | Card and feature titles. The Features artboard uses 28px. |
| body | 16 / 1.55 | Intros and paragraphs in `text-muted`, 60ch max. |
| body-sm | 14 / 1.5 | Card descriptions, form help. |
| mono-tag | 13 / 500 | UPPER_SNAKE section tags. The artboards render them at 12px. |
| mono-button | 13 / 500 | Buttons as camelCase function calls: `getStarted()`. |
| mono-nav | 13 | Nav, footer links, code tabs. |
| mono-caption | 12 / +0.02em | Metric labels, figure captions, meta, in `text-faint`. |
| mono-code | 14 / 1.6 | Commands in black panels. |
| pixel-metric | 64 / 500 | Numbers only, never words. |
| pixel-numeral | 200 / 0.9 | Oversized step indexes (01, 02, 03), cropped by their cell. |

## Spacing, radius, borders, layout
- **Spacing:** 4, 8, 12, 16, 24 (card padding, gutters), 32 (grid pitch), 48 (frame edge to content), 64 (blocks), 96 (section padding), 128 (major gaps).
- **Radius:**
  - `none`: frames, cells, image wells, hatch (the default)
  - `xs` (2px): tags, chips, badges
  - `sm` (4px): buttons, inputs, tabs
  - `md` (8px): floating panels such as command boxes and app windows
- **Borders:** 1px hairline only; nothing is thicker. Corner markers are 5px `graphite-light` squares, offset -3px onto the frame line.
- **Layout:**
  - 1200px framed column with a 24px page gutter
  - 48px hatch bands above and below featured sections: `repeating-linear-gradient(135deg, grid-line 0 1px, transparent 1px 10px)`
  - multi-column layouts collapse at 820px

## Patterns
- **Buttons** are function calls: `label` + `()` in `text-faint`.
  - Primary: white on black text.
  - Secondary: graphite fill.
  - Dark: obsidian fill, used on the light hero sky.
  - States from State 06: hover, focus (1px `accent-slate` outline, 2px offset), loading (spinner plus a present-tense label such as `reviewing`), and disabled (`grid-line` fill, `syntax-comment` text).
- **Section tags:** a graphite box with a `graphite-light` `+` square and an UPPER_SNAKE label.
- **Headlines** are two-tone, with `/* */` around them in `syntax-comment`.
- **Captions** look like code: `PLAN :: NODE_01`, `sys.Tokens_Saved`, `starter_kit :: new`.
- **Focus ring:** every interactive element gets `outline: 1px solid accent-slate; outline-offset: 2px`. This is global in `globals.css`.
- **Images** are decorative (`alt=""`, `aria-hidden`). Pixel art uses `.pixelated`.

## Artboards to routes (phase A)
| Route / part | Artboard file | Title |
|---|---|---|
| `/` hero | `HeroTech.dc.html` | 01 Hero · technical. The only hero in the canvas; uses the pixel sky. |
| `/` problem | `Pain.dc.html` | 02 Problem |
| `/` features | `Features.dc.html` | 03 Features |
| `/` CLI | `Cli.dc.html` | 04 CLI |
| `/` tokens | `Tokens.dc.html` | 05 Token budget |
| `/` review | `Review.dc.html` | 06 AI review |
| `/` works with | `Compat.dc.html` | 07 Works with |
| `/` CTA | `Cta.dc.html` | 08 Final CTA |
| footer | `Footer.dc.html` | 09 Footer |
| `/` mobile | `MobileLanding.dc.html` | Mobile 01 · Landing page (390) |
| `/signup` | `AuthSignUp.dc.html`, `MobileSignUp.dc.html` | Auth 01 · Sign up |
| `/signin` | `AuthSignIn.dc.html`, `MobileSignIn.dc.html` | Auth 02 · Sign in |
| `/terms` | `Terms.dc.html`, `MobileTerms.dc.html` | Site · Terms |
| `/privacy` | `Privacy.dc.html`, `MobilePrivacy.dc.html` | Site · Privacy |
| 404 | `NotFound.dc.html`, `MobileNotFound.dc.html` | System · 404 |
| component states | `StateComponents.dc.html` | State 06 |
| OG / favicon | `LaunchOg.dc.html`, `LaunchFavicon.dc.html` | Launch 01–02 |

## Images (`public/images`)
| File | Canvas asset | Used in |
|---|---|---|
| `hero-pixel-sky.webp` | `6fd953f8…` (2398×1220) | Hero, CLI, Review, OG |
| `feature-plan.webp` | `27334b21…` (1440×960) | Features row 1 |
| `feature-build.webp` | `53a24f8a…` (1440×804) | Features row 2 |
| `feature-validate.webp` | `1474d4a2…` (1440×960) | Features row 3 |
| `ascii-art.webp` | `7ec0acc4…`, resized 3024 to 2400 | Problem, CTA |
| `footer-wordmark.webp` | `8978e69c…` (2880×1360) | Footer pixel wordmark painting |
| `signin-wave.webp` | `96ee4592…` (2880×1920) | Sign-in and auth backgrounds |

Image licenses still need checking before launch (see the plan's launch checklist).
