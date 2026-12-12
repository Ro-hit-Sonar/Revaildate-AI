import Image from "next/image"
import { Button, CommandPanel } from "@/components/ui"
import { DOCS_URL, GET_STARTED_HREF } from "@/lib/links"
import { CodeComment } from "./parts"

const TAGS = ["LOCAL_FIRST", "ZERO_INFERENCE_CHECKS", "BRING_YOUR_OWN_TOKENS"]

/** 01 Hero · technical. Light pixel sky; the SiteHeader floats over its top edge. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex flex-col overflow-hidden border-b border-graphite nav:min-h-[860px]">
      <Image
        src="/images/hero-pixel-sky.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="pixelated object-cover object-bottom"
      />

      {/* 68px (mobile) / 72px (desktop) header sits above this padding */}
      <div className="relative flex grow flex-col items-center px-5 pt-[112px] text-center nav:px-space-6 nav:pt-[176px]">
        <p className="flex max-w-[320px] flex-wrap justify-center gap-x-space-2 gap-y-space-1 font-mono text-[11px] leading-[1.6] tracking-[0.06em] text-ink nav:max-w-none nav:text-[12px]">
          {TAGS.map((tag, i) => (
            <span key={tag} className="contents">
              {i > 0 && (
                <span aria-hidden="true" className="text-ink-muted">
                  ::
                </span>
              )}
              <span>{tag}</span>
            </span>
          ))}
        </p>

        <h1
          id="hero-title"
          className="mt-[22px] max-w-[960px] text-[38px] font-normal leading-[1.04] tracking-[-0.045em] text-obsidian nav:mt-space-6 nav:text-[clamp(40px,5.2vw,72px)] nav:leading-[1.02]"
        >
          Deterministic guardrails <br className="hidden nav:block" />
          for AI-generated code
        </h1>

        <p className="mt-5 max-w-[600px] text-[16px] leading-[1.55] text-ink nav:mt-space-6 nav:text-[17px]">
          <CodeComment markClassName="text-ink-muted">
            Design-token contracts, subagent configs and a static-analysis pre-commit gate for Claude Code, Cursor, Codex
            and more. Runs locally, on your own tokens.
          </CodeComment>
        </p>

        <div className="mt-7 grid w-full grid-cols-2 gap-space-2 nav:mt-9 nav:flex nav:w-auto nav:flex-wrap nav:justify-center">
          <Button href={GET_STARTED_HREF} label="startKit" variant="dark" size="lg" className="h-12 nav:h-11" />
          <Button href={DOCS_URL} label="viewDocs" variant="secondary" size="lg" className="h-12 nav:h-11" />
        </div>

        <div className="mb-7 mt-11 w-full max-w-[580px] nav:mb-14 nav:mt-auto nav:pt-[72px]">
          <CommandPanel label="Package manager (hero)" />
        </div>
      </div>
    </section>
  )
}
