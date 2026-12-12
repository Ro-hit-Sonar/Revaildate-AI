"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { cn } from "@/lib/utils"
import { FnLabel } from "./FnLabel"

export type CommandTab = {
  /** tab label, e.g. "npx" */
  id: string
  /** command without the highlighted suffix, e.g. "npx revalidate add" */
  command: string
}

type CommandPanelProps = {
  tabs?: CommandTab[]
  /** highlighted argument appended to every command, e.g. "kit_01" */
  suffix?: string
  /** two captions under the code box */
  captions?: [string, string]
  /** accessible name for the tablist */
  label?: string
  className?: string
}

export const DEFAULT_COMMAND_TABS: CommandTab[] = [
  { id: "npx", command: "npx revalidate add" },
  { id: "pnpm", command: "pnpm dlx revalidate add" },
  { id: "bun", command: "bunx revalidate add" },
]

/**
 * Package-manager command box from 01 Hero. Tabs switch the command,
 * copyCommand() writes it to the clipboard and confirms via a live region.
 */
export function CommandPanel({
  tabs = DEFAULT_COMMAND_TABS,
  suffix = "kit_01",
  captions = ["writes .claude/ + AGENTS.md", "runs locally"],
  label = "Package manager",
  className,
}: CommandPanelProps) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle")
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  const current = tabs[active]
  const fullCommand = suffix ? `${current.command} ${suffix}` : current.command

  useEffect(() => {
    if (copied === "idle") return
    const t = setTimeout(() => setCopied("idle"), 2000)
    return () => clearTimeout(t)
  }, [copied])

  function select(i: number) {
    setActive(i)
    setCopied("idle")
    tabRefs.current[i]?.focus()
  }

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = tabs.length - 1
    if (e.key === "ArrowRight") select(active === last ? 0 : active + 1)
    else if (e.key === "ArrowLeft") select(active === 0 ? last : active - 1)
    else if (e.key === "Home") select(0)
    else if (e.key === "End") select(last)
    else return
    e.preventDefault()
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(fullCommand)
      setCopied("copied")
    } catch {
      setCopied("failed")
    }
  }

  return (
    <div className={cn("rounded-md border border-graphite bg-black text-left font-mono", className)}>
      <div className="flex items-center justify-between gap-space-2 px-space-2 pt-space-2 nav:gap-space-3 nav:px-space-3 nav:pt-space-3">
        <div role="tablist" aria-label={label} className="flex gap-[2px] nav:gap-space-1">
          {tabs.map((tab, i) => {
            const selected = i === active
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`${baseId}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={onTabKeyDown}
                className={cn(
                  "h-11 rounded-sm px-space-3 text-mono-nav transition-colors nav:h-8",
                  selected ? "bg-graphite text-white" : "text-text-faint hover:text-white",
                )}
              >
                {tab.id}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          onClick={copy}
          className="h-11 shrink-0 rounded-sm px-space-2 text-[12px] text-white transition-colors hover:bg-graphite nav:h-8 nav:px-[10px]"
        >
          <FnLabel>{copied === "copied" ? "copied" : copied === "failed" ? "copyFailed" : "copyCommand"}</FnLabel>
        </button>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="m-space-2 overflow-x-auto whitespace-nowrap rounded-sm border border-graphite bg-charcoal px-[14px] py-space-3 text-[13px] leading-[1.6] text-white nav:m-space-3 nav:px-space-4 nav:py-[14px] nav:text-mono-code"
      >
        <span aria-hidden="true" className="text-text-faint">
          ${" "}
        </span>
        {current.command}
        {suffix && <span className="text-accent-slate"> {suffix}</span>}
      </div>

      <div className="flex justify-between gap-space-3 px-[14px] pb-space-3 text-[11px] text-text-faint nav:px-space-4 nav:pb-[14px] nav:text-[12px]">
        <span>{captions[0]}</span>
        <span>{captions[1]}</span>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copied === "copied" ? `Copied: ${fullCommand}` : copied === "failed" ? "Copy failed. Select the command to copy it manually." : ""}
      </span>
    </div>
  )
}
