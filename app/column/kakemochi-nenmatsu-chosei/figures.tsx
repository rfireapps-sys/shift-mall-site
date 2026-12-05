// 記事の図（2026/12/5）。画像にせずHTMLで描くのは、読み上げで中身を読めて、文言を直しやすくするため。
// 図は飾りにせず、文章だけでは追いにくい「流れ」「金額の差」「判断の順番」を見せる所にだけ使う
// （GPTの調査の資料⑥ Buljan 2018：図は理解度を上げないが読みやすさの評価を上げる。見本帖 web-mihoncho-3 PART5-09 インフォグラフィック）。
import type { ReactNode } from "react"
import { ArrowDown } from "lucide-react"

function Down() {
  return <ArrowDown className="mx-auto my-1 h-5 w-5 text-foreground/70" aria-hidden="true" />
}

function Step({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "red" | "muted" }) {
  const toneClass =
    tone === "red"
      ? "border-red bg-red text-white"
      : tone === "muted"
        ? "border-border bg-background text-foreground"
        : "border-ink bg-white text-foreground"
  return <div className={`rounded-lg border-2 px-2 py-2 text-center text-sm font-bold leading-snug text-balance [word-break:auto-phrase] md:text-base ${toneClass}`}>{children}</div>
}

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="rounded-lg border-2 border-ink bg-white p-4 shadow-flat md:p-6">
      <figcaption className="mb-4 font-heading text-sm font-bold text-foreground md:text-base">{caption}</figcaption>
      {children}
    </figure>
  )
}

// 図1：2つのバイトと年末調整の流れ
export function FlowFigure() {
  return (
    <Figure caption="図1　年末調整を受けるのは1か所だけ">
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <div>
          <Step>バイトA</Step>
          <Down />
          <Step>扶養控除等申告書を出す</Step>
          <Down />
          <Step tone="red">年末調整を受ける</Step>
        </div>
        <div>
          <Step>バイトB</Step>
          <Down />
          <Step tone="muted">申告書は出さない</Step>
          <Down />
          <Step tone="muted">年末調整されない</Step>
          <Down />
          <Step tone="muted">Bの給与とほかの所得が年20万円を超えたら、確定申告がいることがある（図3）</Step>
        </div>
      </div>
    </Figure>
  )
}

// 図2：甲欄と乙欄で、毎月引かれる所得税を比べる（令和8年分の月額表）
export function KouOtsuFigure() {
  return (
    <Figure caption="図2　月10万円の給与から引かれる所得税（2026年分）">
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <div className="rounded-lg border-2 border-ink p-3 md:p-4">
          <p className="text-sm font-bold text-foreground">申告書を出した方</p>
          <p className="text-xs text-muted-foreground md:text-sm">甲欄（扶養親族等0人）</p>
          <p className="mt-3 whitespace-nowrap font-heading text-2xl font-bold text-foreground md:text-4xl">0円</p>
        </div>
        <div className="rounded-lg border-2 border-red p-3 md:p-4">
          <p className="text-sm font-bold text-foreground">出していない方</p>
          <p className="text-xs text-muted-foreground md:text-sm">乙欄</p>
          <p className="mt-3 whitespace-nowrap font-heading text-2xl font-bold text-red md:text-4xl">3,063円</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground md:text-sm">
        社会保険料などを引いたあとの給与が月10万円で、月払いのとき。国税庁「給与所得の源泉徴収税額表（令和8年分）」の月額表から。
      </p>
    </Figure>
  )
}

function Branch({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1 inline-flex h-7 min-w-12 shrink-0 items-center justify-center rounded-md bg-yellow px-2 text-xs font-bold text-ink">
        {label}
      </span>
      <div className="flex-1">{children}</div>
    </div>
  )
}

function Question({ children }: { children: ReactNode }) {
  return <div className="rounded-lg border-2 border-ink bg-white p-3 text-sm font-bold leading-relaxed text-foreground md:text-base">{children}</div>
}

function Result({ children, need = false }: { children: ReactNode; need?: boolean }) {
  return (
    <div
      className={`rounded-lg border-2 p-3 text-sm leading-relaxed md:text-base ${need ? "border-red bg-red font-bold text-white" : "border-border bg-background text-foreground"}`}
    >
      {children}
    </div>
  )
}

// 図3：確定申告がいるかのチャート（国税庁 No.1900 の3号と、その(注)の150万円の条件）
export function KakuteiChart() {
  return (
    <Figure caption="図3　確定申告はいる？（2か所から給与をもらう人）">
      <div className="space-y-3">
        <Question>Q1　「年末調整を受けなかった給与」と「給与以外の所得」の合計は、年20万円を超える？</Question>
        <Branch label="いいえ">
          <Result>
            所得税の確定申告は原則いりません。引かれすぎた所得税は申告すると戻ることがあります。住民税の申告がいるかは、市区町村の案内で確かめます。
          </Result>
        </Branch>
        <Branch label="はい">
          <div className="space-y-3">
            <Question>
              Q2　2か所の給与の合計から、一部の所得控除を引いた金額が150万円以下で、給与以外の所得も20万円以下？
            </Question>
            <Branch label="はい">
              <Result>確定申告はいりません。申告すると、引かれた所得税が戻ることがあります。</Result>
            </Branch>
            <Branch label="いいえ">
              <Result need>確定申告がいることがあります。ただし、申告すると税金が戻る人には、申告の義務はありません。</Result>
            </Branch>
          </div>
        </Branch>
      </div>
      <p className="mt-4 text-xs text-muted-foreground md:text-sm">
        給与の全部から所得税が引かれている（源泉徴収されている）人向けのチャートです。Q2で引くのは社会保険料控除などで、雑損控除・医療費控除・寄附金控除・基礎控除は引きません。国税庁 No.1900 をもとに作りました。
      </p>
    </Figure>
  )
}
