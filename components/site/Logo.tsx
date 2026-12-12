import Link from "next/link"
import { cn } from "@/lib/utils"

/** Pixel-step mark + "RevalAI" in Geist Pixel. Colour follows currentColor. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <Link href="/" aria-label="RevalAI home" className={cn("flex items-center gap-space-2", className)}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <rect x="0" y="8" width="4" height="4" />
        <rect x="4" y="12" width="4" height="4" />
        <rect x="8" y="8" width="4" height="4" />
        <rect x="12" y="4" width="4" height="4" />
        <rect x="12" y="0" width="4" height="4" />
      </svg>
      <span className={cn("font-pixel font-medium leading-none", size === "md" ? "text-[20px]" : "text-[22px]")}>RevalAI</span>
    </Link>
  )
}
