// 記事のサムネ（2026/12/20）。型は lib/column-thumbnail.tsx。
// 写真は未決のため、暫定で白地の型を使う。ユーザーが写真を選んだら background に差し替える。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "野口英世のために恩人が借りた300円は、いまの約500万円？！"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "お金の話",
    titleLines: ["恩人が借りた300円は、", "いまの約500万円？！"],
    points: [{ text: "野口のために借りた300円", highlight: true }, { text: "月給の7.5か月分" }],
  })
}
