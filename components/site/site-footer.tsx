import { EmailLink } from "./email-link"
import { CTA_OUTLINE, Cta, HoverArrow } from "./cta"
import { LINKEDIN_URL, RESUME_URL, X_URL } from "@/lib/site"

export function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2 md:flex ${className}`}>
      <Cta href={RESUME_URL} variant="solid" arrow="up-right" external>resume</Cta>
      <EmailLink className={CTA_OUTLINE} after={<HoverArrow kind="up-right" />} />
      <Cta href={LINKEDIN_URL} arrow="up-right" external>linkedin</Cta>
      <Cta href={X_URL} arrow="up-right" external>x</Cta>
    </div>
  )
}

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer
      id="contact"
      className={`flex flex-col gap-4 px-5 pt-16 pb-7 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8 md:px-6 md:pt-24 ${className}`}
    >
      <div className="flex flex-col gap-3">
        <h2 className="m-0 text-[15px] leading-5 font-medium">contact</h2>
        <ContactButtons />
      </div>
      <span className="mt-6 text-[13px] text-[#737373] md:mt-0">website by tanisha naik · © {new Date().getFullYear()}</span>
    </footer>
  )
}
