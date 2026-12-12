import Image from "next/image"
import { SectionFrame, SectionTag } from "@/components/ui"
import { CodeComment } from "./parts"

const CHIPS = ["Generic AI look", "Wasted tokens", "Unchecked code"]

const PILLARS = [
  {
    label: "Design system first",
    icon: (
      <>
        <rect x="3" y="3" width="14" height="14" />
        <path d="M3 8h14M8 8v9" />
      </>
    ),
  },
  { label: "Your own AI tokens", icon: <path d="M7 6l-4 4 4 4M13 6l4 4-4 4" /> },
  {
    label: "Checked before commit",
    icon: (
      <>
        <path d="M10 3l6 2.5v4.5c0 3.5-2.6 6-6 7-3.4-1-6-3.5-6-7V5.5z" />
        <path d="M7.5 10l2 2 3.5-4" />
      </>
    ),
  },
]

/** 02 Problem: ASCII art + INDUSTRY_PAIN card, then three pillars. */
export function Problem() {
  return (
    <SectionFrame id="problem" hatchTop aria-labelledby="problem-title" innerClassName="border-b nav:border-b-0">
      <div className="grid border-b border-graphite nav:grid-cols-2">
        <div className="relative h-[200px] overflow-hidden border-b border-graphite bg-black nav:h-auto nav:min-h-[520px] nav:border-b-0 nav:border-r">
          <Image
            src="/images/ascii-art.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 820px) 600px, 100vw"
            className="object-cover object-[18%_30%]"
          />
        </div>

        <div className="flex items-center px-5 py-space-8 nav:px-space-12 nav:py-space-16">
          <div className="flex w-full flex-col gap-[18px] nav:gap-space-6 nav:border nav:border-graphite nav:bg-charcoal nav:p-10">
            <SectionTag size="responsive">INDUSTRY_PAIN</SectionTag>
            <h2 id="problem-title" className="text-[30px] font-normal leading-[1.08] tracking-[-0.03em] nav:text-display-md">
              <span className="text-text-dim">AI-built sites are broken:</span> same gradients, same layouts, same leaked keys.
            </h2>
            <p className="text-[15px] leading-[1.55] text-text-muted">
              <CodeComment>
                Left alone, models reach for purple gradients, emoji icons and three centered cards. They burn tokens
                re-reading context and ship secrets in client code.
              </CodeComment>
            </p>
            <ul className="flex flex-wrap gap-[6px] font-mono text-[12px] text-text-soft nav:mt-space-6 nav:gap-space-2 nav:text-[13px]">
              {CHIPS.map((chip) => (
                <li key={chip} className="rounded-sm border border-graphite bg-charcoal px-[10px] py-[7px] nav:bg-obsidian nav:px-space-3 nav:py-space-2">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ul className="grid nav:grid-cols-3 nav:text-center">
        {PILLARS.map((p, i) => (
          <li
            key={p.label}
            className={
              "flex h-[60px] items-center gap-[14px] border-graphite px-5 text-[15px] nav:h-auto nav:flex-col nav:gap-space-3 nav:px-space-6 nav:py-space-8 " +
              (i < PILLARS.length - 1 ? "border-b nav:border-b-0 nav:border-r" : "")
            }
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" className="shrink-0 text-text-muted">
              {p.icon}
            </svg>
            {p.label}
          </li>
        ))}
      </ul>
    </SectionFrame>
  )
}
