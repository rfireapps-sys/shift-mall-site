import { BIZ_UDGothic } from "next/font/google"
import { Reveal } from "@/components/reveal"

// レシートの等幅の文字。診断のページ（app/shindan/layout.tsx）と同じ書体
const receiptFont = BIZ_UDGothic({ subsets: ["latin"], weight: ["700"], variable: "--font-receipt" })

// トップの途中に置く、診断への案内のバナー。カード全体を1つのリンクにする（広告のバナーと同じく、どこを押しても開くため）。
// PCは、左に診断名、右にルビーの面と下端で切れたレシートを置く。スマホは、レシートの面を上、診断名とボタンを下にする（ボタンとルビーの面が隣り合わないため）。
// 文言は、診断のはじめの画面（app/shindan/quiz.tsx）と同じものを使う。
export function ShindanBanner() {
  return (
    <section aria-label="お金の使い方診断の案内" className={`${receiptFont.variable} px-6 pt-24 md:pt-36`}>
      <Reveal className="mx-auto max-w-2xl lg:max-w-[69rem]">
        <a
          href="/shindan"
          className="group grid overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-flat transition-transform hover:-translate-y-0.5 md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,28rem)]"
        >
          <div className="flex flex-col items-start gap-4 px-6 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12">
            <span className="rounded-md bg-yellow px-2.5 py-1 text-xs font-bold text-ink">3問の診断</span>
            <p className="font-heading text-[26px] font-bold leading-[1.38] text-ink md:text-[34px]">
              <span className="inline-block">休み方でバレる</span>
              <br />
              <span className="inline-block text-red">お金の使い方</span>
              <span className="inline-block">診断</span>
            </p>
            <p className="text-[15px] leading-[1.8] text-ink">
              1週間の休み方と、空想のお金の使い方から、あなたの選び方を読み解きます。
            </p>
            <span className="mt-2 inline-flex h-14 w-full items-center justify-between gap-6 rounded-[10px] bg-red px-5 text-[17px] font-bold text-white shadow-flat sm:w-auto">
              診断をはじめる
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          {/* ルビーの面に、下端で切れたレシート（診断のOGP画像と同じ見せ方） */}
          <div aria-hidden="true" className="order-first flex items-end justify-center bg-red px-6 pt-6 md:order-none md:items-stretch md:px-8 md:pt-10">
            <div className="-mb-px flex h-40 w-full max-w-[17rem] flex-col gap-3 bg-white px-5 pt-5 text-ink md:h-auto md:px-6 md:pt-6 lg:max-w-[19rem]">
              <div className="flex flex-col gap-0.5 font-[family-name:var(--font-receipt)] font-bold">
                <span className="text-[15px]">シフトモール</span>
                <span className="text-xs">お金の使い方診断</span>
              </div>
              <div className="border-t-2 border-dashed border-ink" />
              <div className="flex flex-col font-bold">
                <span className="font-[family-name:var(--font-receipt)] text-[13px]">あなたは</span>
                <span className="text-lg">どの派の</span>
                <span className="flex items-baseline text-red">
                  <span className="text-4xl leading-tight">？？？</span>
                  <span className="text-xl">タイプ</span>
                </span>
              </div>
            </div>
          </div>
        </a>
      </Reveal>
    </section>
  )
}
