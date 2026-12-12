import { cn } from "@/lib/utils"

type SectionTagProps = {
  /** UPPER_SNAKE_CASE label, e.g. CORE_FEATURES */
  children: React.ReactNode
  size?: "md" | "sm"
  className?: string
}

/** Graphite tag box with a leading `+` square. Artboards: 02 Problem, 03 Features, State 06. */
export function SectionTag({ children, size = "md", className }: SectionTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-stretch self-start overflow-hidden rounded-xs bg-graphite font-mono font-medium tracking-[0.04em] text-white",
        size === "md" ? "h-7 text-[12px]" : "h-6 text-[11px]",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("flex items-center justify-center bg-graphite-light", size === "md" ? "w-7" : "w-6")}>
        +
      </span>
      <span className={cn("flex items-center", size === "md" ? "px-[10px]" : "px-space-2")}>{children}</span>
    </span>
  )
}
