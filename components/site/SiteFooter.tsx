import Image from "next/image"
import Link from "next/link"
import { FOOTER_COLUMNS, GITHUB_URL, LEGAL_LINKS } from "@/lib/links"
import { Logo } from "./Logo"

/** 09 Footer / Mobile footer: brand block, link columns, legal row, pixel wordmark painting. */
export function SiteFooter() {
  return (
    <footer className="mt-space-12 overflow-hidden border-t border-graphite bg-black px-5 nav:mt-0 nav:border-t-0 nav:px-space-6">
      <div className="mx-auto max-w-container pt-10 nav:px-space-12 nav:pt-[88px]">
        <div className="grid grid-cols-1 gap-9 nav:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] nav:gap-space-12">
          <div className="flex flex-col gap-[14px] nav:gap-5">
            <Logo size="lg" className="self-start text-white" />
            <p className="text-[15px] leading-[1.45] text-text-muted nav:font-mono nav:text-[12px] nav:leading-[1.6] nav:text-text-faint">
              Plan, build and validate
              <br />
              with your own AI tools.
            </p>
            <div className="-ml-[13px] flex gap-space-1 nav:mt-space-3">
              <a
                href={GITHUB_URL}
                aria-label="RevalAI on GitHub"
                className="flex size-11 items-center justify-center text-text-muted transition-colors hover:text-accent-slate"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-space-4 gap-y-7 nav:grid-cols-4 nav:gap-space-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-space-1 nav:gap-[14px]">
                <h2 className="mb-[6px] font-mono text-[11px] font-normal tracking-[0.04em] text-text-faint nav:mb-0">
                  <span aria-hidden="true">{"// "}</span>
                  {col.title}
                </h2>
                <ul className="flex flex-col gap-space-1 nav:gap-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-[6px] text-[14px] text-text-muted transition-colors hover:text-accent-slate nav:py-0 nav:font-mono nav:text-[13px] nav:text-text-soft"
                      >
                        <span aria-hidden="true" className="hidden text-syntax-comment nav:inline">
                          └─{" "}
                        </span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-[10px] border-t border-graphite pb-space-8 pt-5 font-mono text-[11px] text-text-faint nav:mt-[72px] nav:flex-row nav:flex-wrap nav:justify-between nav:gap-space-4 nav:py-5">
          <span>© {new Date().getFullYear()} RevalAI. All rights reserved.</span>
          <ul className="flex gap-space-4 nav:gap-space-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-text-faint transition-colors hover:text-accent-slate nav:text-text-muted">
                  <span aria-hidden="true" className="text-syntax-comment">
                    {"// "}
                  </span>
                  <span className="nav:underline">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* pixel wordmark painting, full-bleed (desktop only, as in the artboards) */}
      <div className="-mx-space-6 mt-10 hidden nav:block">
        <Image
          src="/images/footer-wordmark.webp"
          alt=""
          aria-hidden="true"
          width={2880}
          height={1360}
          sizes="100vw"
          className="pixelated block h-auto w-full"
        />
      </div>
    </footer>
  )
}
