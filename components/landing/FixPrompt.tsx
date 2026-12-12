import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { CopyPromptButton } from "./CopyPromptButton"

/** The `fix.prompt` box under a sample check or review. `copyText` is the plain-text prompt. */
export function FixPrompt({ children, copyText, className }: { children: ReactNode; copyText: string; className?: string }) {
  return (
    <div
      className={cn(
        "m-space-3 rounded-sm border border-graphite bg-charcoal p-space-3 font-mono text-[12px] leading-[1.6] nav:mx-space-4 nav:mb-[14px] nav:px-[14px]",
        className,
      )}
    >
      <div className="mb-space-1 flex items-center justify-between text-[11px] text-text-faint">
        <span>fix.prompt</span>
        <CopyPromptButton text={copyText} />
      </div>
      <p className="text-text-soft">{children}</p>
    </div>
  )
}
