import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["aifa"]
const image = data.hero?.type === "image" ? [{ url: data.hero.src, alt: data.hero.alt }] : undefined

export const metadata: Metadata = {
  title: "aifa labs · case study",
  description: data.dek,
  alternates: { canonical: "/case-studies/aifa" },
  openGraph: { type: "article", url: "/case-studies/aifa", title: "aifa labs · case study · Tanisha Naik", description: data.dek, images: image },
  twitter: { card: "summary_large_image", title: "aifa labs · case study · Tanisha Naik", description: data.dek, images: image },
}

export default function Page() {
  return <CaseStudy data={data} />
}
