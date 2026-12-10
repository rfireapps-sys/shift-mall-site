"use client"

// はじめの画面と3問（仕様：docs/SPEC-shindan.md）。見た目はキャンバス（slug bf7a9e62…）の Main・Q1・Q2・Q3 がもと。
// 2026/12/10 に、はじめの画面・設問の文・真ん中寄せを、ユーザーの指示で変えた（キャンバスとは違う）。
// 答えはURLに入れず、sessionStorage に置いてから結果のページ（/shindan/<タイプ>）へ移る。
import { useState } from "react"
import { useRouter } from "next/navigation"
import { WEEKDAYS, type ForWhom, type PickStyle, type UseStyle } from "@/lib/shindan/data"
import { findType, saveAnswers, todayLabel } from "@/lib/shindan/logic"
import { BounceTitle, InView, ReceiptPrinter, ReceiptSticker } from "@/components/shindan-fun"

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={2.4} aria-hidden="true" className="transition-transform group-hover:translate-x-1">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

// カーソルを合わせると、手の形になり、少し浮いて影が伸びる（押せると分かるよう。2026/12/10、ユーザー指示）
function PrimaryButton({ children, onClick, disabled, size = "md" }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; size?: "md" | "lg" }) {
  if (disabled) {
    return (
      <div aria-disabled="true" className="flex h-14 w-full items-center justify-center rounded-[10px] bg-[#d5d8de] px-5 text-base font-bold text-[#3f444c]">
        {children}
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full cursor-pointer items-center justify-center gap-3 rounded-[10px] bg-red px-5 font-bold text-white shadow-flat transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9e0101] hover:shadow-flat-lg active:translate-x-0 active:translate-y-0 active:shadow-flat-sm ${
        size === "lg" ? "h-[68px] text-xl" : "h-14 text-[17px]"
      }`}
    >
      {children}
      <Arrow />
    </button>
  )
}

function StepHeader({ step, onBack }: { step: 1 | 2 | 3; onBack: () => void }) {
  return (
    <>
      <div className="flex h-11 items-center justify-between">
        <button type="button" onClick={onBack} className="flex h-11 cursor-pointer items-center gap-1 text-sm text-foreground hover:text-red">
          <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2.2} aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          戻る
        </button>
        <span className="font-[family-name:var(--font-receipt)] text-sm font-bold">{step} / 3</span>
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <div key={i} className={`h-1.5 rounded-[3px] ${i <= step ? "bg-red" : "bg-[#d5d8de]"}`} />
        ))}
      </div>
      <span className="mt-9 block text-center font-[family-name:var(--font-receipt)] text-xs font-bold tracking-[0.08em] text-red">Q{step}</span>
    </>
  )
}

const selectedBox = "border-[3px] border-red shadow-[5px_5px_0_#FE6965]"
const plainBox = "border-2 border-ink hover:-translate-y-0.5 hover:shadow-flat"

export function Quiz() {
  const router = useRouter()
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0)
  const [days, setDays] = useState<number[]>([])
  const [use, setUse] = useState<UseStyle | null>(null)
  const [choice, setChoice] = useState<{ pick: PickStyle; forWhom: ForWhom } | null>(null)

  const go = (s: 0 | 1 | 2 | 3) => {
    setStep(s)
    window.scrollTo(0, 0)
  }

  const toggleDay = (i: number) => {
    setDays((cur) => (cur.includes(i) ? cur.filter((d) => d !== i) : cur.length < 3 ? [...cur, i].sort((a, b) => a - b) : cur))
  }

  const finish = () => {
    if (!use || !choice || days.length !== 3) return
    const slug = findType(days, use, choice.pick, choice.forWhom)
    saveAnswers({ slug, restDays: days, use, pick: choice.pick, forWhom: choice.forWhom, date: todayLabel() })
    router.push(`/shindan/${slug}`)
  }

  // はじめの画面（2026/12/10 に作り直した。ユーザー指示：楽しそうなLPに、文は硬くしない、真ん中寄せ）。
  // トップのバナー（components/shindan-banner.tsx）と同じ部品を使い、バナーから来た人が同じものだと分かるようにする。
  // はじめの画面をなくして1問目から始める案もあったが、SNSのシェアから /shindan に直接来た人の入口が要るので残した。
  if (step === 0) {
    return (
      <InView className="mx-auto flex max-w-md flex-col items-center gap-7 text-center">
        <BounceTitle as="h1" className="text-[36px] md:text-[44px]" />
        <p className="text-lg font-bold leading-[1.7]">
          <span className="inline-block">たった3問に</span>
          <span className="inline-block">答えるだけで、</span>
          <br />
          <span className="inline-block">お金の使い方が</span>
          <span className="inline-block text-2xl text-red">バレる？！</span>
        </p>

        <div className="relative flex w-full justify-center rounded-xl border-2 border-ink bg-red px-6 pb-8 pt-8 shadow-flat">
          <ReceiptPrinter />
          <ReceiptSticker className="absolute -bottom-5 -right-3 h-24 w-24" />
        </div>

        <div className="flex w-full flex-col items-center gap-3">
          <PrimaryButton onClick={() => go(1)} size="lg">
            診断してみる
          </PrimaryButton>
          <p className="text-[13px] leading-[1.7] text-[#3f444c]">
            <span className="inline-block">データを収集するものではありません。</span>
            <br />
            <span className="inline-block">心理学の考え方をヒントにした、</span>
            <span className="inline-block">遊びの診断です。</span>
          </p>
        </div>
      </InView>
    )
  }

  if (step === 1) {
    const n = days.length
    return (
      <div className="mx-auto flex max-w-md flex-col">
        <StepHeader step={1} onBack={() => go(0)} />
        <h1 className="mt-4 text-center font-heading text-2xl font-bold leading-normal">
          <span className="inline-block">1週間のうち</span>
          <span className="inline-block"><span className="text-red">3日休める</span>としたら</span>
          <span className="inline-block">どこを休む？</span>
        </h1>
        <p className="mt-4 text-center text-sm leading-[1.75]"><span className="inline-block">休みたい曜日をタップします。</span><span className="inline-block">残りの4日は働く日です。</span></p>
        <div className="mt-7 grid grid-cols-7 gap-1.5">
          {WEEKDAYS.map((label, i) => {
            const on = days.includes(i)
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => toggleDay(i)}
                className={`flex h-[92px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border-2 transition-transform hover:-translate-y-0.5 ${
                  on ? "border-red bg-red text-white shadow-flat-sm" : "border-ink bg-white text-ink"
                }`}
              >
                <span className="text-[19px] font-bold">{label}</span>
                <span className="text-xs font-bold">{on ? "休み" : "働く"}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-4 flex items-center justify-between px-0.5 text-sm" aria-live="polite">
          <span>
            休み <strong className="font-[family-name:var(--font-receipt)] text-lg text-red">{n}</strong> / 3日
          </span>
          <span>働く日 {7 - n}日</span>
        </div>
        {n === 3 && <p className="mt-4 text-center text-[13px] leading-[1.7] text-[#3f444c]">選び直すときは、休みの日をもう一度タップして外します。</p>}
        <div className="mt-10">
          <PrimaryButton onClick={() => go(2)} disabled={n !== 3}>
            {n === 3 ? "次へ" : `あと${3 - n}日選ぶと、次へ進めます`}
          </PrimaryButton>
        </div>
      </div>
    )
  }

  // 2問目は、選択肢ごとに色を付ける（はじめの画面のにぎやかさから急に冷めないよう。2026/12/10、ユーザー指示）
  if (step === 2) {
    const opts: { id: UseStyle; label: string; sub: string; tile: string; icon: React.ReactNode }[] = [
      {
        id: "now",
        label: "すぐ使う！",
        sub: "入ったその日に、空想通販をのぞきに行く",
        tile: "bg-yellow",
        icon: (
          <>
            <path d="M5 8h14l-1 12H6L5 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            <path d="M19 2v3M17.5 3.5h3" />
          </>
        ),
      },
      {
        id: "save",
        label: "取っておく",
        sub: "しばらくお財布に置いて、使う日を決める",
        tile: "bg-[#FE6965]",
        icon: (
          <>
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M4 9l8 4 8-4" />
            <circle cx="12" cy="15.5" r="1.6" />
          </>
        ),
      },
    ]
    return (
      <div className="mx-auto flex max-w-md flex-col">
        <StepHeader step={2} onBack={() => go(1)} />
        <h1 className="mt-4 text-center font-heading text-2xl font-bold leading-normal">
          <span className="inline-block text-red">いくらでも使っていい</span>
          <span className="inline-block">空想のお金が</span>
          <span className="inline-block">入りました！</span>
          <span className="inline-block">どうする？</span>
        </h1>
        <div className="mt-7 flex flex-col gap-4">
          {opts.map((o) => {
            const on = use === o.id
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => setUse(o.id)}
                className={`flex min-h-[104px] w-full cursor-pointer items-center gap-4 rounded-xl bg-white p-[18px] transition-all text-left text-ink ${on ? selectedBox : plainBox}`}
              >
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] border-2 border-ink ${o.tile}`}>
                  <svg width="32" height="32" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
                    {o.icon}
                  </svg>
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-[19px] font-bold">{o.label}</span>
                  <span className="text-[13px] leading-relaxed [word-break:auto-phrase]">{o.sub}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-10">
          <PrimaryButton onClick={() => go(3)} disabled={!use}>
            {use ? "次へ" : "どちらかを選ぶと、次へ進めます"}
          </PrimaryButton>
        </div>
      </div>
    )
  }

  const opts: { forWhom: ForWhom; pick: PickStyle; who: string[]; how: string }[] = [
    // 文は、話すときの言い方に寄せた（2026/12/10、ユーザー指示：硬くてAIっぽいため）
    { forWhom: "self", pick: "quick", who: ["自分のものを"], how: "ひとめぼれで即買い！" },
    { forWhom: "self", pick: "careful", who: ["自分のものを"], how: "とことん比べて選ぶ" },
    { forWhom: "others", pick: "quick", who: ["誰かへの", "プレゼントを"], how: "ピンときたら即決！" },
    { forWhom: "others", pick: "careful", who: ["誰かへの", "プレゼントを"], how: "とことん比べて選ぶ" },
  ]
  return (
    <div className="mx-auto flex max-w-md flex-col">
      <StepHeader step={3} onBack={() => go(2)} />
      <h1 className="mt-4 text-center font-heading text-2xl font-bold leading-normal">
        <span className="inline-block">空想のお金は</span>
        <span className="inline-block text-red">どう使いたい？</span>
      </h1>
      <div className="mt-7 grid grid-cols-2 gap-3.5">
        {opts.map((o) => {
          const on = choice?.pick === o.pick && choice?.forWhom === o.forWhom
          return (
            <button
              key={`${o.forWhom}-${o.pick}`}
              type="button"
              aria-pressed={on}
              onClick={() => setChoice({ pick: o.pick, forWhom: o.forWhom })}
              className={`flex min-h-[168px] cursor-pointer flex-col items-start justify-between gap-3.5 rounded-xl bg-white p-4 transition-all text-left text-ink ${on ? selectedBox : plainBox}`}
            >
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-background">
                  <svg width="26" height="26" viewBox="0 0 24 24" {...stroke}>
                    {o.forWhom === "self" ? (
                      <>
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                      </>
                    ) : (
                      <>
                        <rect x="3" y="9" width="18" height="12" rx="1.5" />
                        <path d="M3 13h18M12 9v12" />
                        <path d="M12 9c-1.5-3-5-4-5-1.5S10 9 12 9zM12 9c1.5-3 5-4 5-1.5S14 9 12 9z" />
                      </>
                    )}
                  </svg>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-yellow">
                  <svg width="26" height="26" viewBox="0 0 24 24" {...stroke}>
                    {o.pick === "quick" ? (
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    ) : (
                      <>
                        <circle cx="10.5" cy="10.5" r="6.5" />
                        <path d="M15.5 15.5L21 21" />
                      </>
                    )}
                  </svg>
                </span>
              </span>
              <span className="flex flex-col gap-0.5 leading-[1.5]">
                <span className="text-[13px] font-bold">
                  {o.who.map((w) => (
                    <span key={w} className="inline-block">
                      {w}
                    </span>
                  ))}
                </span>
                <span className="text-[17px] font-bold text-red">{o.how}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-10">
        <PrimaryButton onClick={finish} disabled={!choice}>
          {choice ? "結果を見る" : "どれかを選ぶと、結果を見られます"}
        </PrimaryButton>
      </div>
    </div>
  )
}
