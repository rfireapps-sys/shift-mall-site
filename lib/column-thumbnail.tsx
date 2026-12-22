// コラムのサムネの型（2026/12/5、ユーザー判断で「型を固定し、下段だけ記事ごとに変える」）。
// 各記事の app/column/<slug>/opengraph-image.tsx から呼ぶ。記事の頭・一覧の小サムネ・OGP（Xなどのカード）に同じ画像を使う。
//
// 型（1200×630、白地・ハードエッジ・グラデーションなし。CLAUDE.mdのデザイン方針）
//   上段：ロゴ・「コラム」・カテゴリ（位置は全記事で共通）
//   中段：タイトル2行。1行目は墨、2行目はルビー。1行は13文字まで
//   下段：記事ごとの要点を、箱1〜2個で見せる。1個は「強調」（ルビーの地に白い文字）にできる
//
// 写真の型（2026/12/6、ユーザー判断。サムネだけは手に取りたくなる見た目にするため）
//   background に public の写真を渡すと、写真を全面に自然な色のまま敷き、ロゴの行とタイトル2行を、
//   文字に添う半透明の白い帯（不透明度0.86）に乗せる。下段の要点（points）は出さない。
//   帯の上の文字のコントラスト比は、写真が真っ黒の所でも、墨13.4:1・ルビー4.96:1（計算）。
//   写真は Unsplash の無料の写真を横1600pxに縮めて public/images/column/ に置く（スキル column-craft の components.md）。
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
// 写真の上の白い帯。少し透かす（2026/12/6、ユーザー指示「白い枠の透明度を上げて、背景を見やすく」）
const PANEL = "rgba(255,255,255,0.86)"

export type ColumnThumbnailProps = {
  category: string
  // タイトルを2行に分けたもの。記事のタイトル全体ではなく、検索の言葉と問いが伝わる短い形にする
  titleLines: [string, string]
  // 下段の箱（1〜2個）。強調する箱は highlight
  // 写真の背景（background）のときは使わない
  points?: { text: string; highlight?: boolean }[]
  // 背景の写真（public からのパス。例："images/column/night-street.jpg"）。あれば写真を全面に敷き、文字は白い箱に乗せる
  background?: string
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

export async function columnThumbnail({ category, titleLines, points = [], background }: ColumnThumbnailProps) {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  const font = await loadFont(["コラム", category, ...titleLines, ...points.map((p) => p.text)].join(""))
  const fonts = [{ name: "BIZ UDPGothic", data: font, weight: 700 as const, style: "normal" as const }]
  if (background) {
    const bg = await readFile(join(process.cwd(), "public", background))
    const bgSrc = `data:image/jpeg;base64,${bg.toString("base64")}`
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "BIZ UDPGothic" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bgSrc} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
          {/* 文字に添う白い帯。不透明度0.86で、写真を透かしつつ文字のコントラストを保つ */}
          <div style={{ position: "absolute", top: 40, left: 40, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "10px 24px 10px 18px", backgroundColor: PANEL, borderRadius: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} width={91} height={60} alt="" />
              <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: INK }}>コラム</div>
              <div style={{ display: "flex", fontSize: 36, fontWeight: 700, color: INK, backgroundColor: YELLOW, borderRadius: 8, padding: "2px 14px" }}>
                {category}
              </div>
            </div>
            <div style={{ height: 16, display: "flex" }} />
            <div style={{ display: "flex", fontSize: 80, fontWeight: 700, color: INK, lineHeight: 1.2, padding: "4px 24px", backgroundColor: PANEL, borderRadius: 12 }}>
              {titleLines[0]}
            </div>
            <div style={{ display: "flex", fontSize: 80, fontWeight: 700, color: RED, lineHeight: 1.2, padding: "4px 24px", backgroundColor: PANEL, borderRadius: 12 }}>
              {titleLines[1]}
            </div>
          </div>
        </div>
      ),
      { width: 1200, height: 630, fonts },
    )
  }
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

// 数字が主役の型（2026/12/22、GPTのレビューを受けてユーザーが受け入れた）。
// 左に「前置き → 大きな数字 → 問い」、右に年と場面の箱を置き、写真と文字は重ねない。
// 中身と無関係な写真は、当時の写真に見えるので使わない。肖像などを使うときは、右の箱を写真に替える
export async function columnNumberThumbnail({
  category,
  lead,
  number,
  question,
  side,
  label,
}: {
  category: string
  lead: string
  number: string
  question: string
  side: [string, string]
  // 画像だけで共有されても誰の話か分かるようにする小さな見出し（2026/12/22）
  label?: string
}) {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  const font = await loadFont(["コラム", category, label ?? "", lead, number, question, ...side].join(""))
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#FFFFFF", color: INK, fontFamily: "BIZ UDPGothic" }}>
        <div style={{ width: 820, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 0 56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={106} height={70} alt="" />
            <div style={{ display: "flex", fontSize: 44 }}>コラム</div>
            <div style={{ display: "flex", fontSize: 40, backgroundColor: YELLOW, borderRadius: 10, padding: "4px 18px" }}>{category}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {label && <div style={{ display: "flex", fontSize: 44, lineHeight: 1.2 }}>{label}</div>}
            <div style={{ display: "flex", fontSize: 72, lineHeight: 1.2 }}>{lead}</div>
            <div style={{ display: "flex", fontSize: label ? 200 : 220, lineHeight: 1.1, color: RED }}>{number}</div>
            <div style={{ display: "flex", fontSize: 72, lineHeight: 1.2 }}>{question}</div>
          </div>
        </div>
        <div style={{ width: 380, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 16, backgroundColor: RED, color: "#FFFFFF" }}>
          <div style={{ display: "flex", fontSize: 80 }}>{side[0]}</div>
          <div style={{ display: "flex", fontSize: 48 }}>{side[1]}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "BIZ UDPGothic", data: font, weight: 700, style: "normal" }] },
  )
}
