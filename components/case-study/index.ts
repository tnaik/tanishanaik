import data from "@/lib/case-studies.json"
import type { CaseStudyData } from "./types"

export { CaseStudy } from "./case-study"

export const CASE_STUDIES = data as unknown as Record<string, CaseStudyData>
