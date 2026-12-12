import { DOCS_URL } from "@/lib/links"

/** 36px black bar above the hero: docs.read_cli_reference() ↗ */
export function DocsStrip() {
  return (
    <div className="flex h-9 items-center justify-center border-b border-graphite bg-black font-mono text-[12px] tracking-[0.02em]">
      <a href={DOCS_URL} className="flex items-center gap-[6px] text-text-muted transition-colors hover:text-accent-slate">
        <span className="text-text-faint">docs.</span>read_cli_reference
        <span aria-hidden="true" className="text-text-faint">
          ()
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
        </svg>
      </a>
    </div>
  )
}
