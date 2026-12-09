// タイプごとのOGP（16枚）。型は lib/shindan/ogp.tsx
import { shindanOgp, ogpSize } from "@/lib/shindan/ogp"
import { types, typeOrder } from "@/lib/shindan/data"

export const alt = "休み方でバレる お金の使い方診断の結果"
export const size = ogpSize
export const contentType = "image/png"
export const dynamicParams = false

export function generateStaticParams() {
  return typeOrder.map((type) => ({ type }))
}

export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params
  const t = types[type]
  return shindanOgp({ slug: type, group: t.group, person: t.person })
}
