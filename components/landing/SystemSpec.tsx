import { MetricCell } from "@/components/ui"
import { cn } from "@/lib/utils"

/**
 * True by design (counts of what the CLI writes and supports), except the
 * context-payload figure, which comes from a sample audit and is labelled so.
 */
const SPECS = [
  { value: "0", label: "network calls per check" },
  { value: "10", label: "files per install" },
  { value: "05", label: "agent runtimes" },
  { value: "−66%", label: "context payload", sample: true },
]

/** SYSTEM_SPEC strip under the hero. A 2×2 grid below 820px. */
export function SystemSpec() {
  return (
    <section aria-label="System spec" className="bg-black">
      <div className="mx-auto flex max-w-container flex-col gap-[14px] px-space-4 pb-space-6 pt-5 nav:flex-row nav:items-center nav:gap-space-8 nav:px-space-6 nav:py-5">
        <h2 className="whitespace-nowrap font-mono text-[12px] font-normal tracking-[0.04em] text-white">SYSTEM_SPEC</h2>
        <ul className="grid grid-cols-2 border border-graphite nav:flex nav:grow nav:flex-wrap nav:border-y-0 nav:border-r-0">
          {SPECS.map((spec, i) => (
            <li
              key={spec.label}
              className={cn(
                "border-graphite",
                i % 2 === 0 && "border-r",
                i < 2 && "border-b",
                "nav:border-b-0",
                i < SPECS.length - 1 ? "nav:border-r" : "nav:border-r-0",
              )}
            >
              <MetricCell
                variant="inline"
                value={spec.value}
                label={spec.label}
                sample={spec.sample}
                className="flex-col items-start gap-[6px] p-[14px] nav:flex-row nav:items-baseline nav:gap-[10px] nav:px-5 nav:py-[6px]"
                valueClassName="text-[22px] nav:text-[20px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
