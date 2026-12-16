// 記事のサムネ（2026/12/16）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 写真は Unsplash の「本の山の横で電気スタンドを点灯」（Jez Timms、8muUTAmcWU4）。
// 仕事のあとの夜の机の明かり。毎週の自動運転で選んだ（ユーザーの確認待ち）。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "副業の確定申告は20万円以下ならいらない？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["副業の確定申告は", "20万円以下ならいらない？"],
    background: "images/column/lamp-books.jpg",
  })
}
