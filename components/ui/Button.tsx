import Link from "next/link"
import type { ComponentPropsWithoutRef } from "react"
import { cn } from "@/lib/utils"
import { FnLabel } from "./FnLabel"
import { Spinner } from "./Spinner"

export type ButtonVariant = "primary" | "secondary" | "dark" | "ghost"
export type ButtonSize = "sm" | "lg"

const base =
  "inline-flex shrink-0 items-center justify-center gap-space-2 whitespace-nowrap rounded-sm font-mono font-medium transition-colors disabled:cursor-not-allowed aria-disabled:cursor-not-allowed"

const variants: Record<ButtonVariant, string> = {
  // white fill; State 06 hover = text-soft
  primary: "bg-white text-black hover:bg-text-soft",
  // graphite fill; tokens.json: graphite-light on hover
  secondary: "bg-graphite text-white hover:bg-graphite-light",
  // obsidian fill, used on the light hero sky
  dark: "bg-obsidian text-white hover:bg-graphite",
  // no fill, e.g. copyCommand() inside the command panel
  ghost: "bg-transparent text-white hover:bg-graphite",
}

const disabledStyle = "bg-grid-line text-syntax-comment hover:bg-grid-line"

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-[14px] text-[12px]",
  lg: "h-11 px-[18px] text-mono-button",
}

type CommonProps = {
  /** camelCase verb, rendered as `label()` */
  label: string
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  /** replaces the label while loading, e.g. "reviewing" */
  loadingLabel?: string
  className?: string
}

type AsButton = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "children"> & { href?: undefined }
type AsLink = CommonProps & Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & { href: string; disabled?: undefined }

export type ButtonProps = AsButton | AsLink

export function buttonClasses({
  variant = "primary",
  size = "sm",
  disabled,
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; disabled?: boolean; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], disabled && disabledStyle, className)
}

/** Design-system button. Label is always a function call: `getStarted()`. */
export function Button(props: ButtonProps) {
  const { label, variant = "primary", size = "sm", loading = false, loadingLabel, className } = props

  const isDisabled = props.href === undefined && Boolean(props.disabled)

  const content = loading ? (
    <>
      <Spinner />
      {loadingLabel ?? label}
    </>
  ) : (
    <FnLabel parenClassName={isDisabled ? "text-graphite-light" : undefined}>{label}</FnLabel>
  )

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label: _l, variant: _v, size: _s, loading: _lo, loadingLabel: _ll, className: _c, ...rest } = props
    return (
      <Link {...rest} aria-busy={loading || undefined} className={buttonClasses({ variant, size, className })}>
        {content}
      </Link>
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { label: _l, variant: _v, size: _s, loading: _lo, loadingLabel: _ll, className: _c, disabled, type, ...rest } = props
  return (
    <button
      {...rest}
      type={type ?? "button"}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, disabled, className })}
    >
      {content}
    </button>
  )
}
