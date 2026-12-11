import { BIZ_UDGothic } from "next/font/google"
import { Reveal } from "@/components/reveal"
import { BounceTitle, InView, ReceiptPrinter, ReceiptSticker } from "@/components/shindan-fun"

// レシートの等幅の文字。診断のページ（app/shindan/layout.tsx）と同じ書体
const receiptFont = BIZ_UDGothic({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-receipt" })

// 診断への案内のバナー。カード全体を1つのリンクにする（広告のバナーと同じく、どこを押しても開くため）。
// 2026/12/10 に作り直した（ユーザー指示：もっと楽しそうに、文はワクワクする言い方に、真ん中寄せに、結果がレシートで出てくることを見せる）。
// PCは、左に診断名、右にルビーの面とレシートのプリンター。スマホは、プリンターの面を上、診断名とボタンを下にする。
// 文言は、診断のはじめの画面（app/shindan/quiz.tsx）と同じものを使う。
// compact：コラムの最後に置く小さい版。同じ形を繰り返して、トップのバナーと同じものだと分かるようにする。
// ボタンは赤い塗りにせず、赤い文字の矢印リンクにする。すぐ上のアプリの案内のボタンより目立たせないため。
export function ShindanBanner({ compact = false }: { compact?: boolean }) {
  const card = (
    <InView>
      <a
        href="/shindan"
        className={`group grid overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-flat transition-transform hover:-translate-y-0.5 ${
          compact ? "sm:grid-cols-[1fr_minmax(0,15rem)]" : "md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,26rem)]"
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center text-center ${
            compact ? "gap-3 px-5 py-7 md:px-8" : "gap-5 px-6 py-9 md:px-10 md:py-12 lg:py-14"
          }`}
        >
          <BounceTitle className={compact ? "text-[26px] md:text-[30px]" : "text-[32px] md:text-[40px] lg:text-[46px]"} />
          <p className={`font-bold leading-[1.7] text-ink ${compact ? "text-[15px]" : "text-base md:text-lg"}`}>
            <span className="inline-block">たった3問に</span>
            <span className="inline-block">答えるだけで、</span>
            <br />
            <span className="inline-block">お金の使い方が</span>
            <span className={`inline-block text-red ${compact ? "text-lg" : "text-xl md:text-2xl"}`}>バレる？！</span>
          </p>
          {compact ? (
            <span className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-red underline decoration-2 underline-offset-4">
              診断してみる
              <Arrow />
            </span>
          ) : (
            <span className="mt-1 inline-flex h-14 w-full max-w-xs items-center justify-center gap-3 rounded-[10px] bg-red px-6 text-[17px] font-bold text-white shadow-flat transition-transform group-hover:scale-[1.03]">
              診断してみる
              <Arrow />
            </span>
          )}
        </div>

        {/* ルビーの面に、レシートのプリンター。レシートが少しずつ出てくる。シールは、スマホは右下、PCは左上（PCの右下は、キャンペーンの追従カードと重なるため） */}
        <div
          className={`relative order-first flex items-start justify-center bg-red ${
            compact ? "px-6 pb-6 pt-6 sm:order-none sm:pt-8" : "px-6 pb-8 pt-8 md:order-none md:items-center md:px-8 md:py-10"
          }`}
        >
          <ReceiptPrinter compact={compact} />
          <ReceiptSticker
            className={`absolute ${compact ? "bottom-3 right-3 h-[82px] w-[82px]" : "bottom-4 right-4 h-24 w-24 md:bottom-auto md:left-5 md:right-auto md:top-5 lg:h-[104px] lg:w-[104px]"}`}
          />
        </div>
      </a>
    </InView>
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
