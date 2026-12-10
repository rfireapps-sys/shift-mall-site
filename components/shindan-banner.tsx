import { BIZ_UDGothic } from "next/font/google"
import { Reveal } from "@/components/reveal"

// レシートの等幅の文字。診断のページ（app/shindan/layout.tsx）と同じ書体
const receiptFont = BIZ_UDGothic({ subsets: ["latin"], weight: ["700"], variable: "--font-receipt" })

// 診断への案内のバナー。カード全体を1つのリンクにする（広告のバナーと同じく、どこを押しても開くため）。
// PCは、左に診断名、右にルビーの面と下端で切れたレシートを置く。スマホは、レシートの面を上、診断名とボタンを下にする（ボタンとルビーの面が隣り合わないため）。
// 文言は、診断のはじめの画面（app/shindan/quiz.tsx）と同じものを使う。
// compact：コラムの最後に置く小さい版（2026/12/10）。同じ形を繰り返して、トップのバナーと同じものだと分かるようにする。
// ボタンは赤い塗りにせず、赤い文字の矢印リンクにする。すぐ上のアプリの案内のボタンより目立たせないため。
export function ShindanBanner({ compact = false }: { compact?: boolean }) {
  const card = (
    <a
      href="/shindan"
      className={`group grid overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-flat transition-transform hover:-translate-y-0.5 ${
        compact ? "sm:grid-cols-[1fr_minmax(0,14rem)]" : "md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,28rem)]"
      }`}
    >
      <div className={`flex flex-col items-start ${compact ? "gap-3 px-5 py-6 md:px-8 md:py-8" : "gap-4 px-6 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12"}`}>
        <span className="rounded-md bg-yellow px-2.5 py-1 text-xs font-bold text-ink">3問の診断</span>
        <p className={`font-heading font-bold leading-[1.38] text-ink ${compact ? "text-[22px] md:text-[26px]" : "text-[26px] md:text-[34px]"}`}>
          <span className="inline-block">休み方でバレる</span>
          <br />
          <span className="inline-block text-red">お金の使い方</span>
          <span className="inline-block">診断</span>
        </p>
        <p className={`leading-[1.8] text-ink ${compact ? "text-sm md:text-[15px]" : "text-[15px]"}`}>
          1週間の休み方と、空想のお金の使い方から、あなたの選び方を読み解きます。
        </p>
        {compact ? (
          <span className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-red underline decoration-2 underline-offset-4">
            診断をはじめる
            <Arrow />
          </span>
        ) : (
          <span className="mt-2 inline-flex h-14 w-full items-center justify-between gap-6 rounded-[10px] bg-red px-5 text-[17px] font-bold text-white shadow-flat sm:w-auto">
            診断をはじめる
            <Arrow />
          </span>
        )}
      </div>

      {/* ルビーの面に、下端で切れたレシート（診断のOGP画像と同じ見せ方） */}
      <div
        aria-hidden="true"
        className={`order-first flex items-end justify-center bg-red ${
          compact ? "px-6 pt-5 sm:order-none sm:items-stretch sm:px-5 sm:pt-8" : "px-6 pt-6 md:order-none md:items-stretch md:px-8 md:pt-10"
        }`}
      >
        <div
          className={`-mb-px flex w-full flex-col bg-white text-ink ${
            compact ? "h-[9.5rem] max-w-[15rem] gap-2 overflow-hidden px-4 pt-4 sm:h-auto" : "h-40 max-w-[17rem] gap-3 px-5 pt-5 md:h-auto md:px-6 md:pt-6 lg:max-w-[19rem]"
          }`}
        >
          <div className="flex flex-col gap-0.5 font-[family-name:var(--font-receipt)] font-bold">
            <span className={compact ? "text-[13px]" : "text-[15px]"}>シフトモール</span>
            <span className="text-xs">お金の使い方診断</span>
          </div>
          <div className="border-t-2 border-dashed border-ink" />
          <div className="flex flex-col font-bold">
            <span className="font-[family-name:var(--font-receipt)] text-[13px]">あなたは</span>
            <span className={compact ? "text-base" : "text-lg"}>どの派の</span>
            <span className="flex items-baseline text-red">
              <span className={`leading-tight ${compact ? "text-3xl" : "text-4xl"}`}>？？？</span>
              <span className={compact ? "text-lg" : "text-xl"}>タイプ</span>
            </span>
          </div>
        </div>
      </div>
    </a>
  )

  if (compact) {
    return (
      <section aria-label="お金の使い方診断の案内" className={`${receiptFont.variable} border-t border-border pt-10`}>
        {card}
      </section>
    )
  }

  return (
    <section aria-label="お金の使い方診断の案内" className={`${receiptFont.variable} px-6 pt-24 md:pt-36`}>
      <Reveal className="mx-auto max-w-2xl lg:max-w-[69rem]">{card}</Reveal>
    </section>
  )
}

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
