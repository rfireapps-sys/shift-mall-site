"use client"

// 結果の画面（仕様：docs/SPEC-shindan.md の 2）。見た目はキャンバスの Result のとおり。
// 静的に書き出すのは「訪れた人の表示」。sessionStorage にそのタイプの答えがあれば、「本人の表示」に切り替える。
import { useEffect, useState } from "react"
import Link from "next/link"
import { types, restDays } from "@/lib/shindan/data"
import { motifs, MOTIF_VIEWBOX } from "@/lib/shindan/motifs"
import { answerLabels, loadAnswers, restKey, type ShindanAnswers } from "@/lib/shindan/logic"
import { siteConfig, isReleased } from "@/lib/site-config"
import { ShareButton } from "./share-button"

const mono = "font-[family-name:var(--font-receipt)]"

// バーコード風の飾り（2026/12/9、ユーザー決定で残す）。キャンバスと同じ幅の並び
const BAR_WIDTHS = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2]
const ZIGZAG = (() => {
  const pts = ["0,0"]
  for (let x = 0; x <= 350; x += 10) pts.push(`${x},0`, `${x + 5},10`)
  pts.push("350,0")
  return pts.join(" ")
})()

// タイプごとの仮の金額。slug から決まるので、同じタイプなら誰が見ても同じ金額になる（1,980円〜9,980円の、80円で終わる値）
function fakePrice(slug: string) {
  let h = 0
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return 1980 + (h % 81) * 100
}

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`

function Dashed() {
  return <div className="border-t-2 border-dashed border-ink" />
}

function Label({ children }: { children: string }) {
  return <span className={`${mono} text-xs font-bold tracking-[0.08em] text-red`}>{children}</span>
}

export function Result({ slug }: { slug: string }) {
  const t = types[slug]
  const motif = motifs[slug]
  const [me, setMe] = useState<ShindanAnswers | null>(null)
  useEffect(() => setMe(loadAnswers(slug)), [slug])

  const rest = me ? restDays[restKey(me.restDays)] : null
  const items = [
    {
      q: me ? "休んだ日" : "休み方",
      a: rest?.label ?? "",
      axis: answerLabels.axisRest[t.rest],
    },
    { q: "締日の入金", a: answerLabels.use[t.use], axis: answerLabels.axisUse[t.use] },
    {
      q: "買うなら",
      a: `${answerLabels.forWhom[t.forWhom]}・${answerLabels.pick[t.pick]}`,
      axis: `${answerLabels.pick[t.pick] === "パッと" ? "パッと" : "じっくり"}／${t.forWhom === "self" ? "自分" : "誰か"}`,
    },
  ]
  const typeName = `${t.group}${t.person}タイプ`
  const price = fakePrice(slug)
  const tax = Math.floor((price * 10) / 110)

  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center gap-10">
      <div className="flex flex-col items-center gap-1.5 text-center">
        <Label>RESULT</Label>
        <h1 className="font-heading text-[22px] font-bold">{me ? "診断結果" : `${t.person}タイプの診断結果`}</h1>
      </div>

      <div className="flex w-full flex-col items-center gap-4">
        <div className="w-full max-w-[350px]">
          <div className={`${mono} flex flex-col gap-4 bg-white px-[22px] pb-[18px] pt-[26px]`}>
            <div className="flex items-baseline justify-between">
              <span className="text-[15px] font-bold">シフトモール</span>
              {me && <span className="text-xs">{me.date}</span>}
            </div>
            <div className="-mt-2.5 text-xs">お金の使い方診断</div>
            <Dashed />
            <div className="flex flex-col gap-1 font-heading">
              <span className={`${mono} text-xs`}>あなたは</span>
              <span className="text-base font-bold">{t.group}</span>
              <span className="text-[28px] font-bold leading-[1.3] text-red">{t.person}タイプ</span>
            </div>
            <div className="flex items-end gap-3.5">
              <svg
                width="132"
                height="96"
                viewBox={MOTIF_VIEWBOX}
                role="img"
                aria-label={`${motif.name}の絵（${t.person}のモチーフ）`}
                dangerouslySetInnerHTML={{ __html: motif.svg }}
              />
              <span className="text-xs leading-[1.6]">
                モチーフ
                <br />
                {motif.name}
              </span>
            </div>
            <Dashed />
            <div className="flex flex-col gap-3 text-[13px]">
              {items.map((it) => (
                <div key={it.q} className="flex flex-col gap-[3px]">
                  <div className="flex justify-between gap-2">
                    <span>{it.q}</span>
                    <span className="font-bold">{it.a}</span>
                  </div>
                  <div className="flex justify-end font-bold text-red">→ {it.axis}</div>
                </div>
              ))}
            </div>
            {rest && (
              <>
                <Dashed />
                <p className="font-body text-[13px] leading-[1.85] [word-break:auto-phrase]">{rest.text}</p>
              </>
            )}
            <Dashed />
            {/* 仮の金額（2026/12/10、ユーザー指示。「お預かり金額 聞いていません」をやめて、レシートらしい合計にした）。
                タイプごとに決まった値で、答えた人の金額ではない。払うのは空想のお金 */}
            <div className="flex flex-col gap-1 text-[13px]">
              <div className="flex justify-between">
                <span>小計（{t.person}タイプ）</span>
                <span>{yen(price)}</span>
              </div>
              <div className="flex justify-between">
                <span>（内消費税10%）</span>
                <span>{yen(tax)}</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between font-bold">
                <span className="text-[15px]">合計</span>
                <span className="text-xl">{yen(price)}</span>
              </div>
              <div className="flex justify-between">
                <span>お支払い</span>
                <span>空想のお金</span>
              </div>
            </div>
            <div className="mt-1 flex flex-col gap-1.5">
              <div className="flex h-[34px] items-stretch gap-0.5" aria-hidden="true">
                {BAR_WIDTHS.map((w, i) => (
                  <div key={i} style={{ width: w, marginRight: i % 3, background: i % 2 === 0 ? "#111418" : "#ffffff" }} />
                ))}
              </div>
              <span className="text-xs">shift-mall.com/shindan</span>
            </div>
          </div>
          <svg width="100%" height="10" viewBox="0 0 350 10" preserveAspectRatio="none" aria-hidden="true" className="block">
            <polygon points={ZIGZAG} fill="#ffffff" />
          </svg>
        </div>

        <div className="w-full max-w-[350px]">
          {me ? (
            <ShareButton slug={slug} typeName={typeName} />
          ) : (
            <Link
              href="/shindan"
              className="flex h-14 items-center justify-center gap-3 rounded-[10px] bg-red px-5 text-[17px] font-bold text-white shadow-flat transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9e0101] hover:shadow-flat-lg"
            >
              自分も診断する
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      {/* この人はだれ？（2026/12/10、ユーザー指示：Z世代には誰か分かりにくいため）。お札の情報は lib/shindan/data.ts の bill・who */}
      <section className="flex w-full max-w-[350px] flex-col items-center gap-2 rounded-xl border-2 border-ink bg-white px-5 py-5 text-center shadow-flat">
        <span className="rounded-md bg-yellow px-2.5 py-1 text-xs font-bold text-ink">この人はだれ？</span>
        <h2 className="mt-1 font-heading text-[22px] font-bold">{t.person}</h2>
        <p className="font-bold text-red">{t.bill}の人</p>
        <p className="text-sm leading-[1.8] [word-break:auto-phrase]">{t.who}。</p>
        <a
          href={`https://ja.wikipedia.org/wiki/${encodeURIComponent(t.person)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-1 text-sm font-bold text-red underline decoration-2 underline-offset-4 hover:text-[#9e0101]"
        >
          もっと知る（Wikipedia）
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
          </svg>
          <span className="sr-only">（新しいタブで開きます）</span>
        </a>
        <p className="text-xs leading-[1.7] text-[#3f444c]">出典：日本銀行金融研究所 貨幣博物館「日本銀行券の肖像」</p>
      </section>

      <section className="flex w-full flex-col items-center gap-3.5">
        <Label>READING</Label>
        <h2 className="text-center font-heading text-[21px] font-bold">この選び方から見えること</h2>
        <p className="leading-[1.9] [word-break:auto-phrase]">{t.tendency}</p>
      </section>

      <section className="flex w-full flex-col items-center gap-3.5">
        <Label>EPISODE</Label>
        <h2 className="text-center font-heading text-[21px] font-bold">
          <span className="inline-block">{t.person}の</span>
          <span className="inline-block">エピソード</span>
        </h2>
        <p className="leading-[1.9] [word-break:auto-phrase]">{t.episode}</p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="rounded-md bg-yellow px-2 py-1 text-xs font-bold text-ink">諸説あり</span>
          <span className="text-[13px] text-[#3f444c]">出典：{t.source}</span>
        </div>
      </section>

      <section className="flex w-full flex-col gap-[18px] rounded-xl border-2 border-ink bg-white px-5 py-[22px]">
        <p className="leading-[1.9] [word-break:auto-phrase]">{t.closing}</p>
        {/* 配信前は公式LINE、配信後はGoogle Play（仕様 5。isReleased で自動で切り替える）。見た目は CampaignButton と同じ白地・ルビーの枠・ピンクの影で、キャンバスの大きさに合わせた */}
        <a
          href={isReleased ? siteConfig.playUrl : siteConfig.lineUrl}
          className="flex min-h-14 items-center justify-between gap-3 rounded-[10px] border-[3px] border-red bg-white px-[18px] py-2.5 text-base font-bold leading-normal text-red shadow-[5px_5px_0_#FE6965]"
        >
          {isReleased ? "Google Playで入手する" : "公式LINEで配信のお知らせを受け取る"}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </section>

      <div className="flex w-full flex-col items-center gap-3.5">
        <p className="text-[13px] leading-[1.8] text-[#3f444c]">
          ※心理学の考え方をヒントにした、遊びの診断です。結果は、あなたの性格を決めるものではありません。
          <br />
          ※答えはブラウザの中だけで使い、どこにも送っていません。
        </p>
        {me && (
          <Link href="/shindan" className="flex min-h-11 items-center text-[15px] font-bold text-red">
            もう一度診断する
          </Link>
        )}
      </div>
    </div>
  )
}
