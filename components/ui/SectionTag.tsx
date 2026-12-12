import { cn } from "@/lib/utils"

type SectionTagProps = {
  /** UPPER_SNAKE_CASE label, e.g. CORE_FEATURES */
  children: React.ReactNode
  /** "responsive": sm below 820px, md above (mobile artboards) */
  size?: "md" | "sm" | "responsive"
  className?: string
}

/** Graphite tag box with a leading `+` square. Artboards: 02 Problem, 03 Features, State 06. */
export function SectionTag({ children, size = "md", className }: SectionTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-stretch self-start overflow-hidden rounded-xs bg-graphite font-mono font-medium tracking-[0.04em] text-white",
        size === "md" && "h-7 text-[12px]",
        size === "sm" && "h-6 text-[11px]",
        size === "responsive" && "h-6 text-[11px] nav:h-7 nav:text-[12px]",
        className,
      )}
    >
      <span aria-hidden="true" className={cn(
          "flex items-center justify-center bg-graphite-light",
          size === "md" && "w-7",
          size === "sm" && "w-6",
          size === "responsive" && "w-6 nav:w-7",
        )}>
        +
      </span>
      <span
        className={cn(
          "flex items-center",
          size === "md" && "px-[10px]",
          size === "sm" && "px-space-2",
          size === "responsive" && "px-space-2 nav:px-[10px]",
        )}
      >{children}</span>
    </span>
  )
}
