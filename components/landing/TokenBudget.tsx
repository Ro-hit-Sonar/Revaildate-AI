import { SectionFrame, SectionTag } from "@/components/ui"
import { cn } from "@/lib/utils"
import { CodeComment } from "./parts"

/** True by design: what one install writes. No sample label needed. */
const METRICS = [
  { label: "sys.Subagents", short: "agents", value: "06", desc: "Specialists installed per project" },
  { label: "sys.Commands", short: "commands", value: "04", desc: "/plan, /review, /handoff, /fix" },
  { label: "sys.Local_Checks", short: "checks", value: "03", desc: "Design, secrets and launch" },
]

const STEPS = [
  { node: "01 :: AUDIT", title: "Context audit", desc: "Measures your context files and flags bloat before it costs you." },
  { node: "02 :: IGNORE", title: "Ignore rules", desc: "Keeps node_modules, build output and lockfiles out of what the AI reads." },
  { node: "03 :: /plan", title: "Task splitter", desc: "Breaks a feature into small, session-sized steps with one prompt each." },
  { node: "04 :: /handoff", title: "Handoff notes", desc: "Saves a short session summary so the next one starts fresh." },
]

function HatchRail({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={cn("hatch hidden w-space-12 shrink-0 border-graphite nav:block", side === "left" ? "border-r" : "border-l")}
    />
  )
}

/** 05 Token budget. */
export function TokenBudget() {
  return (
    <SectionFrame id="tokens" bottomBorder aria-labelledby="tokens-title">
      <div className="flex flex-col gap-space-4 px-5 pb-space-8 pt-14 nav:items-center nav:gap-5 nav:px-space-12 nav:pb-space-16 nav:pt-[112px] nav:text-center">
        <SectionTag size="responsive" className="nav:self-center">
          TOKEN_BUDGET
        </SectionTag>
        <h2
          id="tokens-title"
          className="max-w-[760px] text-[32px] font-normal leading-[1.06] tracking-[-0.035em] nav:text-[48px] nav:leading-[1.04]"
        >
          Spend tokens on building, <br className="hidden nav:block" />
          <span className="text-text-dim">not re-reading context.</span>
        </h2>
        <p className="max-w-[520px] text-[15px] leading-[1.55] text-text-muted">
          <CodeComment>Lean context files, scoped tasks and fresh-session handoffs keep every prompt small.</CodeComment>
        </p>
      </div>

      <div className="flex border-y border-graphite">
        <HatchRail side="left" />
        <dl className="grid grow grid-cols-3 text-center">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={cn("flex flex-col px-space-2 py-space-6 nav:px-space-6 nav:py-10", i < METRICS.length - 1 && "border-r border-graphite")}
            >
              <dt className="order-1 font-mono text-[11px] text-text-faint nav:text-[12px]">
                <span aria-hidden="true">[ </span>
                <span className="nav:hidden">{m.short}</span>
                <span className="hidden nav:inline">{m.label}</span>
                <span aria-hidden="true"> ]</span>
              </dt>
              <dd className="order-2 mb-[10px] mt-space-3 font-pixel text-[44px] font-medium leading-none nav:my-space-4 nav:text-pixel-metric">
                {m.value}
              </dd>
              <dd className="order-3 text-[12px] leading-[1.4] text-text-muted nav:text-body-sm">{m.desc}</dd>
            </div>
          ))}
        </dl>
        <HatchRail side="right" />
      </div>

      <ol className="grid grid-cols-2 nav:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s.node}
            className={cn(
              "flex flex-col gap-space-2 border-graphite px-space-4 py-5 nav:gap-space-3 nav:px-7 nav:pb-10 nav:pt-space-8",
              i % 2 === 0 && "border-r",
              i < 2 && "border-b nav:border-b-0",
              i < STEPS.length - 1 ? "nav:border-r" : "nav:border-r-0",
            )}
          >
            <span className="font-mono text-[11px] text-text-faint">{s.node}</span>
            <h3 className="text-[15px] font-normal tracking-[-0.01em] nav:text-[18px]">{s.title}</h3>
            <p className="text-[13px] leading-[1.5] text-text-muted nav:text-body-sm">{s.desc}</p>
          </li>
        ))}
      </ol>
    </SectionFrame>
  )
}
