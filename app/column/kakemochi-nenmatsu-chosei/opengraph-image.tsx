// 記事のサムネ（2026/12/5）。記事の頭に出し、Xなどでリンクを貼ったときのカードにも使う。
// 作りはサイトのOGP画像（app/opengraph-image.tsx）と同じ。白地・ハードエッジ・グラデーションなし（CLAUDE.mdのデザイン方針）。
// 大きいタイトルと小さいラベルの差を大きくする（見本帖 web-mihoncho-3 PART5-06 タイポグラフィ）。
// 下の2枚のカードは本文の図1と同じ形にそろえる（CLAUDE.mdの「反復」）。
import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "掛け持ちバイトの年末調整はどっちで受ける？"
export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// 日本語の太字が細く出ないよう、サイトの書体（BIZ UDPGothic Bold）を、使う文字だけGoogle Fontsから読み込む
// （Vercelの next/og の例 loadGoogleFont と同じ考え方）。
async function loadFont(text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@700&text=${encodeURIComponent(text)}`)
  ).text()
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
  if (!url) throw new Error("BIZ UDPGothic を読み込めなかった")
  return (await fetch(url)).arrayBuffer()
}

const TEXTS = ["コラム", "税金", "掛け持ちバイトの年末調整", "どっちで受ける？", "バイトA", "バイトB", "年末調整を受ける", "受けない"]

const RED = "#B90101"
const INK = "#111418"
const YELLOW = "#FFD400"

function Card({ name, text, on }: { name: string; text: string; on: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "18px 28px",
        borderRadius: 14,
        border: `4px solid ${on ? RED : INK}`,
        backgroundColor: on ? RED : "#FFFFFF",
        color: on ? "#FFFFFF" : INK,
        boxShadow: `8px 8px 0 ${INK}`,
      }}
    >
      <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{name}</div>
      <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{text}</div>
    </div>
  )
}

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  const font = await loadFont(TEXTS.join(""))
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          backgroundColor: "#FFFFFF",
          fontFamily: "BIZ UDPGothic",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={106} height={70} alt="" />
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: INK }}>コラム</div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 700,
              color: INK,
              backgroundColor: YELLOW,
              borderRadius: 8,
              padding: "4px 14px",
            }}
          >
            税金
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: INK, lineHeight: 1.25 }}>掛け持ちバイトの年末調整</div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: RED, lineHeight: 1.25 }}>どっちで受ける？</div>
        </div>

        <div style={{ display: "flex", gap: 32 }}>
          <Card name="バイトA" text="年末調整を受ける" on />
          <Card name="バイトB" text="受けない" on={false} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "BIZ UDPGothic", data: font, weight: 700, style: "normal" }] },
  )
}
