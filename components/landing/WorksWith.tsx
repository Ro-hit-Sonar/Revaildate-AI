import { SectionFrame } from "@/components/ui"
import { cn } from "@/lib/utils"
import { SectionIntro, TwoToneTitle } from "./parts"

const TOOLS = ["Cursor", "Codex", "Gemini CLI", "Copilot"]

/** Claude Code gets everything; the other four tools share one support level per row. */
const ROWS = [
  { feature: "Design kit and DESIGN.md", others: true },
  { feature: "Context and rules files", others: true },
  { feature: "Local checks and pre-commit hook", others: true },
  { feature: "Subagents", others: false },
  { feature: "Slash commands", others: false },
  { feature: "Hooks and design skill", others: false },
]

function Mark({ supported }: { supported: boolean }) {
  return supported ? (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" role="img" aria-label="Supported" className="mx-auto text-white">
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" role="img" aria-label="Not included" className="mx-auto text-text-faint">
      <circle cx="8" cy="8" r="5" />
      <path d="M4.5 11.5l7-7" />
    </svg>
  )
}

/** 07 Works with: compatibility matrix. Below 820px the four other tools collapse into one column. */
export function WorksWith() {
  return (
    <SectionFrame id="works-with" bottomBorder aria-labelledby="works-with-title">
      <SectionIntro
        tag="WORKS_WITH"
        className="nav:pb-14"
        title={<TwoToneTitle id="works-with-title" dim="Your tools." bright="Your tokens." />}
        body="The CLI writes files your AI tool already reads and runs its checks on your machine. Claude Code gets the full set; other tools get the kit, rules and checks."
      />

      {/* desktop: full matrix, scrolls horizontally if squeezed */}
      <div className="mx-space-12 mb-space-6 hidden overflow-x-auto border border-graphite nav:block" tabIndex={0} aria-label="Compatibility matrix">
        <table className="w-full min-w-[760px] border-collapse text-[14px]">
          <caption className="sr-only">Feature support by AI tool</caption>
          <thead>
            <tr className="bg-charcoal font-mono text-[12px] text-text-muted">
              <th scope="col" className="border-b border-graphite px-5 py-[14px] text-left font-normal">
                Feature
              </th>
              <th scope="col" className="border-b border-graphite px-space-3 py-[14px] font-normal text-white">
                Claude Code
              </th>
              {TOOLS.map((t) => (
                <th key={t} scope="col" className="border-b border-graphite px-space-3 py-[14px] font-normal">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-center">
            {ROWS.map((r, i) => {
              const cell = cn(i < ROWS.length - 1 && "border-b border-grid-line")
              return (
                <tr key={r.feature}>
                  <th scope="row" className={cn("px-5 py-space-4 text-left font-normal", cell)}>
                    {r.feature}
                  </th>
                  <td className={cell}>
                    <Mark supported />
                  </td>
                  {TOOLS.map((t) => (
                    <td key={t} className={cell}>
                      <Mark supported={r.others} />
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* mobile: three columns */}
      <div className="px-5 pb-space-8 nav:hidden">
        <table className="w-full border-collapse border border-graphite text-[13px]">
          <caption className="sr-only">Feature support by AI tool</caption>
          <thead>
            <tr className="bg-charcoal text-left font-mono text-[11px] text-text-faint">
              <th scope="col" className="border-b border-graphite p-space-3 font-normal">
                Feature
              </th>
              <th scope="col" className="w-16 border-b border-l border-graphite px-[6px] py-space-3 text-center font-normal">
                Claude Code
              </th>
              <th scope="col" className="w-[92px] border-b border-l border-graphite px-[6px] py-space-3 text-center font-normal">
                Cursor, Codex, Gemini, Copilot
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => {
              const line = i < ROWS.length - 1 && "border-b border-b-grid-line"
              return (
                <tr key={r.feature}>
                  <th scope="row" className={cn("p-space-3 text-left font-normal", line)}>
                    {r.feature}
                  </th>
                  <td className={cn("border-l border-graphite text-center", line)}>
                    <Mark supported />
                  </td>
                  <td className={cn("border-l border-graphite text-center", line)}>
                    <Mark supported={r.others} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="-mt-space-4 px-5 pb-space-8 font-mono text-[11px] tracking-[0.04em] text-text-faint nav:mt-0 nav:px-space-12 nav:pb-space-16">
        <span className="hidden nav:inline">COMPATIBILITY MATRIX :: </span>ONE KIT, EVERY TOOL
      </p>
    </SectionFrame>
  )
}
