import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

const ROUTES = ["", "/about", "/case-studies/infilla", "/case-studies/aifa", "/case-studies/titan-universe", "/case-studies/ACM", "/case-studies/memory-box"]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : r === "/about" ? 0.8 : 0.7,
  }))
}
