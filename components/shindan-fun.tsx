"use client"

// 診断のバナー（components/shindan-banner.tsx）と、診断のはじめの画面（app/shindan/quiz.tsx）で使う、動きのある部品（2026/12/10）。
// 動きは app/globals.css の .shindan-* にある。画面に入ったとき（data-inview="true"）に1回だけ動かし、くり返す動きも回数を決めて止める
// （WCAG 2.2.2：5秒を超えて動き続けるものは止められる必要があるため）。動きを減らす設定では、どれも動かさない。
import { useEffect, useRef, useState, type ReactNode } from "react"

export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} data-inview={inView} className={className}>
      {children}
    </div>
  )
}

const POP_CHARS = ["お", "金", "の", "使", "い", "方"]

// 「休み方でバレる／お金の使い方診断」。「お金の使い方」は1文字ずつ跳ねて出て、「バレる」はときどき揺れる。
// 読み上げは、1文字ずつに分けた見た目ではなく、sr-only の1文で読ませる。
export function BounceTitle({ as: Tag = "p", className = "" }: { as?: "h1" | "p"; className?: string }) {
  return (
    <Tag className={`font-heading font-bold leading-[1.38] text-ink ${className}`}>
      <span className="sr-only">休み方でバレる お金の使い方診断</span>
      <span aria-hidden="true">
        <span className="inline-block">
          休み方で<span className="shindan-wiggle text-red">バレる</span>
        </span>
        <br />
        <span className="inline-block whitespace-nowrap text-red">
          {POP_CHARS.map((c, i) => (
            <span key={i} className="shindan-pop" style={{ "--i": i } as React.CSSProperties}>
              {c}
            </span>
          ))}
        </span>
        <span className="inline-block">診断</span>
      </span>
    </Tag>
  )
}

const ZIGZAG = (() => {
  const pts = ["0,0"]
  for (let x = 0; x <= 200; x += 10) pts.push(`${x},0`, `${x + 5},8`)
  pts.push("200,0")
  return pts.join(" ")
})()

// レシートのプリンター。差し込み口から、レシートがカタカタと出てくる。
// 中身は結果のレシート（app/shindan/[type]/result.tsx）と同じ並びで、タイプ名と合計を「？？？」にしてある。
export function ReceiptPrinter({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden="true" className={`relative flex w-full flex-col items-center ${compact ? "max-w-[13rem]" : "max-w-[16rem]"}`}>
      {/* 差し込み口 */}
      <div className="relative z-10 h-6 w-full rounded-lg border-2 border-ink bg-ink shadow-flat-sm">
        <div className="absolute inset-x-4 bottom-1 h-1 rounded-full bg-[#3f444c]" />
        <div className="shindan-led absolute right-2.5 top-1.5 h-1.5 w-1.5 rounded-full bg-yellow" />
      </div>
      <div className="-mt-1.5 w-[86%] overflow-hidden pt-1.5">
        <div className="shindan-print">
          <div
            className={`flex flex-col bg-white text-left text-ink font-[family-name:var(--font-receipt)] font-bold ${
              compact ? "gap-1.5 px-3.5 pb-2 pt-3" : "gap-2 px-4 pb-3 pt-4"
            }`}
          >
            <span className={compact ? "text-xs" : "text-[13px]"}>シフトモール</span>
            <span className="-mt-1 text-xs font-normal">お金の使い方診断</span>
            <div className="border-t-2 border-dashed border-ink" />
            <span className="text-xs font-normal">あなたは</span>
            <span className="-mt-1 font-heading text-sm">どの派の</span>
            <span className="-mt-1 flex items-baseline font-heading text-red">
              <span className={`shindan-blink leading-tight ${compact ? "text-2xl" : "text-[28px]"}`}>？？？</span>
              <span className={compact ? "text-sm" : "text-base"}>タイプ</span>
            </span>
            <div className="border-t-2 border-dashed border-ink" />
            <span className="flex justify-between text-xs">
              <span>合計</span>
              <span className="shindan-blink">¥？？？</span>
            </span>
          </div>
          <svg width="100%" height="8" viewBox="0 0 200 8" preserveAspectRatio="none" className="block">
            <polygon points={ZIGZAG} fill="#ffffff" />
          </svg>
        </div>
      </div>
    </div>
  )
}

// 「結果はレシートで出てくる！」の丸いシール。ルビーの面の右下の角に、少し傾けて貼る（プリンターに重ねると文字が隠れるため）
export function ReceiptSticker({ className = "" }: { className?: string }) {
  return (
    <span
      className={`shindan-sticker z-20 flex aspect-square flex-col items-center justify-center rounded-full border-2 border-ink bg-yellow text-center font-bold leading-tight text-ink shadow-flat-sm ${className}`}
    >
      <span className="text-[12px]">結果は</span>
      <span className="text-[15px]">レシート</span>
      <span className="text-[12px]">で出てくる！</span>
    </span>
  )
}
