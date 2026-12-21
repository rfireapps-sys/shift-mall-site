// 記事のサムネ（2026/12/21）。型は lib/column-thumbnail.tsx。
// 写真は Unsplash の無料の写真（Jose P. Ortiz、帆船のシルエット）。ユーザーが選んだ。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "渡米費を一晩で使い果たした野口英世。恩人が借りた300円は、いまならいくら？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "お金の話",
    titleLines: ["恩人が借りた300円は、", "いまならいくら？"],
    background: "images/column/sailing-ship.jpg",
  })
}
