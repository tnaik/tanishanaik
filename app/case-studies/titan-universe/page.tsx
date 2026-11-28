import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["titan-universe"]

export const metadata: Metadata = {
  title: "titan universe · case study · Tanisha Naik",
  description: data.dek,
}

export default function Page() {
  return <CaseStudy data={data} />
}
