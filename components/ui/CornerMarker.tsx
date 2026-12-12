import { cn } from "@/lib/utils"

/** 5px graphite square placed on frame / grid intersections. Position with className. */
export function CornerMarker({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("absolute size-corner-marker bg-graphite-light", className)} />
}
