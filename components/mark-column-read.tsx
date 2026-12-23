"use client"

import { useEffect } from "react"
import { markColumnRead } from "@/lib/column-history"

export function MarkColumnRead({ slug }: { slug: string }) {
  useEffect(() => markColumnRead(slug), [slug])
  return null
}
