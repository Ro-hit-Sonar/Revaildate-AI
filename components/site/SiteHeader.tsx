import { Button } from "@/components/ui"
import { Logo } from "./Logo"

/**
 * Site header slot. Session 1 placeholder: logo + getStarted().
 * Session 2 replaces this with the full navbar (link pill, mobile menu).
 */
export function SiteHeader() {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-space-6 border-b border-graphite px-space-6 py-[18px]">
      <Logo className="justify-self-start text-white" />
      <span aria-hidden="true" />
      {/* Session 4 points this at /signup */}
      <Button href="/#start" label="getStarted" className="justify-self-end" />
    </header>
  )
}
