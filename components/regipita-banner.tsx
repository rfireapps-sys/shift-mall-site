import { DotGothic16 } from "next/font/google"
import { Reveal } from "@/components/reveal"
import { InView } from "@/components/shindan-fun"

// ゲームの画面と同じドットの書体。このバナーでだけ読む（日本語の字は、使う分だけ分けて読み込まれる）
const dotFont = DotGothic16({ weight: "400", subsets: ["latin"], preload: false, variable: "--font-dot" })

// 帯に流す値段。2つずつ足すと1000円になる組を並べる（370+630、180+820、450+550、260+740）
const BELT = [370, 820, 450, 630, 180, 740, 550, 260]

// ミニゲーム「レジピタ!!」（/regipita/）への案内のバナー。2026/12/17。ヘッダーの「ゲーム」は、ここ（#game）までスクロールする。
// 診断のバナー（components/shindan-banner.tsx）と同じく、カード全体を1つのリンクにして、置き場所も診断のすぐ下にする（遊べるものを1か所にまとめるため）。
// 右（スマホは上）の紺の面は、ゲームの画面の色と、値段の箱（白い箱に黒の数字）をそのまま使う。開いたときの画面と同じだと分かるようにするため。
// 見出しと最後の赤い一文は、ユーザーの文言（2026/12/17）。
// 動き（app/globals.css の regipita-*）：値段の箱が帯のように流れ続け、レジの表示が 0000 → 0370 → 1000 と進んで「PITTARI!」が出る。遊び方を、読まずに見て分かるようにするため（2026/12/17、ユーザー指示「もうちょっと遊んでいい」）。
// ボタンは診断と同じく赤い文字の矢印リンクにする。トップで赤い塗りのボタンが続かないようにするため。
export function RegipitaBanner() {
  return (
    <section id="game" aria-label="ミニゲーム「レジピタ!!」の案内" className={`${dotFont.variable} scroll-mt-20 px-6 pt-16 md:pt-24`}>
      <Reveal className="mx-auto max-w-2xl lg:max-w-[69rem]">
        <InView>
          <a
            href="/regipita/"
            className="group grid overflow-hidden rounded-[10px] border-2 border-ink bg-white shadow-flat transition-transform hover:-translate-y-0.5 md:grid-cols-[1fr_minmax(0,22rem)] lg:grid-cols-[1fr_minmax(0,26rem)]"
          >
            <div className="flex flex-col items-start justify-center gap-4 px-6 py-8 md:px-10 md:py-12">
              <p className="text-xs font-bold tracking-[0.2em] text-red">MINI GAME</p>
              <h2 className="text-2xl font-bold leading-snug text-ink md:text-3xl">
                <span className="inline-block">1000円ぴったりを</span>
                <span className="inline-block">目指せ！</span>
                <span className="inline-block">レジピタ！</span>
              </h2>
              <p className="text-base leading-[1.8] text-ink">
                流れてくる商品をタップして、合計をちょうど1000円にします。少しでも超えたら、やり直し。1回60秒で、毎日ちがう並びが出てきます。<span className="mt-1 block font-bold text-red">ランキング1位を取るのは誰だ？！</span>
              </p>
              <span className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-red underline decoration-2 underline-offset-4">
                レジに立ってみる
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>

            {/* ゲームの画面の見本。飾りなので読み上げない */}
            <div
              aria-hidden="true"
              className="order-first flex flex-col items-center justify-center gap-5 overflow-hidden bg-[#0d0b1e] py-8 md:order-none md:py-10"
              style={{ fontFamily: "var(--font-dot), monospace" }}
            >
              <p className="text-[40px] leading-none text-[#ffd84a] md:text-[46px]" style={{ textShadow: "3px 3px 0 #ff4a4a" }}>
                レジピタ!!
              </p>

              {/* レジの帯：同じ並びを2回つなげて、半分動いたら最初に戻す */}
              <div className="w-full overflow-hidden border-y-4 border-dotted border-[#2a2747] py-3">
                <div className="regipita-belt flex w-max">
                  {[...BELT, ...BELT].map((v, i) => (
                    <span key={i} className="mr-4 bg-white px-2 py-1 text-xl leading-none text-ink">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              {/* レジの表示 */}
              <div className="relative flex items-baseline gap-3 text-[#f2f0e6]">
                <span className="text-sm text-[#6b6890]">TOTAL</span>
                <span className="relative inline-block w-[4.2ch] text-3xl text-[#5cff7a]">
                  <span className="regipita-lcd-1 absolute inset-0">0000</span>
                  <span className="regipita-lcd-2 absolute inset-0">0370</span>
                  <span className="regipita-lcd-3">1000</span>
                </span>
                <span className="regipita-pittari absolute -right-24 -top-3 text-xl text-[#ffd84a]" style={{ textShadow: "2px 2px 0 #ff4a4a" }}>
                  PITTARI!
                </span>
              </div>
            </div>
          </a>
        </InView>
      </Reveal>
    </section>
  )
}
