// 記事のサムネ（2027/1/2）。型は lib/column-thumbnail.tsx。ここでは記事ごとの文字だけを決める。
// 仮の白地の型。写真（Unsplash の「木製の扉のそばのクリーム色の自転車と花」Raiday Zhang、VMHPnEZt6B4）を
// public/images/column/ に置いたら、points を消して background を指定する。
import { columnThumbnail } from "@/lib/column-thumbnail"

export const alt = "2027年に働き始める前に確かめたい年収の壁"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return columnThumbnail({
    category: "税金",
    titleLines: ["2027年に働き始める前に", "年収の壁はどれから？"],
    points: [{ text: "週の労働時間", highlight: true }, { text: "4つの順番" }],
  })
}
