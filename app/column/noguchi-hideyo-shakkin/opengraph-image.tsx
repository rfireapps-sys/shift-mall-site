// 記事のサムネ（2026/12/21）。型は lib/column-thumbnail.tsx。
// 写真は Unsplash の無料の写真（Jose P. Ortiz、帆船のシルエット）。ユーザーが選んだ。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "野口英世のために恩人が借りた300円は、いまの約500万円？！"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "お金の話",
    titleLines: ["恩人が借りた300円は、", "いまの約500万円？！"],
    background: "images/column/sailing-ship.jpg",
  })
}
