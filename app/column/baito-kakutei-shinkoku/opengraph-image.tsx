// 記事のサムネ（2026/12/9）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 写真は Unsplash の「雪に覆われた木々のそばの茶色い木製の牽引車」（Mike Petrucci、yqXTfgU8OB4）。
// 確定申告の前の冬の窓の景色。毎週の自動運転で選んだ（ユーザーの確認待ち）。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "バイトでも確定申告はいる？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["バイトでも確定申告はいる？", "掛け持ち・いくらから"],
    background: "images/column/winter-window.jpg",
  })
}
