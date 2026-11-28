import { EmailLink } from "./email-link"
import { LINKEDIN_URL, RESUME_URL, X_URL } from "@/lib/site"

const btn = "border border-[#111] px-3 py-3 md:py-[7px] text-center font-medium hover:opacity-70"

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer
      id="contact"
      className={`flex flex-col gap-4 px-5 pt-16 pb-7 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8 md:px-6 md:pt-24 ${className}`}
    >
      <div className="flex flex-col gap-3">
        <h2 className="m-0 text-[15px] leading-5 font-medium">contact</h2>
        <div className="grid grid-cols-2 gap-2 text-[13px] md:flex">
          <a href={RESUME_URL} target="_blank" rel="noopener" className="bg-[#111] px-3 py-[13px] md:py-2 text-center font-medium text-white hover:opacity-80">
            resume
          </a>
          <EmailLink className={btn} />
          <a href={LINKEDIN_URL} target="_blank" rel="noopener" className={btn}>linkedin</a>
          <a href={X_URL} target="_blank" rel="noopener" className={btn}>x</a>
        </div>
      </div>
      <span className="mt-6 text-[13px] text-[#737373] md:mt-0">website by tanisha naik · © {new Date().getFullYear()}</span>
    </footer>
  )
}
