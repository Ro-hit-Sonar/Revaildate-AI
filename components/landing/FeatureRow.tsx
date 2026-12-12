import Image from "next/image"
import type { ReactNode } from "react"
import { AppWindow, Button } from "@/components/ui"
import { CodeComment, FigureCaption } from "./parts"

type FeatureRowProps = {
  id: string
  node: string
  title: [string, string]
  body: string
  action: { label: string; href: string }
  image: string
  imagePosition: string
  windowTitle: string
  windowFooter?: ReactNode
  bodyClassName?: string
  caption: string
  /** the mobile artboard drops the row button when the window has its own CTA */
  hideMobileAction?: boolean
  children: ReactNode
}

/**
 * One 03 Features row: copy on the left, pixel-art well with an AppWindow on the right.
 * Below 820px the art is dropped and the window sits inline (Mobile 01).
 */
export function FeatureRow({
  id,
  node,
  title,
  body,
  action,
  image,
  imagePosition,
  windowTitle,
  windowFooter,
  bodyClassName,
  caption,
  hideMobileAction = false,
  children,
}: FeatureRowProps) {
  const titleId = `${id}-title`
  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className="grid gap-[14px] border-t border-graphite px-5 py-space-8 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] nav:gap-0 nav:p-0"
    >
      <div className="flex flex-col gap-[14px] nav:justify-center nav:gap-space-4 nav:border-r nav:border-graphite nav:px-space-12 nav:py-14">
        <span className="font-mono text-[11px] tracking-[0.04em] text-text-faint nav:text-[12px] nav:tracking-normal">{node}</span>
        <h3 id={titleId} className="text-[24px] font-normal leading-[1.12] tracking-[-0.025em] nav:text-[28px] nav:leading-[1.15] nav:tracking-[-0.02em]">
          {title[0]}
          <br />
          <span className="text-text-dim nav:text-inherit">{title[1]}</span>
        </h3>
        <p className="max-w-[400px] text-body-sm leading-[1.55] text-text-muted">
          <CodeComment markClassName="hidden nav:inline">{body}</CodeComment>
        </p>
        <Button href={action.href} label={action.label} variant="secondary" className="mt-space-2 hidden self-start nav:inline-flex" />
      </div>

      <div className="flex flex-col gap-[14px] nav:gap-0">
        <div className="mt-[6px] nav:relative nav:mt-0 nav:h-[440px] nav:overflow-hidden nav:bg-black">
          <Image
            src={image}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 820px) 640px, 0px"
            className="pixelated hidden object-cover nav:block"
            style={{ objectPosition: imagePosition }}
          />
          <AppWindow
            title={windowTitle}
            footer={windowFooter}
            className="nav:absolute nav:inset-x-10 nav:inset-y-space-12"
            bodyClassName={bodyClassName}
          >
            {children}
          </AppWindow>
        </div>
        <FigureCaption>{caption}</FigureCaption>
        {!hideMobileAction && (
          <Button href={action.href} label={action.label} variant="secondary" size="lg" className="self-start nav:hidden" />
        )}
      </div>
    </article>
  )
}
