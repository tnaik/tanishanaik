"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { EmailLink } from "./email-link"
import { Plus, X } from "lucide-react"
import { ICON_STROKE } from "./cta"
import { LINKEDIN_URL, MENU, RESUME_URL, X_URL } from "@/lib/site"

const EASE = "cubic-bezier(.2,.7,.2,1)"

export function SiteHeader({ home = false }: { home?: boolean }) {
  const [menu, setMenu] = useState(false)
  const [sec, setSec] = useState<string | null>(null)

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [menu])

  const close = () => {
    setMenu(false)
    setSec(null)
  }

  return (
    <>
      <header className="sticky top-0 z-50 text-white mix-blend-difference">
        {/* desktop */}
        <div className="hidden md:grid grid-cols-3 items-center px-6 py-[18px] text-[13px] leading-[26px]">
          <nav aria-label="Primary" className="flex items-center gap-4 justify-self-start">
            <Link href="/#work" className="hover:opacity-70">work</Link>
            <Link href="/#projects" className="hover:opacity-70">projects</Link>
            <Link href="/about" className="hover:opacity-70">about</Link>
          </nav>
          <Link href={home ? "#about" : "/"} className="justify-self-center text-[22px] leading-[26px] font-bold tracking-[-.05em]">
            tanisha naik
          </Link>
          <nav aria-label="Contact" className="flex items-center gap-4 justify-self-end">
            <a href={RESUME_URL} target="_blank" rel="noopener" className="hover:opacity-70">resume</a>
            <EmailLink className="hover:opacity-70" />
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="hover:opacity-70">linkedin</a>
            <a href={X_URL} target="_blank" rel="noopener" className="hover:opacity-70">x</a>
          </nav>
        </div>
        {/* mobile */}
        <div className="flex md:hidden items-center justify-between px-5 py-[14px] text-[13px]">
          <Link href={home ? "#about" : "/"} className="text-[20px] leading-6 font-bold tracking-[-.05em]">
            tanisha naik
          </Link>
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-expanded={menu}
            className="-my-3 py-3 pl-4 font-medium"
          >
            menu
          </button>
        </div>
      </header>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menu}
        className="fixed inset-0 z-[100] flex flex-col bg-white px-5 pt-[14px] pb-7 text-[13px] text-[#111] md:hidden"
        style={{
          transition: `opacity .35s ease, transform .5s ${EASE}, visibility 0s linear ${menu ? "0s" : ".5s"}`,
          opacity: menu ? 1 : 0,
          transform: `translateY(${menu ? 0 : -12}px)`,
          visibility: menu ? "visible" : "hidden",
          pointerEvents: menu ? "auto" : "none",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[20px] leading-6 font-bold tracking-[-.05em]">tanisha naik</span>
          <button onClick={close} aria-label="Close menu" className="-my-3 py-3 pl-4 font-medium">
            <span className="inline-flex items-center gap-1">close<X aria-hidden="true" size={14} strokeWidth={ICON_STROKE} /></span>
          </button>
        </div>
        <nav aria-label="Primary" className="mt-12 flex flex-col border-t border-[#e5e5e5]">
          {MENU.map((s, i) => {
            const open = sec === s.id
            return (
              <div
                key={s.id}
                onMouseEnter={() => setSec(s.id)}
                className="border-b border-[#e5e5e5]"
                style={{
                  transition: `opacity .4s ease ${menu ? 60 + i * 60 : 0}ms, transform .5s ${EASE} ${menu ? 60 + i * 60 : 0}ms`,
                  opacity: menu ? 1 : 0,
                  transform: `translateY(${menu ? 0 : 8}px)`,
                }}
              >
                <button
                  onClick={() => setSec(open ? null : s.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between py-4 text-left text-[32px] leading-9 font-medium tracking-[-.04em]"
                >
                  <span>{s.label}</span>
                  <Plus
                    aria-hidden="true"
                    size={24}
                    strokeWidth={ICON_STROKE}
                    style={{ transition: `transform .35s ${EASE}`, transform: `rotate(${open ? 45 : 0}deg)` }}
                  />
                </button>
                <div
                  className="grid"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr", transition: `grid-template-rows .45s ${EASE}` }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col pb-[14px]">
                      {s.items.map((it, ii) => (
                        <a
                          key={it.label}
                          href={it.href}
                          onClick={close}
                          tabIndex={open ? 0 : -1}
                          {...(it.external ? { target: "_blank", rel: "noopener" } : {})}
                          className="flex items-baseline gap-3 py-[10px] text-[15px] leading-5"
                          style={{
                            transition: `opacity .35s ease ${open ? 80 + ii * 35 : 0}ms, transform .4s ${EASE} ${open ? 80 + ii * 35 : 0}ms`,
                            opacity: open ? 1 : 0,
                            transform: `translateY(${open ? 0 : -6}px)`,
                          }}
                        >
                          <span className="w-6 flex-none tabular-nums text-[#a3a3a3]">{it.num}</span>
                          <span>{it.label}</span>
                          {it.date && <span className="ml-auto text-[13px] tabular-nums text-[#737373]">{it.date}</span>}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
        <nav
          aria-label="Contact"
          className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-[15px] leading-5 text-[#737373]"
          style={{ transition: `opacity .45s ease ${menu ? "320ms" : "0ms"}`, opacity: menu ? 1 : 0 }}
        >
          <a href={RESUME_URL} target="_blank" rel="noopener">resume</a>
          <EmailLink />
          <a href={LINKEDIN_URL} target="_blank" rel="noopener">linkedin</a>
          <a href={X_URL} target="_blank" rel="noopener">x</a>
        </nav>
      </div>
    </>
  )
}
