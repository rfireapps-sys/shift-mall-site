import { DotGothic16 } from "next/font/google"
import { Reveal } from "@/components/reveal"

// ゲームの画面と同じドットの書体。このバナーでだけ読む（日本語の字は、使う分だけ分けて読み込まれる）
const dotFont = DotGothic16({ weight: "400", subsets: ["latin"], preload: false, variable: "--font-dot" })

// ミニゲーム「レジピタ!!」（/regipita/）への案内のバナー。2026/12/17。
// 診断のバナー（components/shindan-banner.tsx）と同じく、カード全体を1つのリンクにして、置き場所も診断のすぐ下にする（遊べるものを1か所にまとめるため）。
// 右（スマホは上）の紺の面は、ゲームの画面の色と、値段の箱（白い箱に黒の数字）をそのまま使う。開いたときの画面と同じだと分かるようにするため。
// ボタンは診断と同じく赤い文字の矢印リンクにする。トップで赤い塗りのボタンが続かないようにするため。
export function RegipitaBanner() {
  return (
    <section id="game" aria-label="ミニゲーム「レジピタ!!」の案内" className={`${dotFont.variable} scroll-mt-20 px-6 pt-16 md:pt-24`}>
      <Reveal className="mx-auto max-w-2xl lg:max-w-[69rem]">
        <a
          href="/regipita/"
          className="group grid overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-flat transition-transform hover:-translate-y-0.5 md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,26rem)]"
        >
          <div className="flex flex-col items-start justify-center gap-4 px-6 py-8 md:px-10 md:py-12">
            <p className="text-xs font-bold tracking-[0.2em] text-red">MINI GAME</p>
            <h2 className="text-2xl font-bold leading-snug text-ink md:text-3xl">
              <span className="inline-block">ちょうど1000円、</span>
              <span className="inline-block">ぴったり出せる？</span>
            </h2>
            <p className="text-base leading-[1.8] text-ink">
              流れてくる商品をタップして、合計をちょうど1000円にするゲームです。1回60秒。毎日ちがう並びで、全員のランキングに挑戦できます。
            </p>
            <span className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-red underline decoration-2 underline-offset-4">
              あそんでみる
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          {/* ゲームの画面の見本。飾りなので読み上げない */}
          <div aria-hidden="true" className="order-first flex flex-col items-center justify-center gap-5 bg-[#0d0b1e] px-6 py-9 md:order-none md:py-10" style={{ fontFamily: "var(--font-dot), monospace" }}>
            <p className="text-[40px] leading-none text-[#ffd84a] md:text-[46px]" style={{ textShadow: "3px 3px 0 #ff4a4a" }}>
              レジピタ!!
            </p>
            <div className="flex items-center gap-2 text-xl text-[#f2f0e6]">
              <span className="bg-white px-2 py-1 leading-none text-ink">370</span>
              <span>+</span>
              <span className="bg-white px-2 py-1 leading-none text-ink">630</span>
              <span>=</span>
              <span className="text-[#5cff7a]">1000</span>
            </div>
          </div>
        </a>
      </Reveal>
    </section>
  )
}
