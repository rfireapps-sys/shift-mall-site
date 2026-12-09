// 診断のはじめのページのOGP。型は lib/shindan/ogp.tsx（人物名を「？？？」にして、タイプのカードと同じ形にそろえる）
import { shindanOgp, ogpSize } from "@/lib/shindan/ogp"

export const alt = "休み方でバレる お金の使い方診断"
export const dynamic = "force-static"
export const size = ogpSize
export const contentType = "image/png"

export default function Image() {
  return shindanOgp({})
}
