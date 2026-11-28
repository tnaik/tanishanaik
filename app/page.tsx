import Link from "next/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { HomeFeatured } from "@/components/site/home-featured"
import { PROJECTS } from "@/lib/site"

const EASE = "[transition-timing-function:cubic-bezier(.2,.7,.2,1)]"

function SectionBar({ id, title, count, className = "" }: { id: string; title: string; count: string; className?: string }) {
  return (
    <div className={`flex justify-between border-y border-[#e5e5e5] px-5 py-3 md:px-6 ${className}`}>
      <h2 id={id} className="m-0 scroll-mt-16 text-[13px] leading-[18px] font-medium">{title}</h2>
      <span className="text-[#737373]">{count}</span>
    </div>
  )
}

export default function Home() {
  return (
    <div className="bg-white text-[13px] leading-[18px] text-[#111]">
      <SiteHeader home />

      <section
        id="about"
        className="flex flex-col gap-5 px-5 pt-10 pb-12 md:flex-row-reverse md:flex-wrap md:items-start md:justify-between md:gap-10 md:px-6 md:pt-[120px] md:pb-[72px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/site/portrait.jpg"
          alt="Portrait of Tanisha Naik"
          className="block h-40 w-32 object-cover md:mt-[9px] md:h-[293px] md:w-[270px]"
          style={{ objectPosition: "50% 35%" }}
        />
        <div className="flex max-w-[760px] flex-col gap-5 md:flex-[1_1_520px]">
          <h1 className="m-0 text-[26px] leading-8 font-normal tracking-[-.025em] text-[#9a9a9a] md:text-[36px] md:leading-[44px]">
            <span className="text-[#111]">tanisha naik</span> is a design engineer &amp; tech artist, currently designing for product and growth at{" "}
            <span className="text-[#111]">early stage startups.</span>
          </h1>
          <p className="m-0 text-[26px] leading-8 tracking-[-.025em] text-[#9a9a9a] md:text-[36px] md:leading-[44px]">
            design @ <span className="text-[#111]">truemarkets</span> and building{" "}
            <a href="https://toliveby.studio" target="_blank" rel="noopener" className="text-[#111] hover:opacity-70">
              toliveby studio
            </a>
            .
          </p>
          <div className="mt-1 flex gap-2 md:mt-2">
            <a href="#work" className="flex-1 bg-[#111] px-3 py-[13px] text-center font-medium text-white hover:opacity-80 md:flex-none md:py-2">
              see work
            </a>
            <a href="#contact" className="flex-1 border border-[#111] px-3 py-3 text-center font-medium hover:opacity-70 md:flex-none md:py-[7px]">
              contact
            </a>
          </div>
        </div>
      </section>

      <SectionBar id="work" title="featured work" count="01–04" />
      <HomeFeatured />

      <SectionBar id="projects" title="projects" count="01–07" className="mt-12 md:mt-[72px]" />
      <article className="flex flex-col border-b border-[#e5e5e5] md:flex-row md:flex-wrap md:items-stretch">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-[#e5e5e5] bg-[#f0f0f0] md:order-2 md:aspect-auto md:min-h-[315px] md:flex-[1_1_560px] md:border-b-0 md:border-l">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/site/infilla-ui.jpg"
            alt="Infilla Forum search UI with filters, suggested tags and relevant results"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "50% 0%" }}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-3 p-5 md:max-w-[688px] md:flex-[999_1_480px] md:gap-[14px] md:p-6">
          <span className="text-[#737373]">01 · recent</span>
          <h3 className="m-0 text-[32px] leading-9 font-semibold tracking-[-.04em] md:text-[36px] md:leading-10">infilla</h3>
          <p className="m-0 text-[15px] leading-[23px] text-[#595959]">
            civic tech research project redesigning ai-enhanced search for infilla forum, a q&amp;a platform used by city planners in nyc and sf. led
            research and ideation for a 13-week project helping planners find zoning answers faster.
          </p>
          <span className="text-[#737373]">user research · ux design · ideation · prototyping</span>
          <div className="mt-1 flex gap-2">
            <Link href="/case-studies/infilla" className="flex-1 bg-[#111] px-3 py-[13px] text-center font-medium text-white hover:opacity-80 md:flex-none md:py-2">
              case study
            </Link>
            <a href="https://www.infilla.com" target="_blank" rel="noopener" className="group flex-1 border border-[#111] px-3 py-3 text-center font-medium md:flex-none md:py-[7px]">
              site<span className="inline-block w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:w-4 group-hover:opacity-100"> ↗</span>
            </a>
          </div>
        </div>
      </article>

      <div>
        {PROJECTS.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            {...(p.external ? { target: "_blank", rel: "noopener" } : {})}
            className="group flex items-center gap-[14px] border-b border-[#e5e5e5] px-5 py-[14px] transition-colors duration-200 md:grid md:grid-cols-[72px_128px_minmax(0,1fr)_minmax(0,2fr)_104px] md:gap-6 md:px-6 md:py-3 md:hover:bg-[#f5f5f5]"
          >
            <span className="w-[34px] flex-none text-[28px] leading-8 font-light tracking-[-.04em] tabular-nums text-[#d4d4d4] md:w-[72px] md:text-[48px] md:leading-[48px]">
              {p.num}
            </span>
            <span className="h-[66px] w-[88px] flex-none overflow-hidden bg-[#f0f0f0] md:h-24 md:w-32">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} alt={p.name} className={`block h-full w-full object-cover transition-transform duration-500 ${EASE} md:group-hover:scale-[1.06]`} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[3px] md:contents">
              <span className={`text-[15px] leading-5 font-medium transition-transform duration-300 ${EASE} md:min-w-0 md:group-hover:translate-x-2`}>
                {p.name}
              </span>
              <span className="text-[12px] leading-4 text-[#737373] md:min-w-0 md:text-[13px] md:leading-[18px]">{p.kind}</span>
            </span>
            <span aria-hidden="true" className="flex-none text-[#737373] md:hidden">→</span>
            <span className="hidden flex-none whitespace-pre text-right text-[#737373] md:inline md:group-hover:text-[#111]">
              {p.link}
              <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">{p.external ? "  ↗" : "  →"}</span>
            </span>
          </Link>
        ))}
      </div>

      <SiteFooter />
    </div>
  )
}
