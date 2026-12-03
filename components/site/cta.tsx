import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react"

/** One stroke weight for every icon on the site. */
export const ICON_STROKE = 1.75

export type ArrowKind = "right" | "up-right" | "down" | "left"

const ARROWS: Record<ArrowKind, LucideIcon> = {
  right: ArrowRight,
  "up-right": ArrowUpRight,
  down: ArrowDown,
  left: ArrowLeft,
}

export function Arrow({ kind = "right", size = 14, className = "" }: { kind?: ArrowKind; size?: number; className?: string }) {
  const I = ARROWS[kind]
  return <I aria-hidden="true" size={size} strokeWidth={ICON_STROKE} className={`flex-none ${className}`} />
}

/**
 * Arrow that slides in on hover of the closest `.group` parent.
 * Uses a width transition on a flex child, so it never shifts the label's baseline.
 */
export function HoverArrow({ kind = "right" }: { kind?: ArrowKind }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex w-0 flex-none items-center justify-end overflow-hidden opacity-0 transition-[width,opacity] duration-200 ease-out group-hover:w-[18px] group-hover:opacity-100 group-focus-visible:w-[18px] group-focus-visible:opacity-100"
    >
      <Arrow kind={kind} size={14} />
    </span>
  )
}

export const CTA_BASE =
  "group inline-flex h-11 md:h-9 items-center justify-center px-3 text-[13px] leading-[18px] font-medium whitespace-nowrap transition-[opacity,background-color] duration-200"
export const CTA_SOLID = `${CTA_BASE} bg-[#111] text-white hover:opacity-85`
export const CTA_OUTLINE = `${CTA_BASE} border border-[#111] text-[#111] hover:bg-[#f5f5f5]`

type CtaProps = {
  href: string
  children: ReactNode
  variant?: "solid" | "outline"
  arrow?: ArrowKind
  external?: boolean
  className?: string
}

export function Cta({ href, children, variant = "outline", arrow = "right", external = false, className = "" }: CtaProps) {
  const cls = `${variant === "solid" ? CTA_SOLID : CTA_OUTLINE} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <HoverArrow kind={arrow} />
    </>
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {inner}
      </a>
    )
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}
