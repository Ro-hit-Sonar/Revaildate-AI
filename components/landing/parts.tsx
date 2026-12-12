import type { ReactNode } from "react"
import { SectionTag } from "@/components/ui"
import { cn } from "@/lib/utils"

/** `/* … *\/` wrapper. The comment marks are decorative (syntax-comment fails 4.5:1). */
export function CodeComment({ children, markClassName }: { children: ReactNode; markClassName?: string }) {
  return (
    <>
      <span aria-hidden="true" className={cn("text-syntax-comment", markClassName)}>
        {"/* "}
      </span>
      {children}
      <span aria-hidden="true" className={cn("text-syntax-comment", markClassName)}>
        {" */"}
      </span>
    </>
  )
}

/** Two-tone section headline: dim first line, white second, inside /* *\/. */
export function TwoToneTitle({ dim, bright, id, className }: { dim: string; bright: string; id?: string; className?: string }) {
  return (
    <h2
      id={id}
      className={cn("text-[34px] font-normal leading-[1.04] tracking-[-0.035em] nav:text-display-lg", className)}
    >
      <CodeComment>
        <span className="text-text-dim">{dim}</span>
        <br />
        {bright}
      </CodeComment>
    </h2>
  )
}

/**
 * Split section header used by Features, CLI and Works with:
 * tag + headline on the left, intro paragraph on the right (stacked below 820px).
 */
export function SectionIntro({
  tag,
  title,
  body,
  cols = "nav:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]",
  className,
}: {
  tag: string
  title: ReactNode
  body: ReactNode
  cols?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-space-4 px-5 pb-7 pt-14 nav:grid nav:items-end nav:gap-space-8 nav:px-space-12 nav:pt-[112px]",
        cols,
        className,
      )}
    >
      <div className="flex flex-col gap-space-4 nav:gap-5">
        <SectionTag size="responsive">{tag}</SectionTag>
        {title}
      </div>
      <p className="text-[15px] leading-[1.55] text-text-muted nav:text-body">{body}</p>
    </div>
  )
}

/** Centered mono caption under an illustration: `AGENTS, COMMANDS AND HOOKS …` */
export function FigureCaption({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] tracking-[0.04em] text-text-faint nav:border-t nav:border-graphite nav:px-space-4 nav:py-[14px] nav:text-center",
        className,
      )}
    >
      {children}
    </p>
  )
}

/** Mono "$ command" prompt line. */
export function Prompt({ children }: { children: ReactNode }) {
  return (
    <span className="text-white">
      <span aria-hidden="true" className="text-text-faint">
        ${" "}
      </span>
      {children}
    </span>
  )
}
