import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["memory-box"]
const image = data.hero?.type === "image" ? [{ url: data.hero.src, alt: data.hero.alt }] : undefined

export const metadata: Metadata = {
  title: "memorybox · case study",
  description: data.dek,
  alternates: { canonical: "/case-studies/memory-box" },
  openGraph: { type: "article", url: "/case-studies/memory-box", title: "memorybox · case study · Tanisha Naik", description: data.dek, images: image },
  twitter: { card: "summary_large_image", title: "memorybox · case study · Tanisha Naik", description: data.dek, images: image },
}

export default function Page() {
  return <CaseStudy data={data} />
}
