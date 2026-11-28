import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EmailLink } from "@/components/site/email-link"
import { LINKEDIN_URL, RESUME_URL, X_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Tanisha Naik is a design engineer & tech artist based in NYC. Design at TrueMarkets, building toliveby studio, previously AiFA Labs and Infilla.",
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title: "About · Tanisha Naik", images: [{ url: "/assets/site/portrait.jpg", alt: "Portrait of Tanisha Naik" }] },
}

const EXPERIENCE = [
  { org: "toliveby studio", role: "Founder", date: "now" },
  { org: "TrueMarkets", role: "Designer", date: "now" },
  { org: "AiFA Labs", role: "Cognitive Product Designer", date: "2023–2026" },
  { org: "Infilla", role: "Product Design Intern, Ideation Lead", date: "2025–2026" },
  { org: "Titan Radio", role: "Webmaster", date: "2023–2025" },
  { org: "Titan Universe", role: "Digital Content Coordinator & Chief Website Editor", date: "2023–2024" },
]

const btn = "border border-[#111] px-3 py-3 md:py-[7px] text-center font-medium hover:opacity-70"

export default function About() {
  return (
    <div className="bg-white text-[13px] leading-[18px] text-[#111]">
      <SiteHeader />
      <section className="flex flex-col gap-6 px-5 pt-10 pb-12 md:flex-row-reverse md:flex-wrap md:items-start md:justify-between md:gap-12 md:px-6 md:py-[72px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/site/portrait.jpg"
          alt="Portrait of Tanisha Naik"
          className="block aspect-[3/4] w-32 object-cover md:mt-[42px] md:w-60"
          style={{ objectPosition: "50% 35%" }}
        />
        <div className="flex max-w-[820px] flex-col gap-5 md:flex-[1_1_560px] md:gap-6">
          <Link href="/" className="hidden text-[#737373] hover:opacity-70 md:block">← back home</Link>
          <h1 className="m-0 text-[48px] leading-[48px] font-semibold tracking-[-.055em] md:text-[88px] md:leading-[88px]">about</h1>
          <p className="m-0 text-[24px] leading-8 tracking-[-.02em] text-[#9a9a9a] md:text-[36px] md:leading-[44px] md:tracking-[-.025em]">
            <span className="text-[#111]">tanisha naik</span> is a design engineer &amp; tech artist based in <span className="text-[#111]">NYC</span>, bridging
            creative and technical skills to craft intentional digital experiences.
          </p>
          <p className="m-0 max-w-[680px] text-[15px] leading-6 text-[#333] md:text-[17px] md:leading-7">
            Currently design at TrueMarkets and building toliveby studio. Before that, I spent three years designing AI systems for enterprise at AiFA Labs.
            Led ideation on an AI research tool for civic tech at Infilla. I got my start in TV &amp; radio, producing social content and exploring creative
            code for live music events. I studied computer science at Cal State Fullerton and hosted workshops &amp; designathons to get students into art,
            design &amp; code.
          </p>
          <p className="m-0 text-[15px] leading-6 text-[#333] md:text-[17px] md:leading-7">Let’s chat about building meaningful digital experiences.</p>
          <div className="grid grid-cols-2 gap-2 md:flex">
            <a href={RESUME_URL} target="_blank" rel="noopener" className="bg-[#111] px-3 py-[13px] text-center font-medium text-white hover:opacity-80 md:py-2">
              resume
            </a>
            <EmailLink className={btn} />
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" className={btn}>linkedin</a>
            <a href={X_URL} target="_blank" rel="noopener" className={btn}>x</a>
          </div>
        </div>
      </section>

      <div className="flex justify-between border-y border-[#e5e5e5] px-5 py-3 md:px-6">
        <h2 className="m-0 text-[13px] leading-[18px] font-medium">experience</h2>
        <span className="text-[#737373]">01–06</span>
      </div>
      <ul className="m-0 list-none px-5 md:px-6">
        {EXPERIENCE.map((e) => (
          <li
            key={e.org}
            className="flex flex-col gap-[2px] border-b border-[#e5e5e5] py-[14px] md:grid md:grid-cols-[240px_minmax(0,1fr)_200px] md:gap-6 md:py-4 md:text-[17px] md:leading-6"
          >
            <span className="flex justify-between gap-3 md:contents">
              <span className="text-[15px] leading-[22px] font-medium md:text-[17px] md:leading-6">{e.org}</span>
              <span className="text-[#737373] md:order-3 md:text-right md:text-[13px]">{e.date}</span>
            </span>
            <span className="text-[14px] leading-5 text-[#595959] md:order-2 md:text-[17px] md:leading-6">{e.role}</span>
          </li>
        ))}
      </ul>
      <SiteFooter className="md:pt-[120px]" />
    </div>
  )
}
