import { Button, CommandPanel, SectionFrame, SectionTag } from "@/components/ui"

/**
 * Temporary landing placeholder (session 1). Sessions 2–3 replace this with
 * the sections from components/landing/.
 */
export default function HomePage() {
  return (
    <SectionFrame id="start" hatchTop bottomBorder aria-labelledby="home-title">
      <div className="flex flex-col items-center gap-space-6 px-space-6 py-space-24 text-center">
        <SectionTag className="self-center">SITE_REBUILD</SectionTag>
        <h1 id="home-title" className="max-w-[960px] text-[clamp(40px,5.2vw,72px)] font-normal leading-[1.02] tracking-[-0.045em]">
          <span className="text-text-dim">Deterministic guardrails</span>
          <br />
          for AI-generated code
        </h1>
        <p className="max-w-[600px] text-body text-text-muted">
          <span aria-hidden="true" className="text-syntax-comment">{"/* "}</span>
          Design-token contracts, subagent configs and a static-analysis pre-commit gate for Claude Code, Cursor,
          Codex and more. Runs locally, on your own tokens.
          <span aria-hidden="true" className="text-syntax-comment">{" */"}</span>
        </p>
        <div className="flex flex-wrap justify-center gap-space-2">
          <Button href="https://github.com/Ro-hit-Sonar/Revaildate-AI#readme" label="viewDocs" variant="secondary" size="lg" />
        </div>
        <CommandPanel className="mt-space-12 w-full max-w-[580px]" />
      </div>
    </SectionFrame>
  )
}
