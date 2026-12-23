// 記事のサムネ（2026/12/23）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 写真は Unsplash の「絵筆とユーカリが入った白紙のカード」（Kelly Sikkema、RPk6rPbVfRw）。
// 机に置いた1枚の紙が、受け取る源泉徴収票を思わせる。毎週の自動運転で選んだ（ユーザーの確認待ち）。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "バイトの源泉徴収票はいつもらえる？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["バイトの源泉徴収票は", "いつもらえる？"],
    background: "images/column/envelope-desk.jpg",
  })
}
