// 記事のサムネ（2026/12/31）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 写真は Unsplash の「窓際に机と椅子がある空の教室」（Allen Y、rkH8YVmjQ4w）。ユーザーが選んだ写真。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "学生のバイトで確定申告をすると戻ってくる？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["学生バイトの確定申告", "税金は戻ってくる？"],
    background: "images/column/classroom-window.jpg",
  })
}
