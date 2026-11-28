import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["ACM"]
const image = data.hero?.type === "image" ? [{ url: data.hero.src, alt: data.hero.alt }] : undefined

export const metadata: Metadata = {
  title: "acm — associated works · case study",
  description: data.dek,
  alternates: { canonical: "/case-studies/ACM" },
  openGraph: { type: "article", url: "/case-studies/ACM", title: "acm — associated works · case study · Tanisha Naik", description: data.dek, images: image },
  twitter: { card: "summary_large_image", title: "acm — associated works · case study · Tanisha Naik", description: data.dek, images: image },
}

export default function Page() {
  return <CaseStudy data={data} />
}
