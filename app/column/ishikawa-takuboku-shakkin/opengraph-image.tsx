// 記事のサムネ（2026/12/23）。1本目（野口英世）と同じ、数字が主役の型。型は lib/column-thumbnail.tsx。
import { columnNumberThumbnail } from "@/lib/column-thumbnail"

export const alt = "月給25円で借金1,372円。石川啄木が書き残した借金は、今ならいくら？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnNumberThumbnail({
    category: "お金の話",
    lead: "啄木の借金は",
    number: "1,372円",
    question: "今ならいくら？",
    label: "石川啄木の借金メモ",
    side: ["月給", "25円"],
  })
}
