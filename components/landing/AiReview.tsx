import Image from "next/image"
import { AppWindow, Badge, Button, SectionFrame, SectionTag, type BadgeTone } from "@/components/ui"
import { GET_STARTED_HREF } from "@/lib/links"
import { cn } from "@/lib/utils"
import { FixPrompt } from "./FixPrompt"
import { TwoToneTitle } from "./parts"

const FOCUS = [
  { label: "Functional accuracy" },
  { label: "Security", selected: true },
  { label: "Best practices", selected: true },
  { label: "Performance" },
  { label: "Readability", selected: true },
  { label: "Scalability" },
  { label: "UI/UX" },
]

const FINDINGS: { level: string; tone: BadgeTone; title: string; detail: string }[] = [
  {
    level: "HIGH",
    tone: "fail",
    title: "Session token stored in localStorage",
    detail: "Any injected script can read it. Move it to an httpOnly cookie.",
  },
  {
    level: "MED",
    tone: "accent",
    title: "Password rules checked on the client only",
    detail: "Repeat the validation in the API route before saving.",
  },
  { level: "LOW", tone: "neutral", title: "handleSubmit mixes fetching and UI state", detail: "Pull the request into a useLogin hook." },
]

const FIX =
  "Move the session token from localStorage to an httpOnly cookie set by /api/login, then add server-side password validation."

/** 06 AI review: paste code, get a senior review. The window shows a sample result. */
export function AiReview() {
  return (
    <SectionFrame id="review" hatchTop bottomBorder aria-labelledby="review-title">
      <div className="grid nav:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col gap-space-4 px-5 pb-7 pt-14 nav:justify-center nav:gap-5 nav:border-r nav:border-graphite nav:px-space-12 nav:py-20">
          <SectionTag size="responsive">AI_REVIEW</SectionTag>
          <TwoToneTitle id="review-title" dim="Paste code." bright="Get a senior review." className="nav:text-[48px] nav:leading-[1.04]" />
          <p className="max-w-[440px] text-[15px] leading-[1.55] text-text-muted">
            Share what you wanted to build, the prompt you used and the code you got. The review checks it against your kit
            and the focus areas you pick.
          </p>
          <ul aria-label="Focus areas (example selection)" className="flex flex-wrap gap-[6px] font-mono text-[12px] text-text-soft">
            {FOCUS.map((f) => (
              <li
                key={f.label}
                className={cn(
                  "rounded-sm px-[10px] py-[7px] nav:rounded-xs nav:py-[6px]",
                  f.selected ? "border border-graphite bg-graphite" : "border border-graphite",
                )}
              >
                {f.label}
                {f.selected && <span className="sr-only"> (selected)</span>}
              </li>
            ))}
          </ul>
          <div className="mt-space-1 flex flex-col gap-[10px] nav:mt-space-2 nav:flex-row nav:flex-wrap nav:items-center nav:gap-space-4">
            <Button href={GET_STARTED_HREF} label="reviewCode" size="lg" className="h-12 w-full nav:h-11 nav:w-auto" />
            <span className="text-center font-mono text-[11px] text-text-faint nav:text-[12px]">
              free daily reviews, or bring your own key
            </span>
          </div>
        </div>

        <div className="relative px-5 pb-space-8 nav:overflow-hidden nav:bg-black nav:px-10 nav:py-14">
          <div aria-hidden="true" className="absolute -left-[140%] -top-[60%] hidden h-[180%] w-[260%] nav:block">
            <Image src="/images/hero-pixel-sky.webp" alt="" fill sizes="(min-width: 820px) 1600px, 0px" className="pixelated object-cover" />
          </div>
          <AppWindow title="review :: user authentication" className="relative" bodyClassName="p-0">
            <ul className="font-sans nav:px-[18px] nav:pb-space-1 nav:pt-space-2">
              {FINDINGS.map((f, i) => (
                <li
                  key={f.level}
                  className={cn(
                    "grid grid-cols-[56px_minmax(0,1fr)] gap-[14px] px-space-3 py-[14px] nav:px-0",
                    i < FINDINGS.length - 1 ? "border-b border-grid-line" : "border-b border-graphite nav:border-b-0",
                  )}
                >
                  <Badge tone={f.tone}>{f.level}</Badge>
                  <div>
                    <p className="text-[14px] text-white">{f.title}</p>
                    <p className="mt-space-1 text-[13px] leading-[1.5] text-text-muted">{f.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <FixPrompt copyText={FIX} className="nav:mt-0">
              Move the session token from localStorage to an httpOnly cookie set by{" "}
              <span className="text-accent-slate">/api/login</span>, then add server-side password validation.
            </FixPrompt>
          </AppWindow>
        </div>
      </div>
    </SectionFrame>
  )
}
