import type { ReactNode } from "react"
import { DocsStrip } from "@/components/site/DocsStrip"
import { SiteFooter } from "@/components/site/SiteFooter"
import { SiteHeader } from "@/components/site/SiteHeader"

/**
 * The header floats over the top of <main> so the hero's pixel sky runs behind it,
 * while staying a banner landmark outside main.
 */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DocsStrip />
      <div className="relative grow">
        <SiteHeader className="absolute inset-x-0 top-0 z-10" />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  )
}
