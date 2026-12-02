"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Lightbox, type LightboxItem } from "@/components/site/lightbox"
import { Arrow } from "@/components/site/cta"
import type { Block, CaseStudyData, Icon, Media } from "./types"

const TEAL = "#4ecdc4"
const PINK = "#f256dc"

/* ---------- small pieces ---------- */

function Svg({ icon, size }: { icon: Icon; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="none"
      stroke="#111111"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icon.paths }}
    />
  )
}

function Tile({ color, icon, size, iconSize }: { color: string; icon: Icon; size: number; iconSize: number }) {
  return (
    <span className="flex flex-none items-center justify-center" style={{ width: size, height: size, background: color }}>
      <Svg icon={icon} size={iconSize} />
    </span>
  )
}

const aspect = (a?: string) => (a ? a.replace(/\s/g, "") : undefined)

function MediaView({ m, onOpen, bleed = false }: { m: Media; onOpen?: () => void; bleed?: boolean }) {
  const style = {
    aspectRatio: aspect(m.aspect),
    objectFit: (m.fit as "cover" | "contain") || "cover",
    objectPosition: m.pos,
    maxHeight: m.maxH,
    background: m.bg || "#f0f0f0",
  }
  const el =
    m.type === "video" ? (
      <video src={m.src} poster={m.poster} autoPlay muted loop playsInline aria-label={m.alt} className="block w-full" style={style} />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={m.src} alt={m.alt} loading="lazy" className="block w-full" style={style} />
    )
  return (
    <figure className="m-0">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${m.type === "video" ? "Open video" : "Enlarge image"}: ${m.alt}`}
          className="block w-full cursor-zoom-in border-0 bg-transparent p-0"
        >
          {el}
        </button>
      ) : (
        el
      )}
      {m.caption && <figcaption className={`pt-[10px] text-[#737373] ${bleed ? "px-5 md:px-0" : ""}`}>{m.caption}</figcaption>}
    </figure>
  )
}

const P = ({ children }: { children: ReactNode }) => (
  <p className="m-0 text-[15px] leading-6 text-[#333] md:text-[17px] md:leading-7">{children}</p>
)

const rowGrid = "lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[320px_minmax(0,720px)] xl:gap-12"
const indent = "lg:pl-[276px] xl:pl-[392px]"

/* ---------- infilla stats with count-up ---------- */

function InfillaStats() {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    let started = false
    const start = () => {
      if (started) return
      started = true
      const t0 = performance.now()
      const step = (t: number) => {
        const x = Math.min(1, (t - t0) / 1400)
        setP(1 - Math.pow(1 - x, 3))
        if (x < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      start()
      return
    }
    const io = new IntersectionObserver((en) => {
      if (en.some((e) => e.isIntersecting)) {
        start()
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])
  const stats = [
    { value: (38.5 * p).toFixed(1) + "%", label: "of searches failing", bars: [[12, TEAL], [26.5, PINK]] as const, dot: null },
    { value: Math.round(12 * p) + "%", label: "returned zero results", bars: [[12, TEAL]] as const, dot: TEAL },
    { value: (26.5 * p).toFixed(1) + "%", label: "returned 51+ results", bars: [[26.5, PINK]] as const, dot: PINK },
  ]
  return (
    <div ref={ref} className={`flex flex-col px-5 py-6 md:grid md:grid-cols-3 md:gap-6 md:px-6 md:py-10 ${indent}`}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-2 border-t border-[#111] py-[14px] md:gap-[10px] md:border-0 md:py-0">
          <span aria-hidden="true" className="flex h-[6px] bg-[#f0f0f0]">
            <span className="flex flex-1" style={{ transformOrigin: "left center", transform: `scaleX(${p})` }}>
              {s.bars.map(([w, c]) => (
                <span key={c} style={{ flex: `0 0 ${w}%`, background: c }} />
              ))}
            </span>
          </span>
          <span className="mt-2 text-[56px] leading-[56px] font-light tracking-[-.05em] tabular-nums xl:text-[72px] xl:leading-[72px]">{s.value}</span>
          <span className="flex items-center text-[#737373]">
            {s.dot && <span aria-hidden="true" className="mr-2 inline-block h-[10px] w-[10px] rounded-full" style={{ background: s.dot }} />}
            {s.label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ---------- page ---------- */

function linkFor(v: string) {
  const m = v.match(/^([a-z0-9.-]+\.[a-z]{2,})\s*↗?$/i)
  return m ? `https://${m[1].startsWith("www.") ? m[1] : "www." + m[1]}` : null
}

export function CaseStudy({ data }: { data: CaseStudyData }) {
  const [zi, setZi] = useState<number | null>(null)

  // every zoomable media item, in page order, for the lightbox
  const { items, indexOf } = useMemo(() => {
    const items: LightboxItem[] = []
    const indexOf = new Map<Media, number>()
    const add = (m: Media) => {
      if (!m.zoom) return
      indexOf.set(m, items.length)
      items.push({ type: m.type, src: m.src, alt: m.alt, poster: m.poster })
    }
    if (data.hero) add(data.hero)
    for (const b of data.blocks) {
      if (b.kind === "figure") add(b.media)
      if (b.kind === "grid") b.items.forEach(add)
    }
    return { items, indexOf }
  }, [data])

  const open = (m: Media) => {
    const i = indexOf.get(m)
    return i === undefined ? undefined : () => setZi(i)
  }

  const render = (b: Block, k: number) => {
    switch (b.kind) {
      case "divider":
        return (
          <div key={k} className={`px-5 pt-14 lg:items-end md:px-6 md:pt-28 md:pb-2 ${rowGrid}`}>
            <span className="hidden text-[15px] leading-[22px] text-[#737373] lg:block">{b.sub}</span>
            <h2 className="m-0 text-[36px] leading-9 font-light tracking-[-.05em] text-[#a3a3a3] md:text-[64px] md:leading-[64px]">{b.word}</h2>
          </div>
        )
      case "section": {
        const cont = !b.title
        return (
          <section
            key={k}
            className={`flex flex-col gap-4 px-5 md:px-6 ${rowGrid} ${
              cont ? "pt-1 pb-4 md:pt-2 md:pb-6" : "mt-6 border-t border-[#e5e5e5] pt-10 pb-4 md:mt-8 md:pt-14 md:pb-6"
            }`}
          >
            {cont ? (
              <span className="hidden lg:block" />
            ) : (
              <h2 className="m-0 flex gap-[10px] text-[15px] leading-[22px] font-medium md:gap-3">
                {b.num && <span className="text-[#737373]">{b.num}</span>}
                <span>{b.title}</span>
              </h2>
            )}
            <div className="flex flex-col gap-4 md:gap-5">
              {b.lede && (
                <p className="m-0 text-[20px] leading-[26px] font-semibold tracking-[-.025em] text-[#111] md:text-[28px] md:leading-[34px] md:tracking-[-.03em]">
                  {b.lede}
                </p>
              )}
              {b.paragraphs.map((t, i) => (
                <P key={i}>{t}</P>
              ))}
            </div>
          </section>
        )
      }
      case "stats":
        return <InfillaStats key={k} />
      case "figure":
        return (
          <div key={k} className={`py-5 md:px-6 md:py-8 ${indent}`}>
            <MediaView m={b.media} onOpen={open(b.media)} bleed />
          </div>
        )
      case "grid":
        return (
          <div
            key={k}
            className={`grid grid-cols-2 items-start gap-x-3 gap-y-6 px-5 py-5 md:gap-6 md:px-6 md:py-8 ${indent} ${b.cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            {b.items.map((m, i) => (
              <MediaView key={i} m={m} onOpen={open(m)} />
            ))}
          </div>
        )
      case "quote":
        return (
          <blockquote key={k} className={`m-0 flex flex-col gap-[10px] px-5 py-8 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[320px_minmax(0,880px)] xl:gap-12 md:px-6 md:py-12`}>
            <span className="text-[13px] text-[#737373] md:text-[15px] md:leading-[22px]">{b.label}</span>
            <div className="flex flex-col gap-4">
              <p
                className={`m-0 tracking-[-.025em] ${
                  b.big ? "text-[26px] leading-8 text-[#111] md:text-[40px] md:leading-[48px]" : "text-[20px] leading-[27px] text-[#595959] md:text-[28px] md:leading-9"
                }`}
              >
                {b.text}
              </p>
              {b.cite && <cite className="not-italic text-[#737373] md:text-[15px] md:leading-[22px]">{b.cite}</cite>}
            </div>
          </blockquote>
        )
      case "list":
        return (
          <section key={k} className={`flex flex-col gap-3 px-5 py-7 md:px-6 md:py-10 ${rowGrid}`}>
            <h3 className="m-0 text-[15px] leading-[22px] font-medium">{b.title}</h3>
            <ul className="m-0 list-none border-t border-[#e5e5e5] p-0">
              {b.items.map((it, i) => (
                <li key={i} className="flex items-center gap-3 border-b border-[#e5e5e5] py-3 text-[15px] leading-[22px] md:gap-4 md:py-[14px] md:text-[17px] md:leading-6">
                  {it.icon && it.color ? (
                    <>
                      <span className="md:hidden"><Tile color={it.color} icon={it.icon} size={28} iconSize={18} /></span>
                      <span className="hidden md:flex"><Tile color={it.color} icon={it.icon} size={32} iconSize={18} /></span>
                    </>
                  ) : (
                    <span className="w-6 flex-none text-[13px] text-[#737373] md:w-7">{it.num}</span>
                  )}
                  <span>{it.text}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      case "cards":
        return (
          <div key={k} className={`flex flex-col px-5 py-6 md:grid md:grid-cols-3 md:gap-6 md:px-6 md:py-10 ${indent}`}>
            {b.cards.map((c, i) => (
              <div
                key={i}
                className="flex flex-col gap-[6px] py-[14px] md:gap-[10px] md:py-0 md:pt-4"
                style={{ borderTop: c.color ? `3px solid ${c.color}` : "1px solid #111111" }}
              >
                {c.icon && c.color && (
                  <span className="mb-[6px] mt-2 md:mt-0">
                    <span className="md:hidden"><Tile color={c.color} icon={c.icon} size={40} iconSize={22} /></span>
                    <span className="hidden md:block"><Tile color={c.color} icon={c.icon} size={48} iconSize={28} /></span>
                  </span>
                )}
                {c.num && <span className="text-[#737373]">{c.num}</span>}
                <span className="text-[19px] leading-6 font-medium tracking-[-.02em] md:text-[22px] md:leading-7">{c.title}</span>
                <span className="text-[14px] leading-[21px] text-[#595959] md:text-[15px] md:leading-[23px]">{c.body}</span>
              </div>
            ))}
          </div>
        )
      case "columns":
        return (
          <section key={k} className="mt-6 flex flex-col gap-7 border-t border-[#e5e5e5] px-5 pt-10 pb-4 md:mt-8 md:grid md:grid-cols-2 md:gap-12 md:px-6 md:pt-14 md:pb-6">
            {b.columns.map((c, i) => (
              <div key={i} className="flex flex-col gap-3">
                <h3 className="m-0 text-[15px] leading-[22px] font-medium">{c.title}</h3>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-[22px] text-[#595959]">
                  {c.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )
      case "next":
        return (
          <Link
            key={k}
            href={b.href}
            className="mt-14 flex items-end justify-between gap-4 border-y border-[#e5e5e5] px-5 py-6 hover:opacity-70 md:mt-24 md:gap-6 md:px-6 md:py-8"
          >
            <span className="flex flex-col gap-[6px] md:gap-2">
              <span className="text-[#737373]">{b.label}</span>
              <span className="text-[32px] leading-8 font-semibold tracking-[-.05em] md:text-[56px] md:leading-[56px]">{b.title}</span>
            </span>
            <span className="flex-none pb-1"><span className="md:hidden"><Arrow size={28} /></span><span className="hidden md:block"><Arrow size={40} /></span></span>
          </Link>
        )
    }
  }

  return (
    <div className="bg-white text-[13px] leading-[18px] text-[#111]">
      <SiteHeader />
      <section className="flex flex-col gap-4 px-5 pt-10 pb-8 md:gap-6 md:px-6 md:pt-[72px] md:pb-12">
        <Link href="/#projects" className="hidden w-fit items-center gap-1 text-[#737373] hover:text-[#111] md:inline-flex"><Arrow kind="left" />back to projects</Link>
        <span className="text-[#737373]">{data.kicker}</span>
        <h1 className="m-0 text-[48px] leading-[48px] font-semibold tracking-[-.055em] md:text-[88px] md:leading-[88px]">{data.title}</h1>
        <p className="m-0 max-w-[880px] text-[19px] leading-[26px] tracking-[-.015em] text-[#595959] md:text-[26px] md:leading-[34px] md:tracking-[-.02em]">{data.dek}</p>
        <span className="text-[#737373]">{data.tags}</span>
        <div className="grid grid-cols-2 gap-4 border-t border-[#e5e5e5] pt-4 md:mt-2 md:grid-cols-4 md:gap-6 md:pt-5">
          {data.meta.map(([label, value]) => {
            const href = label === "link" ? linkFor(value) : null
            return (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-[#737373]">{label}</span>
                {href ? (
                  <a href={href} target="_blank" rel="noopener" className="inline-flex w-fit items-center gap-1 hover:opacity-70">
                    {value.replace(/\s*↗$/, "")}
                    <Arrow kind="up-right" size={13} />
                  </a>
                ) : (
                  <span>{value}</span>
                )}
              </div>
            )
          })}
        </div>
      </section>
      {data.hero && (
        <div className="mb-4 md:mb-6 md:px-6">
          <MediaView m={data.hero} onOpen={open(data.hero)} bleed />
        </div>
      )}
      {data.blocks.map(render)}
      <SiteFooter className="md:pt-[72px]" />
      <Lightbox items={items} index={zi} onClose={() => setZi(null)} onIndex={setZi} />
    </div>
  )
}
