// 記事のサムネ（2026/12/5）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 2026/12/6に写真の型にした。写真は Unsplash の「夜の狭い日本の通り」（Andre Benz、qi2hmCwlhcE）。年の瀬の暗い外の景色（ユーザー判断）。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "掛け持ちバイトの年末調整はどっちで受ける？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["掛け持ちバイトの年末調整", "どっちで受ける？"],
    background: "images/column/night-street.jpg",
  })
}
