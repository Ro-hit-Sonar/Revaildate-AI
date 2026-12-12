"use client"

import { useEffect, useState } from "react"
import { SectionTag } from "@/components/ui"

const HOUR = 60 * 60 * 1000

type Remaining = { kind: "hours"; hours: number } | { kind: "soon" } | { kind: "now" }

function remaining(liveAt: string | null, now: number): Remaining {
  if (!liveAt) return { kind: "hours", hours: 48 }
  const ms = new Date(liveAt).getTime() - now
  if (ms <= 0) return { kind: "now" }
  if (ms < HOUR) return { kind: "soon" }
  return { kind: "hours", hours: Math.ceil(ms / HOUR) }
}

/**
 * Floating card pinned to the bottom of every page while the site is being upgraded.
 * Counts down the hours to NEXT_PUBLIC_SITE_LIVE_AT; without it, says "48 hours".
 */
export function UpgradeNotice({ liveAt }: { liveAt: string | null }) {
  // Static pages can't know the visitor's clock, so the first render uses the
  // fallback copy and the effect swaps in the real countdown.
  const [state, setState] = useState<Remaining>({ kind: "hours", hours: 48 })

  useEffect(() => {
    const tick = () => setState(remaining(liveAt, Date.now()))
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [liveAt])

  return (
    <>
      <div aria-hidden="true" className="h-[168px] bg-black" />
      <div
        role="region"
        aria-label="Site notice"
        className="fixed inset-x-space-4 bottom-space-4 z-40 mx-auto flex max-w-[440px] flex-col gap-space-3 rounded-md border border-graphite bg-obsidian p-space-4"
      >
        <SectionTag size="sm">SYSTEM_UPGRADE</SectionTag>
        <p className="text-body-sm text-text-muted">
          We are upgrading. The full site will be live{" "}
          {state.kind === "hours" && (
            <>
              <span className="whitespace-nowrap">
                in <span className="font-pixel text-[18px] leading-none text-white">{state.hours}</span>{" "}
                <span className="text-white">{state.hours === 1 ? "hour" : "hours"}</span>.
              </span>
            </>
          )}
          {state.kind === "soon" && <span className="text-white">in under an hour.</span>}
          {state.kind === "now" && <span className="text-white">any moment now.</span>}
        </p>
        <span className="font-mono text-mono-caption text-text-faint">sys.status :: rebuilding</span>
      </div>
    </>
  )
}
