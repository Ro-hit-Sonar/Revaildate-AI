import type { Metadata } from "next"
import type { ReactNode } from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { GeistPixelSquare } from "geist/font/pixel/square"
import { UpgradeNotice } from "@/components/site/UpgradeNotice"
import { getSiteLiveAt, UPGRADE_NOTICE } from "@/lib/flags"
import { cn } from "@/lib/utils"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "RevalAI · Deterministic guardrails for AI-generated code",
    template: "%s · RevalAI",
  },
  description:
    "Design-token contracts, subagent configs and a static-analysis pre-commit gate for Claude Code, Cursor, Codex and more. Runs locally, on your own tokens.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn(GeistSans.variable, GeistMono.variable, GeistPixelSquare.variable)}>
      <body className="min-h-screen bg-obsidian font-sans text-white">
        <a
          href="#main"
          className="sr-only rounded-sm bg-white px-space-3 py-space-2 font-mono text-mono-button text-black focus:not-sr-only focus:fixed focus:left-space-4 focus:top-space-4 focus:z-50"
        >
          skipToContent<span className="text-text-faint">()</span>
        </a>
        {children}
        {UPGRADE_NOTICE && <UpgradeNotice liveAt={getSiteLiveAt()?.toISOString() ?? null} />}
      </body>
    </html>
  )
}
