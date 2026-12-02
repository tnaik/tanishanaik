"use client"

import Link from "next/link"
import { useState } from "react"
import { Lightbox } from "./lightbox"
import { Arrow } from "./cta"
import { FEATURED, OVERLAYS, type OverlayKey } from "@/lib/site"

const EASE = "cubic-bezier(.2,.7,.2,1)"

export function HomeFeatured() {
  const [hover, setHover] = useState<number | null>(null)
  const [overlay, setOverlay] = useState<OverlayKey | null>(null)
  const ov = overlay ? OVERLAYS[overlay] : null

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]" onMouseLeave={() => setHover(null)}>
        {FEATURED.map((f, i) => {
          const on = hover === i
          const dim = hover !== null && !on
          const media = f.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={f.image}
              alt={f.alt}
              className="block h-full w-full object-cover"
              style={{ transition: `transform .6s ${EASE}`, transform: `scale(${on ? 1.04 : 1})` }}
            />
          ) : (
            <video
              src={f.video}
              poster={f.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-label={f.alt}
              className="block h-full w-full object-cover"
              style={{ transition: `transform .6s ${EASE}`, transform: `scale(${on ? 1.04 : 1})` }}
            />
          )
          const inner = (
            <>
              <span className="block aspect-square overflow-hidden bg-[#f0f0f0]">{media}</span>
              <span className="flex flex-col gap-[2px] px-3 pt-[10px] pb-[14px] md:flex-row md:justify-between md:gap-3 md:px-4 md:py-3">
                <span className="font-medium">{f.title}</span>
                <span className={on ? "text-[#111]" : "text-[#737373]"}>
                  <span className="md:hidden">{f.caption}</span>
                  <span className="hidden items-center gap-1 md:inline-flex">{on ? <>view<Arrow /></> : f.caption}</span>
                </span>
              </span>
            </>
          )
          const cls = `flex min-w-0 flex-col border-b border-[#e5e5e5] ${i % 2 === 0 ? "border-r" : ""} md:border-r text-left`
          const style = { transition: "opacity .3s", opacity: dim ? 0.4 : 1 }
          return f.overlay ? (
            <button
              key={f.title}
              type="button"
              onClick={() => setOverlay(f.overlay!)}
              onMouseEnter={() => setHover(i)}
              className={cls}
              style={style}
              aria-label={`Open ${f.title} video`}
            >
              {inner}
            </button>
          ) : (
            <Link key={f.title} href={f.href!} onMouseEnter={() => setHover(i)} className={cls} style={style}>
              {inner}
            </Link>
          )
        })}
      </div>
      <Lightbox
        items={ov ? [{ type: "video", src: ov.src, poster: ov.poster, alt: ov.alt }] : []}
        index={ov ? 0 : null}
        onClose={() => setOverlay(null)}
        onIndex={() => {}}
        title={ov ? `${ov.title} · ${ov.caption}` : undefined}
      />
    </>
  )
}
