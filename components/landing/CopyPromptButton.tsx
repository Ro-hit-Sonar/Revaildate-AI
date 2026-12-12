"use client"

import { useEffect, useState } from "react"
import { FnLabel } from "@/components/ui"

/** copyPrompt() in the sample fix.prompt boxes. Copies the prompt text and announces it. */
export function CopyPromptButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")

  useEffect(() => {
    if (state === "idle") return
    const t = setTimeout(() => setState("idle"), 2000)
    return () => clearTimeout(t)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="h-8 rounded-sm bg-graphite px-[10px] text-[11px] text-white transition-colors hover:bg-graphite-light nav:h-6 nav:bg-transparent nav:px-[6px] nav:hover:bg-graphite"
      >
        <FnLabel>{state === "copied" ? "copied" : state === "failed" ? "copyFailed" : "copyPrompt"}</FnLabel>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Fix prompt copied" : state === "failed" ? "Copy failed. Select the prompt to copy it manually." : ""}
      </span>
    </>
  )
}
