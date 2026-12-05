// 記事のサムネ（2026/12/5）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 下段の2つの箱は、本文の図1と同じ「Aで受ける・Bは受けない」を見せる（反復）。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "掛け持ちバイトの年末調整はどっちで受ける？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["掛け持ちバイトの年末調整", "どっちで受ける？"],
    points: [
      { text: "バイトA：受ける", highlight: true },
      { text: "バイトB：受けない" },
    ],
  })
}
