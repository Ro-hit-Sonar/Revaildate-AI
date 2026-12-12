"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { Button, buttonClasses, FnLabel } from "@/components/ui"
import { GET_STARTED_HREF, MAIN_NAV, SIGN_IN_HREF } from "@/lib/links"
import { cn } from "@/lib/utils"
import { Logo } from "./Logo"

/**
 * Navbar from 01 Hero / Mobile 01. Sits over the light pixel sky (ink colours).
 * ≥820px: logo · link pill · getStarted(). <820px: logo · menu button → dropdown panel.
 */
export function SiteHeader({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    function onPointer(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      ref={rootRef}
      className={cn(
        "flex h-[68px] items-center justify-between py-space-3 pl-space-4 pr-space-3 nav:grid nav:h-auto nav:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] nav:gap-space-6 nav:px-space-6 nav:py-[18px]",
        className,
      )}
    >
      <Logo className="justify-self-start text-obsidian" />

      {/* desktop link pill */}
      <nav
        aria-label="Main"
        className="hidden items-center gap-[2px] rounded-md border border-sky-pill-border bg-sky-pill p-space-1 font-mono text-[12px] backdrop-blur-[10px] nav:flex"
      >
        {MAIN_NAV.map((link) => (
          <Link key={link.label} href={link.href} className="rounded-sm px-space-3 py-[6px] text-ink transition-colors hover:text-obsidian hover:underline">
            {link.label}
            {link.expandable && (
              <span aria-hidden="true" className="text-ink-muted">
                {" "}
                [+]
              </span>
            )}
          </Link>
        ))}
      </nav>

      <Button href={GET_STARTED_HREF} label="getStarted" variant="dark" className="hidden justify-self-end nav:inline-flex" />

      {/* mobile menu */}
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 items-center justify-center rounded-md border border-sky-pill-border bg-sky-pill text-obsidian backdrop-blur-[10px] nav:hidden"
      >
        {open ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 4.5h12M2 8h12M2 11.5h12" />
          </svg>
        )}
      </button>

      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-space-3 top-[68px] z-20 rounded-md border border-graphite bg-obsidian font-mono text-[14px] nav:hidden"
      >
        {MAIN_NAV.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={close}
            className="flex h-[52px] items-center justify-between border-b border-grid-line px-space-4 text-text-soft transition-colors hover:text-accent-slate"
          >
            {link.label}
            {link.expandable && (
              <span aria-hidden="true" className="text-text-dim">
                [+]
              </span>
            )}
          </Link>
        ))}
        <div className="grid grid-cols-2 gap-space-2 p-space-3">
          <Link href={SIGN_IN_HREF} onClick={close} className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full" })}>
            <FnLabel>signIn</FnLabel>
          </Link>
          <Link href={GET_STARTED_HREF} onClick={close} className={buttonClasses({ variant: "primary", size: "lg", className: "w-full" })}>
            <FnLabel>getStarted</FnLabel>
          </Link>
        </div>
      </nav>
    </header>
  )
}
