import { cn } from "@/lib/utils"

/** Renders a label as a function call: `getStarted()`. The `()` is decorative. */
export function FnLabel({ children, parenClassName }: { children: React.ReactNode; parenClassName?: string }) {
  return (
    <>
      {children}
      <span aria-hidden="true" className={cn("text-text-faint", parenClassName)}>
        ()
      </span>
    </>
  )
}
