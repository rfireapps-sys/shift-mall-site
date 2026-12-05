// 記事のサムネの見本。型は lib/column-thumbnail.tsx。記事ごとに文字だけを書き換える。
// titleLines は1行13文字まで。points は1〜2個で、本文の図や答えと同じ言葉にそろえる。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "記事のタイトル"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["検索の言葉を入れた1行目", "問いの2行目？"],
    points: [{ text: "答えの要点", highlight: true }],
  })
}
