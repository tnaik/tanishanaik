import type { Metadata } from "next"
import { CaseStudy, CASE_STUDIES } from "@/components/case-study"

const data = CASE_STUDIES["memory-box"]

export const metadata: Metadata = {
  title: "memorybox · case study · Tanisha Naik",
  description: data.dek,
}

export default function Page() {
  return <CaseStudy data={data} />
}
