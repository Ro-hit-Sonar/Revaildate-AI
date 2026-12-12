import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  AppWindow,
  Badge,
  Button,
  CommandPanel,
  MetricCell,
  SectionFrame,
  SectionTag,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui"

export const metadata: Metadata = {
  title: "Components",
  robots: { index: false, follow: false },
}

// Dev-only gallery: production builds render the 404 page here.
const isProd = process.env.NODE_ENV === "production"

const variants: ButtonVariant[] = ["primary", "secondary", "dark", "ghost"]
const sizes: ButtonSize[] = ["sm", "lg"]

// Forced visual states (real hover/focus come from the component itself)
const hoverClass: Record<ButtonVariant, string> = {
  primary: "bg-text-soft",
  secondary: "bg-graphite-light",
  dark: "bg-graphite",
  ghost: "bg-graphite",
}
const focusClass = "outline outline-1 outline-offset-2 outline-accent-slate"

// Literal class strings so Tailwind generates them
const colorSwatches = [
  ["black", "bg-black"],
  ["obsidian", "bg-obsidian"],
  ["charcoal", "bg-charcoal"],
  ["grid-line", "bg-grid-line"],
  ["graphite", "bg-graphite"],
  ["graphite-light", "bg-graphite-light"],
  ["white", "bg-white"],
  ["text-muted", "bg-text-muted"],
  ["text-dim", "bg-text-dim"],
  ["text-faint", "bg-text-faint"],
  ["syntax-comment", "bg-syntax-comment"],
  ["accent-slate", "bg-accent-slate"],
  ["accent-slate-deep", "bg-accent-slate-deep"],
  ["signal-pass", "bg-signal-pass"],
  ["signal-fail", "bg-signal-fail"],
  ["text-soft *", "bg-text-soft"],
  ["ink *", "bg-ink"],
  ["ink-muted *", "bg-ink-muted"],
  ["hatch-faint *", "bg-hatch-faint"],
] as const

const typeSamples = [
  ["display-xl", "text-display-xl font-sans", "Ship code you can trust"],
  ["display-lg", "text-display-lg font-sans", "Plan. Build. Validate."],
  ["display-md", "text-display-md font-sans", "Catch slop before you commit"],
  ["heading-sm", "text-heading-sm font-sans", "Design kit, installed"],
  ["body", "text-body font-sans text-text-muted", "One command installs your kit, subagents and checks."],
  ["body-sm", "text-body-sm font-sans text-text-muted", "Runs locally. Your code never leaves your machine."],
  ["mono-tag", "text-mono-tag font-mono", "CORE_FEATURES"],
  ["mono-button", "text-mono-button font-mono", "getStarted()"],
  ["mono-nav", "text-mono-nav font-mono", "Features [+]"],
  ["mono-caption", "text-mono-caption font-mono text-text-faint", "sys.Tokens_Saved"],
  ["mono-code", "text-mono-code font-mono", "npx revalidate add kit_01"],
  ["pixel-metric", "text-pixel-metric font-pixel", "42%"],
  ["pixel-numeral", "text-pixel-numeral font-pixel", "03"],
] as const

const spacing = [
  ["space-1", "w-space-1"],
  ["space-2", "w-space-2"],
  ["space-3", "w-space-3"],
  ["space-4", "w-space-4"],
  ["space-6", "w-space-6"],
  ["space-8", "w-space-8"],
  ["space-12", "w-space-12"],
  ["space-16", "w-space-16"],
  ["space-24", "w-space-24"],
  ["space-32", "w-space-32"],
] as const

const radii = [
  ["radius-none", "rounded-none"],
  ["radius-xs", "rounded-xs"],
  ["radius-sm", "rounded-sm"],
  ["radius-md", "rounded-md"],
] as const

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-space-4 border-t border-graphite px-space-12 py-space-12">
      <h2 className="font-mono text-mono-caption text-text-faint">{`// ${title}`}</h2>
      {children}
    </section>
  )
}

function Caption({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10px] text-syntax-comment">{children}</span>
}

export default function ComponentsPage() {
  if (isProd) notFound()

  return (
    <main id="main" className="pb-space-32">
      <SectionFrame hatchTop bottomBorder aria-labelledby="dev-title">
        <div className="flex flex-col gap-space-3 px-space-12 py-space-12">
          <SectionTag size="sm">UI_STATES</SectionTag>
          <h1 id="dev-title" className="text-display-md">
            <span className="text-text-dim">Component</span> states
          </h1>
          <p className="max-w-prose text-body-sm text-text-muted">
            Dev-only gallery of components/ui. Not rendered in production builds. Swatches marked * are
            artboard-only colours (see DESIGN.md).
          </p>
        </div>

        <Group title="BUTTONS">
          {sizes.map((size) => (
            <div key={size} className="flex flex-col gap-space-4">
              <Caption>size: {size}</Caption>
              {variants.map((variant) => (
                <div key={variant} className="flex flex-wrap items-center gap-space-3">
                  <span className="w-24 font-mono text-mono-caption text-text-faint">{variant}</span>
                  <Button label="submitReview" variant={variant} size={size} />
                  <Button label="submitReview" variant={variant} size={size} className={hoverClass[variant]} />
                  <Button label="submitReview" variant={variant} size={size} className={focusClass} />
                  <Button label="submitReview" loadingLabel="reviewing" loading variant={variant} size={size} />
                  <Button label="submitReview" variant={variant} size={size} disabled />
                  <Button label="openLink" href="#buttons" variant={variant} size={size} />
                </div>
              ))}
            </div>
          ))}
          <div className="flex gap-space-6 pl-[108px]">
            <Caption>default · hover · focus · loading · disabled · link</Caption>
          </div>
        </Group>

        <Group title="SECTION_TAG">
          <div className="flex flex-wrap items-center gap-space-4">
            <SectionTag>CORE_FEATURES</SectionTag>
            <SectionTag>INDUSTRY_PAIN</SectionTag>
            <SectionTag size="sm">UI_STATES</SectionTag>
            <SectionTag size="responsive">RESPONSIVE</SectionTag>
          </div>
        </Group>

        <Group title="COMMAND_PANEL">
          <CommandPanel className="max-w-[580px]" />
          <CommandPanel
            className="max-w-[580px]"
            label="CLI command"
            tabs={[
              { id: "check", command: "npx revalidate check design" },
              { id: "secrets", command: "npx revalidate check secrets" },
            ]}
            suffix=""
            captions={["static analysis", "0 network calls"]}
          />
        </Group>

        <Group title="METRIC_CELL">
          <div className="flex flex-wrap border-l border-graphite bg-black">
            <MetricCell variant="inline" value="0" label="network calls per check" className="border-r border-graphite" />
            <MetricCell variant="inline" value="10" label="files per install" className="border-r border-graphite" />
            <MetricCell variant="inline" value="−66%" label="context payload" sample />
          </div>
          <div className="grid grid-cols-1 gap-space-6 sm:grid-cols-3">
            <MetricCell value="06" label="sys.Agent_Runtimes" />
            <MetricCell value="04" label="sys.Checks" />
            <MetricCell value="42%" label="sys.Tokens_Saved" sample />
          </div>
        </Group>

        <Group title="BADGE">
          <div className="flex flex-wrap items-center gap-space-3">
            <Badge tone="pass">PASS</Badge>
            <Badge tone="fail">FAIL</Badge>
            <Badge tone="fail">HIGH</Badge>
            <Badge tone="neutral">LOW</Badge>
            <Badge tone="accent">NEW</Badge>
          </div>
        </Group>

        <Group title="APP_WINDOW">
          <div className="relative overflow-hidden bg-black p-space-6 sm:p-space-12">
            <AppWindow
              title="starter_kit :: new"
              className="max-w-[560px]"
              footer={<Button label="exportKit" size="sm" className="h-[30px] px-space-3" />}
            >
              <div className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-space-4 gap-y-[14px]">
                <span className="text-text-faint">Category</span>
                <div className="flex flex-wrap gap-[6px]">
                  <span className="rounded-sm bg-graphite px-[10px] py-[5px]">SaaS</span>
                  <span className="rounded-sm border border-graphite px-[10px] py-[5px] text-text-muted">Portfolio</span>
                </div>
                <span className="text-text-faint">Type</span>
                <span>
                  Geist <span className="text-text-faint">/</span> Geist Mono
                </span>
              </div>
            </AppWindow>
          </div>
        </Group>

        <Group title="SECTION_FRAME">
          <p className="text-body-sm text-text-muted">
            This page sits inside a SectionFrame: 1200px column, hairline side borders, 48px hatch band and 5px
            corner markers at the top.
          </p>
          <div className="hatch h-hatch-band border border-graphite" />
          <div className="hatch-solid h-hatch-band border border-graphite" />
          <div className="hatch-faint h-hatch-band border border-graphite" />
          <Caption>.hatch · .hatch-solid · .hatch-faint</Caption>
        </Group>

        <Group title="COLOR_TOKENS">
          <div className="grid grid-cols-2 gap-space-3 sm:grid-cols-4 lg:grid-cols-5">
            {colorSwatches.map(([name, cls]) => (
              <div key={name} className="flex flex-col gap-space-2">
                <div className={`h-12 rounded-xs border border-graphite ${cls}`} />
                <span className="font-mono text-mono-caption text-text-faint">{name}</span>
              </div>
            ))}
          </div>
        </Group>

        <Group title="TYPE_SCALE">
          <div className="flex flex-col gap-space-6 overflow-hidden">
            {typeSamples.map(([name, cls, sample]) => (
              <div key={name} className="flex flex-col gap-space-1">
                <Caption>{name}</Caption>
                <span className={cls}>{sample}</span>
              </div>
            ))}
          </div>
        </Group>

        <Group title="SPACING_RADIUS">
          <div className="flex flex-col gap-space-2">
            {spacing.map(([name, cls]) => (
              <div key={name} className="flex items-center gap-space-4">
                <span className="w-20 font-mono text-mono-caption text-text-faint">{name}</span>
                <div className={`h-3 bg-accent-slate-deep ${cls}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-space-6">
            {radii.map(([name, cls]) => (
              <div key={name} className="flex flex-col items-center gap-space-2">
                <div className={`size-16 border border-graphite-light bg-charcoal ${cls}`} />
                <Caption>{name}</Caption>
              </div>
            ))}
          </div>
        </Group>
      </SectionFrame>
    </main>
  )
}
