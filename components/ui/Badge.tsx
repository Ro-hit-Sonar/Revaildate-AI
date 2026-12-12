import { cn } from "@/lib/utils"

export type BadgeTone = "pass" | "fail" | "neutral" | "accent"

const tones: Record<BadgeTone, string> = {
  pass: "border-signal-pass text-signal-pass",
  fail: "border-signal-fail text-signal-fail",
  neutral: "border-graphite text-text-muted",
  accent: "border-accent-slate text-accent-slate",
}

/**
 * Small status badge (06 AI review). Colour is never the only signal:
 * always pass a word as children (PASS, FAIL, HIGH, …).
 */
export function Badge({ tone = "neutral", children, className }: { tone?: BadgeTone; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center self-start rounded-xs border px-[6px] py-[2px] font-mono text-[11px] leading-[1.2]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
