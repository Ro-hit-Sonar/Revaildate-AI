import { cn } from "@/lib/utils"

type MetricCellProps = {
  /** Numbers only, never words (pixel font rule). */
  value: string
  label: string
  /** "inline": hero SYSTEM_SPEC strip. "block": 64px pixel-metric. */
  variant?: "inline" | "block"
  /** Ground rule 5: numbers not true by design must be labelled as a sample. */
  sample?: boolean
  className?: string
  valueClassName?: string
}

export function MetricCell({ value, label, variant = "block", sample = false, className, valueClassName }: MetricCellProps) {
  const sampleTag = sample ? <span className="text-text-faint"> · sample</span> : null

  if (variant === "inline") {
    return (
      <span className={cn("flex items-baseline gap-[10px] px-5 py-[6px] font-mono text-[12px] text-text-muted", className)}>
        <span className={cn("font-pixel text-[20px] leading-none text-white", valueClassName)}>{value}</span>
        <span>
          {label}
          {sampleTag}
        </span>
      </span>
    )
  }

  return (
    <div className={cn("flex flex-col", className)}>
      <span className={cn("my-space-4 font-pixel text-pixel-metric text-white", valueClassName)}>{value}</span>
      <span className="font-mono text-mono-caption text-text-faint">
        {label}
        {sampleTag}
      </span>
    </div>
  )
}
