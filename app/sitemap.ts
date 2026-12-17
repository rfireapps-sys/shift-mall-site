import type { MetadataRoute } from "next"
import { columns } from "@/lib/columns"
import { typeOrder } from "@/lib/shindan/data"

export const dynamic = "force-static"

const base = "https://shift-mall.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const columnPaths = columns.map((c) => `/column/${c.slug}`)
  const shindanPaths = typeOrder.map((t) => `/shindan/${t}`)
  return ["", "/terms", "/privacy", "/recommended-environment", "/special-thanks", "/income-walls", "/column", ...columnPaths, "/shindan", ...shindanPaths, "/regipita/"].map((path) => ({
    url: `${base}${path}`,
  }))
}
