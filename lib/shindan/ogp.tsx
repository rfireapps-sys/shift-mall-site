// 診断のOGP（シェアしたときのカードの画像）。仕様：docs/SPEC-shindan.md の 4。
// app/shindan/opengraph-image.tsx（はじめ）と app/shindan/[type]/opengraph-image.tsx（16タイプ）から呼ぶ。
//
// 配置（1200×630、地は #f4f5f7、グラデーションなし）
//   左：白い縦長のレシート。画像の下端で切り、下へ続いて見えるようにする（縦長のレシートを横長の画像に入れつつ、人物名を読める大きさに保つため。私の判断）
//   右：診断名2行と、ロゴ・URL
//   主役は人物名（68px、ルビー）。Xのフィードで幅500px前後に縮むと約28pxになる（計算：68×500/1200）
//   日付・休んだ曜日・休み方の文は、ビルドのときに分からないので入れない。バーコードと仮の合計金額は、縮むと読めないので入れない
// 左右に分けて対比させるのは、見本帖 web-mihoncho-3 PART4-04（p.126-127、2カラム）。
import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { MOTIF_VIEWBOX, motifs } from "./motifs"

const RED = "#B90101"
const INK = "#111418"
const BG = "#f4f5f7"
const YELLOW = "#FFD400"

export const ogpSize = { width: 1200, height: 630 }

// 使う文字だけを Google Fonts から読む（lib/column-thumbnail.tsx の loadFont と同じ考え方）
async function loadFont(family: string, weight: number, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)
  ).text()
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
  if (!url) throw new Error(`${family} を読み込めなかった`)
  return (await fetch(url)).arrayBuffer()
}

function Dashed() {
  return <div style={{ display: "flex", width: "100%", borderTop: `3px dashed ${INK}` }} />
}

// person を渡さないときは、はじめのページ用（人物名を「？？？」にして、絵を出さない）
export async function shindanOgp({ slug, group, person }: { slug?: string; group?: string; person?: string }) {
  const name = person ?? "？？？"
  const groupLine = group ?? "どの派の"
  const logo = await readFile(join(process.cwd(), "public", "logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  const motif = slug ? motifs[slug] : null
  const motifSrc = motif
    ? `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MOTIF_VIEWBOX}">${motif.svg}</svg>`).toString("base64")}`
    : null

  const headingText = `休み方でバレるお金の使い方診断3問の${groupLine}${name}タイプ`
  const monoText = "シフトモールお金の使い方診断あなたはshift-mall.com/shindan"
  const fonts = [
    { name: "BIZ UDPGothic", data: await loadFont("BIZ UDPGothic", 700, headingText), weight: 700 as const, style: "normal" as const },
    { name: "BIZ UDGothic", data: await loadFont("BIZ UDGothic", 700, monoText), weight: 700 as const, style: "normal" as const },
  ]

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: BG, color: INK, fontFamily: "BIZ UDPGothic" }}>
        {/* 左：レシート（下端で切る） */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 56,
            width: 560,
            height: 640,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#FFFFFF",
            padding: "40px 44px",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "BIZ UDGothic" }}>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>シフトモール</div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700 }}>お金の使い方診断</div>
          </div>
          <Dashed />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 700, fontFamily: "BIZ UDGothic" }}>あなたは</div>
            <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>{groupLine}</div>
            <div style={{ display: "flex", alignItems: "baseline", color: RED, fontWeight: 700 }}>
              <span style={{ fontSize: 68, lineHeight: 1.25 }}>{name}</span>
              <span style={{ fontSize: 40 }}>タイプ</span>
            </div>
          </div>
          {motifSrc ? <img src={motifSrc} width={264} height={192} alt="" /> : <div style={{ display: "flex", height: 192 }} />}
          <Dashed />
        </div>

        {/* 右：診断名とロゴ */}
        <div
          style={{
            position: "absolute",
            left: 704,
            top: 56,
            width: 416,
            height: 518,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", alignSelf: "flex-start", backgroundColor: YELLOW, borderRadius: 8, padding: "4px 14px", fontSize: 28, fontWeight: 700 }}>
              3問の診断
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 48, fontWeight: 700, lineHeight: 1.35 }}>
              <div style={{ display: "flex" }}>休み方でバレる</div>
              <div style={{ display: "flex" }}>
                <span style={{ color: RED }}>お金の使い方</span>
                <span>診断</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <img src={logoSrc} width={106} height={70} alt="" />
            <div style={{ display: "flex", fontSize: 26, fontWeight: 700, fontFamily: "BIZ UDGothic" }}>shift-mall.com/shindan</div>
          </div>
        </div>
      </div>
    ),
    { ...ogpSize, fonts },
  )
}
