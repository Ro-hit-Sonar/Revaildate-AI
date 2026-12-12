import Image from "next/image"
import { Button, CornerMarker, SectionFrame, SectionTag } from "@/components/ui"
import { DOCS_URL, GET_STARTED_HREF } from "@/lib/links"

/** 08 Final CTA (#start). ASCII art well with a floating card; plain stack below 820px. */
export function FinalCta() {
  return (
    <SectionFrame id="start" hatchTop bottomBorder aria-labelledby="start-title">
      <div className="relative flex items-center justify-center overflow-hidden px-5 py-14 nav:min-h-[520px] nav:bg-black nav:px-space-6 nav:py-space-16">
        <Image
          src="/images/ascii-art.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 820px) 1200px, 0px"
          className="hidden object-cover object-[center_60%] nav:block"
        />
        <div className="hidden nav:block">
          <CornerMarker className="left-space-6 top-space-6" />
          <CornerMarker className="right-space-6 top-space-6" />
          <CornerMarker className="bottom-space-6 left-space-6" />
          <CornerMarker className="bottom-space-6 right-space-6" />
        </div>

        <div className="relative flex w-full max-w-[480px] flex-col items-center gap-[18px] text-center nav:gap-5 nav:border nav:border-graphite nav:bg-obsidian nav:px-10 nav:py-space-12">
          <SectionTag size="responsive" className="self-center">
            SYSTEM_READY
          </SectionTag>
          <h2 id="start-title" className="text-[38px] font-normal leading-[1.02] tracking-[-0.04em] nav:text-[44px] nav:leading-[1.04] nav:tracking-[-0.035em]">
            Install the guardrails,
            <br />
            <span className="text-text-dim">then let the model write</span>
          </h2>
          <p className="text-[15px] leading-[1.55] text-text-muted">
            Generate a design-token contract, wire up subagents and gate every commit with local checks. One command, zero
            inference.
          </p>
          <div className="mt-[10px] flex w-full flex-col gap-space-2 nav:mt-space-1 nav:w-auto nav:flex-row nav:flex-wrap nav:justify-center">
            <Button href={GET_STARTED_HREF} label="getStarted" size="lg" className="h-12 nav:h-11" />
            <Button href={DOCS_URL} label="viewDocs" variant="secondary" size="lg" className="h-12 nav:h-11" />
          </div>
        </div>
      </div>
    </SectionFrame>
  )
}
