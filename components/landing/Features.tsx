import Link from "next/link"
import { Badge, buttonClasses, FnLabel, SectionFrame, type BadgeTone } from "@/components/ui"
import { GET_STARTED_HREF } from "@/lib/links"
import { cn } from "@/lib/utils"
import { FeatureRow } from "./FeatureRow"
import { FixPrompt } from "./FixPrompt"
import { Prompt, SectionIntro, TwoToneTitle } from "./parts"
import { SAMPLE_OFF_PALETTE_HEX } from "./sample"

/* ---------- row 1: starter kit form ---------- */

function Choice({ children, selected, strike }: { children: string; selected?: boolean; strike?: boolean }) {
  return (
    <li
      className={cn(
        "rounded-sm px-[10px] py-[5px]",
        selected ? "bg-graphite text-white" : "border border-graphite text-text-muted",
        strike && "line-through",
      )}
    >
      {children}
      {selected && <span className="sr-only"> (selected)</span>}
    </li>
  )
}

const SWATCHES = [
  { name: "obsidian", className: "bg-obsidian border border-graphite-light" },
  { name: "graphite", className: "bg-graphite" },
  { name: "accent slate", className: "bg-accent-slate" },
  { name: "soft grey", className: "bg-text-soft" },
  { name: "white", className: "bg-white" },
]

function KitWindow() {
  return (
    <dl className="grid grid-cols-1 gap-y-space-2 nav:grid-cols-[76px_minmax(0,1fr)] nav:items-center nav:gap-x-space-4 nav:gap-y-[14px]">
      <dt className="text-[11px] text-text-faint nav:text-[12px]">Category</dt>
      <dd className="mb-[6px] nav:mb-0">
        <ul className="flex flex-wrap gap-[6px]">
          <Choice selected>SaaS</Choice>
          <Choice>Portfolio</Choice>
          <Choice>Docs</Choice>
        </ul>
      </dd>
      <dt className="text-[11px] text-text-faint nav:text-[12px]">Feel</dt>
      <dd className="mb-[6px] nav:mb-0">
        <ul className="flex flex-wrap gap-[6px]">
          <Choice>Calm</Choice>
          <Choice selected>Technical</Choice>
          <Choice>Playful</Choice>
        </ul>
      </dd>
      <dt className="text-[11px] text-text-faint nav:text-[12px]">Palette</dt>
      <dd className="mb-[6px] nav:mb-0">
        <ul className="flex gap-space-1 nav:gap-[6px]">
          {SWATCHES.map((s) => (
            <li key={s.name} className={cn("size-[22px] nav:size-[26px]", s.className)}>
              <span className="sr-only">{s.name}</span>
            </li>
          ))}
        </ul>
      </dd>
      <dt className="text-[11px] text-text-faint nav:text-[12px]">Type</dt>
      <dd className="mb-[6px] nav:mb-0">
        Geist <span className="text-text-faint">/</span> Geist Mono
      </dd>
      <dt className="text-[11px] text-text-faint nav:text-[12px]">Avoid</dt>
      <dd>
        <ul className="flex flex-wrap gap-[6px]">
          <Choice strike>purple gradients</Choice>
          <Choice strike>emoji icons</Choice>
        </ul>
      </dd>
    </dl>
  )
}

/* ---------- row 2: install log ---------- */

function Wrote({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <span className="text-signal-pass">wrote</span> {children}
    </li>
  )
}

function InstallLog() {
  return (
    <ul className="flex flex-col gap-space-1 leading-[1.65] text-text-soft nav:gap-0 nav:leading-[1.85]">
      <li>
        <Prompt>
          npx revalidate add <span className="text-accent-slate">kit_01</span>
        </Prompt>
      </li>
      <li className="text-text-faint">fetching kit_01</li>
      <Wrote>DESIGN.md, app/tokens.css</Wrote>
      <Wrote>
        CLAUDE.md, AGENTS.md<span className="hidden nav:inline">, .cursor/rules/revalai.mdc</span>
      </Wrote>
      <Wrote>
        .claude/agents/ <span className="text-text-faint nav:hidden">6 files</span>
        <span className="hidden text-text-muted nav:inline">
          design-guardian, code-reviewer, security-auditor, test-writer, a11y-checker, planner
        </span>
      </Wrote>
      <Wrote>
        .claude/commands/ <span className="text-text-faint nav:text-text-muted">plan, review, handoff, fix</span>
      </Wrote>
      <Wrote>
        .claude/settings.json <span className="text-text-faint nav:text-text-muted">hooks</span>
      </Wrote>
      <li className="text-white">done. 6 agents and 4 commands installed.</li>
    </ul>
  )
}

/* ---------- row 3: check results ---------- */

const CHECKS: { check: string; file: string; note?: string; result: "FAIL" | "PASS" }[] = [
  { check: "design", file: "app/page.tsx", note: `${SAMPLE_OFF_PALETTE_HEX} off-palette`, result: "FAIL" },
  { check: "secrets", file: "lib/stripe.ts", note: "live key in client", result: "FAIL" },
  { check: "launch", file: "app/layout.tsx", result: "PASS" },
]
const tone: Record<"FAIL" | "PASS", BadgeTone> = { FAIL: "fail", PASS: "pass" }

function ChecksTable() {
  return (
    <>
      <table className="block w-full border-collapse text-left nav:table">
        <caption className="sr-only">Sample check results</caption>
        <thead className="hidden nav:table-header-group">
          <tr className="border-b border-graphite text-[11px] text-text-faint">
            <th scope="col" className="w-[84px] px-space-1 py-[6px] font-normal">CHECK</th>
            <th scope="col" className="px-space-1 py-[6px] font-normal">FILE</th>
            <th scope="col" className="w-[76px] px-space-1 py-[6px] font-normal">RESULT</th>
          </tr>
        </thead>
        <tbody className="block nav:table-row-group">
          {CHECKS.map((c, i) => (
            <tr
              key={c.check}
              className={cn(
                "grid grid-cols-[minmax(0,1fr)_auto] gap-y-[6px] border-b p-space-3 nav:table-row nav:p-0",
                i === CHECKS.length - 1 ? "border-graphite nav:border-grid-line" : "border-grid-line",
              )}
            >
              <th scope="row" className="font-normal text-white nav:px-space-1 nav:py-space-2 nav:text-text-muted">
                {c.check}
              </th>
              <td className="col-span-2 row-start-2 text-text-muted nav:px-space-1 nav:py-space-2 nav:text-white">
                {c.file} {c.note && <span className="text-text-faint">{c.note}</span>}
              </td>
              <td className="col-start-2 row-start-1 nav:px-space-1 nav:py-space-2">
                <Badge tone={tone[c.result]}>{c.result}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <FixPrompt className="nav:mx-0" copyText={`In app/page.tsx, replace ${SAMPLE_OFF_PALETTE_HEX} with var(--accent-slate).`}>
        In app/page.tsx, replace <span className="text-accent-slate">{SAMPLE_OFF_PALETTE_HEX}</span> with{" "}
        <span className="text-accent-slate">var(--accent-slate)</span>.
      </FixPrompt>
    </>
  )
}

/** 03 Features: Plan. Build. Validate. */
export function Features() {
  return (
    <SectionFrame id="features" bottomBorder aria-labelledby="features-title">
      <SectionIntro
        tag="CORE_FEATURES"
        cols="nav:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        className="nav:pb-[72px]"
        title={<TwoToneTitle id="features-title" dim="Plan. Build." bright="Validate." />}
        body="One workspace for your design kit, your agent files and every review, wired into the AI tool you already use."
      />

      <FeatureRow
        id="kit"
        node="PLAN :: NODE_01"
        title={["Start with a design system,", "not a blank prompt"]}
        body="Pick a category, a feel, references and things to avoid. Get palette, type and motion tokens your AI tool has to follow."
        action={{ label: "exploreKit", href: GET_STARTED_HREF }}
        image="/images/feature-plan.webp"
        imagePosition="center 70%"
        windowTitle="starter_kit :: new"
        bodyClassName="p-space-3 nav:px-5 nav:py-[18px]"
        windowFooter={
          <Link
            href={GET_STARTED_HREF}
            className={buttonClasses({ variant: "primary", className: "h-11 w-full text-[13px] nav:h-[30px] nav:w-auto nav:px-space-3 nav:text-[12px]" })}
          >
            <FnLabel>exportKit</FnLabel>
          </Link>
        }
        caption="CATEGORY + FEEL + REFERENCES → DESIGN TOKENS"
        hideMobileAction
      >
        <KitWindow />
      </FeatureRow>

      <FeatureRow
        id="agents"
        node="BUILD :: NODE_02"
        title={["Expert subagents,", "installed in one command"]}
        body="Design guardian, code reviewer, security auditor, test writer, accessibility checker and planner, plus slash commands and hooks for Claude Code."
        action={{ label: "viewAgents", href: "/#cli" }}
        image="/images/feature-build.webp"
        imagePosition="center 60%"
        windowTitle="zsh :: my-app"
        bodyClassName="overflow-x-auto p-space-3 nav:px-5 nav:py-space-4"
        caption="AGENTS, COMMANDS AND HOOKS WRITTEN INTO YOUR PROJECT"
      >
        <InstallLog />
      </FeatureRow>

      <FeatureRow
        id="checks"
        node="VALIDATE :: NODE_03"
        title={["Catch drift and leaks", "before you commit"]}
        body="Local checks for off-palette colors, exposed keys and missing launch basics. Every failure comes with a fix prompt for your AI tool."
        action={{ label: "runChecks", href: "/#cli" }}
        image="/images/feature-validate.webp"
        imagePosition="center"
        windowTitle="revalidate check :: all"
        bodyClassName="p-0 nav:px-space-4 nav:pb-0 nav:pt-space-3"
        caption="RUNS ON YOUR MACHINE, NO API CALLS"
      >
        <ChecksTable />
      </FeatureRow>
    </SectionFrame>
  )
}
