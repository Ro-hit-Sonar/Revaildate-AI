import { cn } from "@/lib/utils"
import { CornerMarker } from "./CornerMarker"

type SectionFrameProps = {
  id?: string
  children: React.ReactNode
  /** 48px diagonal hatch band at the top, with corner markers under it */
  hatchTop?: boolean
  hatchBottom?: boolean
  /** hairline under the column */
  bottomBorder?: boolean
  as?: "section" | "div" | "footer"
  className?: string
  innerClassName?: string
  "aria-labelledby"?: string
}

function HatchBand({ position }: { position: "top" | "bottom" }) {
  return (
    <>
      <div aria-hidden="true" className={cn("hatch h-hatch-band border-graphite", position === "top" ? "border-b" : "border-t")} />
      {/* markers sit on the band's inner edge, centred on the side borders */}
      <CornerMarker className={cn("-left-[3px]", position === "top" ? "top-[45px]" : "bottom-[45px]")} />
      <CornerMarker className={cn("-right-[3px]", position === "top" ? "top-[45px]" : "bottom-[45px]")} />
    </>
  )
}

/**
 * The framed 1200px content column every landing section sits in:
 * 24px page gutter, hairline side borders, optional hatch bands and corner markers.
 */
export function SectionFrame({
  id,
  children,
  hatchTop = false,
  hatchBottom = false,
  bottomBorder = false,
  as: Tag = "section",
  className,
  innerClassName,
  ...aria
}: SectionFrameProps) {
  return (
    <Tag id={id} className={cn("bg-obsidian px-space-6", className)} {...aria}>
      <div
        className={cn(
          "relative mx-auto max-w-container border-x border-graphite",
          bottomBorder && "border-b",
          innerClassName,
        )}
      >
        {hatchTop && <HatchBand position="top" />}
        {children}
        {hatchBottom && <HatchBand position="bottom" />}
      </div>
    </Tag>
  )
}
