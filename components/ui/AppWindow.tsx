import { cn } from "@/lib/utils"

type AppWindowProps = {
  /** mono caption in the title bar, e.g. "starter_kit :: new" */
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
  bodyClassName?: string
}

/**
 * Mock app window chrome used inside the Features rows (built as real HTML, not screenshots).
 * Below 820px the traffic-light dots are dropped, as in the mobile artboards.
 */
export function AppWindow({ title, children, footer, className, bodyClassName }: AppWindowProps) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-md border border-graphite bg-black", className)}>
      <div className="flex items-center gap-[6px] border-b border-graphite px-space-3 py-[10px] nav:px-[14px]">
        <span aria-hidden="true" className="hidden size-2 rounded-full bg-graphite-light nav:block" />
        <span aria-hidden="true" className="hidden size-2 rounded-full bg-graphite-light nav:block" />
        <span aria-hidden="true" className="hidden size-2 rounded-full bg-graphite-light nav:block" />
        <span className="font-mono text-[11px] text-text-faint nav:ml-space-2">{title}</span>
      </div>
      <div className={cn("grow px-5 py-[18px] font-mono text-[12px]", bodyClassName)}>{children}</div>
      {footer && <div className="flex justify-end px-space-4 pb-[14px]">{footer}</div>}
    </div>
  )
}
