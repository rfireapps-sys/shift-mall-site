import type { MetadataRoute } from "next"
import { columns } from "@/lib/columns"

export const dynamic = "force-static"

const base = "https://shift-mall.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const columnPaths = columns.map((c) => `/column/${c.slug}`)
  return ["", "/terms", "/privacy", "/recommended-environment", "/special-thanks", "/income-walls", "/column", ...columnPaths].map((path) => ({
    url: `${base}${path}`,
  }))
}
