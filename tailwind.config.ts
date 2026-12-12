import type { Config } from "tailwindcss"
import defaultTheme from "tailwindcss/defaultTheme"

/**
 * Every value maps to a CSS variable in app/globals.css.
 * `colors`, `borderRadius`, `borderWidth` and `fontFamily` REPLACE Tailwind's
 * defaults, so only design-system values exist as classes.
 */
const v = (name: string) => `var(--${name})`

const colorTokens = [
  "black",
  "obsidian",
  "charcoal",
  "grid-line",
  "graphite",
  "graphite-light",
  "white",
  "text-muted",
  "text-dim",
  "text-faint",
  "syntax-comment",
  "accent-slate",
  "accent-slate-deep",
  "signal-pass",
  "signal-fail",
  // artboard-only (see DESIGN.md)
  "text-soft",
  "ink",
  "ink-muted",
  "sky-pill",
  "sky-pill-border",
  "hatch-faint",
] as const

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      ...Object.fromEntries(colorTokens.map((c) => [c, v(c)])),
    },
    borderRadius: {
      none: v("radius-none"),
      xs: v("radius-xs"),
      sm: v("radius-sm"),
      md: v("radius-md"),
      full: "9999px",
    },
    borderWidth: {
      DEFAULT: v("hairline"),
      0: "0",
    },
    fontFamily: {
      sans: v("font-sans"),
      mono: v("font-mono"),
      pixel: v("font-pixel"),
    },
    extend: {
      spacing: {
        "space-1": v("space-1"),
        "space-2": v("space-2"),
        "space-3": v("space-3"),
        "space-4": v("space-4"),
        "space-6": v("space-6"),
        "space-8": v("space-8"),
        "space-12": v("space-12"),
        "space-16": v("space-16"),
        "space-24": v("space-24"),
        "space-32": v("space-32"),
        "hatch-band": v("hatch-band"),
        "corner-marker": v("corner-marker"),
      },
      maxWidth: {
        container: v("container-max"),
        prose: "60ch",
      },
      fontSize: {
        "display-xl": ["72px", { lineHeight: "1", letterSpacing: "-0.04em", fontWeight: "400" }],
        "display-lg": ["56px", { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "400" }],
        "display-md": ["40px", { lineHeight: "1.06", letterSpacing: "-0.03em", fontWeight: "400" }],
        "heading-sm": ["24px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "400" }],
        body: ["16px", { lineHeight: "1.55", letterSpacing: "-0.005em", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        "mono-tag": ["13px", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500" }],
        "mono-button": ["13px", { lineHeight: "1", fontWeight: "500" }],
        "mono-nav": ["13px", { lineHeight: "1.2", fontWeight: "400" }],
        "mono-caption": ["12px", { lineHeight: "1.4", letterSpacing: "0.02em", fontWeight: "400" }],
        "mono-code": ["14px", { lineHeight: "1.6", fontWeight: "400" }],
        "pixel-metric": ["64px", { lineHeight: "1", fontWeight: "500" }],
        "pixel-numeral": ["200px", { lineHeight: "0.9", fontWeight: "500" }],
      },
      screens: {
        // artboards collapse multi-column layouts at 820px
        ...defaultTheme.screens,
        nav: "820px",
      },
      animation: {
        spin: "spin 0.9s linear infinite",
      },
    },
  },
  plugins: [],
}

export default config
