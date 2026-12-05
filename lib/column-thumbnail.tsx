// コラムのサムネの型（2026/12/5、ユーザー判断で「型を固定し、下段だけ記事ごとに変える」）。
// 各記事の app/column/<slug>/opengraph-image.tsx から呼ぶ。記事の頭・一覧の小サムネ・OGP（Xなどのカード）に同じ画像を使う。
//
// 型（1200×630、白地・ハードエッジ・グラデーションなし。CLAUDE.mdのデザイン方針）
//   上段：ロゴ・「コラム」・カテゴリ（位置は全記事で共通）
//   中段：タイトル2行。1行目は墨、2行目はルビー。1行は13文字まで
//   下段：記事ごとの要点を、箱1〜2個で見せる。1個は「強調」（ルビーの地に白い文字）にできる
//
// 文字の大きさの根拠：記事の頭ではスマホ幅でおよそ327px（1200pxの約0.27倍）に縮む。
// 文字が12px以上で読めるよう（実装チェックリスト②）、ラベルと下段は44px、タイトルは80pxにした（計算）。
// 2026/12/5の1本目は下段を30pxで作り、スマホでは約8pxになって読めなかった。
// タイトルとラベルの差（80px対44px）は、見本帖 web-mihoncho-3 PART5-06 タイポグラフィの「大小の差をつける」による。
import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

const RED = "#B90101"
const INK = "#111418"
const YELLOW = "#FFD400"

export type ColumnThumbnailProps = {
  category: string
  // タイトルを2行に分けたもの。記事のタイトル全体ではなく、検索の言葉と問いが伝わる短い形にする
  titleLines: [string, string]
  // 下段の箱（1〜2個）。強調する箱は highlight
  points: { text: string; highlight?: boolean }[]
}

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

function Point({ text, highlight = false }: { text: string; highlight?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "14px 28px",
        borderRadius: 14,
        border: `4px solid ${highlight ? RED : INK}`,
        backgroundColor: highlight ? RED : "#FFFFFF",
        color: highlight ? "#FFFFFF" : INK,
        boxShadow: `8px 8px 0 ${INK}`,
        fontSize: 44,
        fontWeight: 700,
        lineHeight: 1.2,
      }}
    >
      {text}
    </div>
  )
}

export async function columnThumbnail({ category, titleLines, points }: ColumnThumbnailProps) {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  const font = await loadFont(["コラム", category, ...titleLines, ...points.map((p) => p.text)].join(""))
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 64px 56px",
          backgroundColor: "#FFFFFF",
          fontFamily: "BIZ UDPGothic",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={106} height={70} alt="" />
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: INK }}>コラム</div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 700,
              color: INK,
              backgroundColor: YELLOW,
              borderRadius: 10,
              padding: "4px 18px",
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, color: INK, lineHeight: 1.25 }}>{titleLines[0]}</div>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, color: RED, lineHeight: 1.25 }}>{titleLines[1]}</div>
        </div>

        <div style={{ display: "flex", gap: 32 }}>
          {points.map((p) => (
            <Point key={p.text} text={p.text} highlight={p.highlight} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "BIZ UDPGothic", data: font, weight: 700, style: "normal" }] },
  )
}
