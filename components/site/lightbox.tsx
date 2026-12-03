"use client"

import { X } from "lucide-react"
import { Arrow, CTA_OUTLINE, ICON_STROKE } from "./cta"
import { useCallback, useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react"

export type LightboxItem = { type: "image" | "video"; src: string; alt: string; poster?: string }

const clamp = (v: number) => Math.max(1, Math.min(4, Math.round(v * 100) / 100))

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
  title,
}: {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
  title?: string
}) {
  const open = index !== null
  const cur = items[open ? index : 0]
  const [zs, setZs] = useState(1)
  const [t, setT] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; tx: number; ty: number; moved: boolean } | null>(null)
  const many = items.length > 1

  const reset = () => {
    setZs(1)
    setT({ x: 0, y: 0 })
  }
  const setZoom = (v: number) => {
    const n = clamp(v)
    setZs(n)
    if (n === 1) setT({ x: 0, y: 0 })
  }
  const go = useCallback(
    (d: number) => {
      if (index === null) return
      reset()
      onIndex((index + d + items.length) % items.length)
    },
    [index, items.length, onIndex]
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (many && e.key === "ArrowRight") go(1)
      if (many && e.key === "ArrowLeft") go(-1)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, many, go, onClose])

  useEffect(reset, [index])

  const isImage = cur?.type === "image"
  const onWheel = (e: WheelEvent) => {
    if (!isImage) return
    setZoom(zs * (e.deltaY < 0 ? 1.15 : 1 / 1.15))
  }
  const onDown = (e: PointerEvent) => {
    if (!isImage) return
    drag.current = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y, moved: false }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: PointerEvent) => {
    const d = drag.current
    if (!d || zs === 1) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true
    setT({ x: d.tx + dx, y: d.ty + dy })
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (d && !d.moved && isImage) setZoom(zs > 1 ? 1 : 2.5)
  }

  const btn = `${CTA_OUTLINE} min-w-9 cursor-pointer`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Enlarged media"}
      aria-hidden={!open}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex flex-col bg-white/[.97] text-[13px] leading-[18px] text-[#111]"
      style={{
        transition: `opacity .3s ease, visibility 0s linear ${open ? "0s" : ".3s"}`,
        opacity: open ? 1 : 0,
        visibility: open ? "visible" : "hidden",
        pointerEvents: open ? "auto" : "none",
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-[14px] md:px-6 md:py-[18px]">
        <span className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          {title ? (
            <span className="font-medium">{title}</span>
          ) : (
            <span className="tabular-nums text-[#737373]">
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          )}
          {isImage && (
            <span className="hidden items-center gap-1 md:flex">
              <button className={btn} aria-label="Zoom out" onClick={() => setZoom(zs / 1.25)}>−</button>
              <button className={`${btn} tabular-nums`} aria-label="Reset zoom" onClick={reset}>{Math.round(zs * 100)}%</button>
              <button className={btn} aria-label="Zoom in" onClick={() => setZoom(zs * 1.25)}>+</button>
            </span>
          )}
        </span>
        <button onClick={onClose} aria-label="Close" className="-my-3 py-3 pl-4 font-medium">
          <span className="inline-flex items-center gap-1">close<X aria-hidden="true" size={14} strokeWidth={ICON_STROKE} /></span>
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-0 md:px-6">
        <div
          onClick={(e) => e.stopPropagation()}
          onWheel={onWheel}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={() => (drag.current = null)}
          className="flex h-full w-full items-center justify-center overflow-hidden"
          style={{ cursor: isImage ? (zs > 1 ? "grab" : "zoom-in") : "default", touchAction: zs > 1 ? "none" : "auto" }}
        >
          {open && cur && cur.type === "image" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cur.src}
              alt={cur.alt}
              draggable={false}
              className="block max-h-full max-w-full select-none object-contain"
              style={{
                transform: `translate(${t.x}px, ${t.y}px) scale(${zs})`,
                transition: drag.current ? "none" : "transform .25s cubic-bezier(.2,.7,.2,1)",
              }}
            />
          )}
          {open && cur && cur.type === "video" && (
            <video
              key={cur.src}
              src={cur.src}
              poster={cur.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              aria-label={cur.alt}
              className="block max-h-full max-w-full bg-black"
            />
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 pt-[18px] pb-[22px] md:px-6" onClick={(e) => e.stopPropagation()}>
        {many ? (
          <button className={`${CTA_OUTLINE} gap-1`} onClick={() => go(-1)} aria-label="Previous"><Arrow kind="left" />prev</button>
        ) : (
          <span />
        )}
        <span className="flex-1 text-center text-[#737373]">{cur?.alt}</span>
        {many ? (
          <button className={`${CTA_OUTLINE} gap-1`} onClick={() => go(1)} aria-label="Next">next<Arrow /></button>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}
