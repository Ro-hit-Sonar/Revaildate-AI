import Image from "next/image"
import { AppWindow, CommandPanel, SectionFrame } from "@/components/ui"
import { cn } from "@/lib/utils"
import { FigureCaption, Prompt, SectionIntro, TwoToneTitle } from "./parts"

const COMMANDS = [
  { cmd: "add", desc: "Installs the kit, context files, agents and checks." },
  { cmd: "check design", desc: "Off-palette colors, stray fonts, gradients and emoji icons." },
  { cmd: "check secrets", desc: "Exposed keys, secrets in public env vars, committed .env files." },
  { cmd: "check launch", desc: "Meta and OG tags, favicon, image alt text, missing env vars." },
  { cmd: "update", desc: "Syncs kit changes from your workspace into the project." },
  { cmd: "doctor", desc: "Confirms every installed file is present and current." },
]

const HOOK_RESULTS = [
  { check: "design", pass: true, note: "tokens only, kit fonts only" },
  { check: "secrets", pass: false, note: "lib/stripe.ts exposes a live key" },
  { check: "launch", pass: true, note: "title, description, og:image" },
]

function Code({ children }: { children: string }) {
  return <code className="font-mono text-[13px] text-white nav:text-[15px]">{children}</code>
}

/** 04 CLI: one command, every guardrail. */
export function Cli() {
  return (
    <SectionFrame id="cli" bottomBorder aria-labelledby="cli-title">
      <SectionIntro
        tag="THE_CLI"
        className="nav:pb-space-16"
        title={<TwoToneTitle id="cli-title" dim="One command." bright="Every guardrail." />}
        body={
          <>
            Install your kit, agents and checks in one step. Run <Code>update</Code> when the kit changes and{" "}
            <Code>doctor</Code> to confirm every file is current.
          </>
        }
      />

      <div className="flex flex-col gap-space-3 px-5 pb-7 nav:block nav:p-0">
        <div className="nav:relative nav:h-[560px] nav:overflow-hidden nav:border-y nav:border-graphite nav:bg-black">
          <Image
            src="/images/hero-pixel-sky.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 820px) 1200px, 0px"
            className="pixelated hidden object-cover object-[center_70%] nav:block"
          />
          <div className="nav:relative nav:flex nav:h-full nav:flex-col nav:items-center nav:gap-5 nav:px-space-6 nav:py-14">
            <CommandPanel label="Package manager (CLI)" className="hidden w-full max-w-[520px] nav:block" />
            <AppWindow
              title="pre-commit :: revalidate check"
              className="w-full nav:max-w-[640px]"
              bodyClassName="p-space-3 leading-[1.65] nav:px-[18px] nav:py-[14px] nav:leading-[1.85]"
            >
              <ul className="flex flex-col gap-[6px] text-text-muted nav:gap-0 nav:text-text-soft">
                <li>
                  <Prompt>git commit -m &quot;add pricing page&quot;</Prompt>
                </li>
                {HOOK_RESULTS.map((r) => (
                  <li key={r.check}>
                    <span className="inline-block w-[8ch]">{r.check}</span>
                    <span className={r.pass ? "text-signal-pass" : "text-signal-fail"}>{r.pass ? "PASS" : "FAIL"}</span>{" "}
                    <span className="text-text-faint">{r.note}</span>
                  </li>
                ))}
                <li className="text-white">
                  commit blocked. fix prompt saved to <span className="text-accent-slate">.revalai/fix.prompt</span>
                </li>
              </ul>
            </AppWindow>
          </div>
        </div>
        <FigureCaption className="nav:border-b nav:border-t-0">CHECKS RUN BEFORE EVERY COMMIT WITH THE OPTIONAL HOOK</FigureCaption>
      </div>

      <ul className="grid border-t border-graphite nav:grid-cols-3 nav:border-t-0">
        {COMMANDS.map((c, i) => (
          <li
            key={c.cmd}
            className={cn(
              "flex flex-col gap-[6px] px-5 py-space-4 nav:gap-[10px] nav:p-space-8",
              i < COMMANDS.length - 1 && "border-b border-grid-line",
              "nav:border-graphite",
              i < 3 ? "nav:border-b" : "nav:border-b-0",
              i % 3 !== 2 && "nav:border-r",
            )}
          >
            <code className="font-mono text-[13px] nav:text-[14px]">
              <span className="text-text-faint">revalidate</span> {c.cmd}
            </code>
            <span className="text-body-sm text-text-muted">{c.desc}</span>
          </li>
        ))}
      </ul>
    </SectionFrame>
  )
}
