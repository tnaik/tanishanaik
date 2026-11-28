import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["ACM"]

export const metadata: Metadata = {
  title: "acm — associated works · case study · Tanisha Naik",
  description: data.dek,
}

export default function Page() {
  return <CaseStudy data={data} />
}
