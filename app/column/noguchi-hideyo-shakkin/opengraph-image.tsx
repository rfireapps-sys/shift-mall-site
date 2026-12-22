// 記事のサムネ（2026/12/22に、帆船の写真の型から、数字が主役の型に変えた）。型は lib/column-thumbnail.tsx。
import { columnNumberThumbnail } from "@/lib/column-thumbnail"

export const alt = "渡米費のほとんどを使い果たした野口英世。恩人が借りた300円は、今ならいくら？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnNumberThumbnail({
    category: "お金の話",
    lead: "恩人が借りた",
    number: "300円",
    question: "今ならいくら？",
    label: "野口英世の逸話",
    side: ["1900年", "渡米の直前"],
  })
}
