/**
 * Site footer slot. Session 1 placeholder: one meta row.
 * Session 3 replaces this with the link columns and pixel wordmark painting.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-graphite bg-black px-space-6 py-space-6">
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-space-3 font-mono text-mono-caption text-text-faint">
        <span>© {new Date().getFullYear()} RevalAI</span>
        <span>sys.status :: rebuilding</span>
      </div>
    </footer>
  )
}
