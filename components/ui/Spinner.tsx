import { cn } from "@/lib/utils"

/** 14px ring spinner from State 06. Inherits colour via currentColor. */
export function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cn("animate-spin", className)} width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
      <path d="M9 2a7 7 0 0 1 7 7" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
