// コラム4本目（2026/12/20作成）。火曜にツイートする「物語から始める」シリーズの1本目。
// 税金・社会保険の記事ではないので、社労士の立場のレビューは通していない（ユーザー決定）。
// 根拠は、東京歯科大学の資料・同窓会報401号（血脇守之助の著作の引用）・福島民友の連載・記念会と内閣府の年表。
// 2026/12/21、ユーザー指示で、報告書のような書き方を物語の流れに書き直した（お手本はオモコロ・ねとらぼなど。事実は資料にあるものだけで、会話や気持ちは作っていない）。
// 2026/12/21、GPTのレビュー（58点）を受けて、冒頭・見出しの順番・300円が2回出る図・血脇との関係・実用パートの位置を直した（ユーザー指示で、指摘をそのまま受け入れた）。
// 2026/12/22、GPTの再レビューを受けて、冒頭・引用・金額のカード・年表・まとめ・出典の分け方を直し、途中のアプリ紹介を外した（ユーザー指示）。
// 2026/12/22、GPTの3回目のレビューを受けて、題名・冒頭・引用の前の一文・金額の比較の年代・結びを直した（ユーザー指示）。
// 2026/12/22、GPTの4回目のレビューを受けて、「大半」への言い換え・冒頭・初任給の比較（2026年1月の値）・月給の出典を直した（ユーザー指示）。
// 神風楼は資料で「料亭」と「貸座敷」が食い違うので、店の種類は書かない。「翌日」も裏が取れないので入れない。
// 2026/12/23、GPTの6回目のレビューを受けて、引用の出典（同窓会報は『血脇守之助傳』の文として引いていない）・3つの比較の表し方・戦前基準指数・賞金の使い道などを直した（ユーザー指示）。
// 2026/12/23、GPTの再レビューを受けて、引用の出典を『婦人之友』の寄稿に直した（401号の2ページ目の「再び血脇先生の著によると」の「著」は、1ページ目の寄稿を指す。原誌は未確認なので「再引用」と書く。ユーザー指示）。
// 賞金を血脇に預けた記述は、GPTは確認できないとしたが、福島民友「血脇守之助（３）」の本文にあることを確かめたので残した。
// 2026/12/23、GPTの8回目のレビューを受けて、比較のまとめに月給の7.5か月分を入れ、甲板の切符の話に出典リンクを付けた（ユーザー指示）。
// 新しい資料が見つかったら見直す。
import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  ColumnH3,
  EndCta,
  Quote,
  Timeline,
  Toc,
  columnAfterTitle,
  columnArticleClass,
  columnBeforeTitle,
  Em,
  StatCards,
} from "@/components/column-parts"
import { ChevronDown } from "lucide-react"
import { columnMetadata, findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"
import { TravelMoneyFigure } from "./figures"

const SLUG = "noguchi-hideyo-shakkin"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const sourceGroups = [
  { title: "大学・記念会の資料", items: [
  { label: "東京歯科大学「野口英世の生涯」", href: "https://www.tdc.ac.jp/noguchi/life.html" },
  { label: "東京歯科大学同窓会報401号（血脇守之助の著作を引用）", href: "https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/" },
  { label: "同じ号の2ページ目", href: "https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/2/" },
  { label: "野口英世記念会の年表", href: "https://www.noguchihideyo.or.jp/sp/person/history.html" },
  ] },
  { title: "日本銀行・内閣府・県・図書館の資料", items: [
  { label: "新居浜市立図書館「値段史年表」（1900年ごろの初任給）", href: "https://lib.city.niihama.lg.jp/wp-content/uploads/2024/01/59eeb11f67108dd290d7abbce4b38541.pdf" },
  { label: "日本銀行 貨幣博物館「江戸時代の1両は今のいくら？」（比べるモノで金額が変わる例）", href: "https://www.imes.boj.or.jp/cm/history/historyfaq/mod/1ryou.pdf" },
  { label: "日本銀行「教えて！にちぎん」の企業物価指数の表（明治34年と2025年の戦前基準指数）", href: "https://www.boj.or.jp/about/education/oshiete/history/j12.htm" },
  { label: "愛媛県教育委員会「勤務条件/待遇」（令和8年1月1日現在の初任給）", href: "https://ehime-education.jp/conditions/" },
  { label: "内閣府 野口英世アフリカ賞の年表", href: "https://www.cao.go.jp/noguchisho/about/chronological.html" },
  ] },
  { title: "論文", items: [
  { label: "中村澄夫「野口英世の横浜海港検疫所赴任の時期を特定」『日本医史学雑誌』52巻3号、2006年（月給40円を記した野口の手紙）", href: "https://noguchihideyo-yokohama.org/wp-content/uploads/2022/07/sumio-nakamura-nippon-ishigaku-zassi-2006-523-465-467.pdf" },
  ] },
  { title: "新聞の連載", items: [
  { label: "福島民友の連載「血脇守之助（３）」", href: "https://www.minyu-net.com/serial/isei/isei12.html" },
  { label: "福島民友の連載「北里柴三郎（２）」", href: "https://www.minyu-net.com/serial/isei/isei15.html" },
  { label: "福島民友の連載「八子弥寿平」", href: "https://www.minyu-net.com/serial/isei/isei22.html" },
  ] },
]

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "utage", label: "渡米費の大半を使ってしまった" },
    { id: "koriga", label: "血脇が頼ったのは、高利貸しだった" },
    { id: "shinkoku", label: "実は、清国行きの旅費も大半を使っていた" },
    { id: "ima", label: "300円は、今ならいくら？" },
    { id: "on", label: "二人のその後" },
    { id: "matome", label: "分かることと、分からないこと" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={
        <>
          {columnBeforeTitle(c)}
          <p className="text-sm font-bold text-red">物語から始めるお金の話 #01</p>
        </>
      }
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p className="text-lg font-bold text-foreground">渡米まで、あと数日。野口英世は横浜の神風楼で、友人たちと送別の宴を開きました。</p>
      <p>ところが、その一夜で、用意していた渡米費300円の大半を使ってしまいます。1900年12月のことでした。</p>
      <p>恩人の血脇守之助（歯科医）は、高利貸しから新たに<Em>300円</Em>を借りることになります。</p>
      <p>その300円は、今の金額にするとどれほどでしょうか。実は、何と比べるかで答えが大きく変わります。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="utage">渡米費の大半を使ってしまった</ColumnH2>
        <p>最初の渡米費として用意されたのは、300円でした。<SourceLink href="https://www.tdc.ac.jp/noguchi/life.html">東京歯科大学の資料</SourceLink>によると、血脇のつてで用立ててもらったお金です。血脇は、野口が上京してから、暮らしと勉強を支えてきた人でした。</p>
        <p>宴でいくら使い、いくら残ったのかまでは、資料から分かりません。</p>
        <TravelMoneyFigure />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="koriga">血脇が頼ったのは、高利貸しだった</ColumnH2>
        <p>出航が迫るなか、血脇は高利貸しから、新たに300円を借りて渡航費に充てました。高利貸しとは、高い利息でお金を貸す業者のことです。</p>
        <p>血脇は後年、このときの借金について、こう振り返っています。</p>
        <Quote source={<>血脇守之助「子供のための新偉人傳 野口英世」（『婦人之友』1937年9月号）。<SourceLink href="https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/2/">東京歯科大学同窓会報401号</SourceLink>から再引用</>}>
          「……生れて始めて高利貸から三百圓の借金をして彼の渡米費にした」
        </Quote>
        <p>いまの言葉にすると、「生まれて初めて高利貸しから300円を借りて、野口の渡米費にした」という意味です。</p>
        <p>1900年12月5日。野口は横浜から、亜米利加丸に乗りました。出航の日、血脇が甲板で切符を手渡したと伝えられています（<SourceLink href="https://www.tdc.ac.jp/noguchi/life.html">東京歯科大学「野口英世の生涯」</SourceLink>）。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="shinkoku">実は、清国行きの旅費も大半を使っていた</ColumnH2>
        <p>野口が旅費を使ってしまったのは、このときが初めてではありません。</p>
        <p>ペストの対策のために、いまの中国にあたる清国へ行くことになったときも、出発の前に、旅費の大半を使ってしまいました。血脇は、妻の着物を質に入れて、15円を工面します（<SourceLink href="https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/">同窓会報401号</SourceLink>）。野口が持って行ったのは、そのうち5円だけでした。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="ima">300円は、今ならいくら？</ColumnH2>
        <p>300円の大きさを、3つのものさしで比べてみます。</p>
        <StatCards
          items={[
            { label: "野口の当時の月給と比べると", value: "7.5か月分", note: "1899年の横浜海港検疫所での月給40円に対して300円。今の円への換算ではありません" },
            { label: "企業物価指数で換算すると", value: "約58万円", note: "明治34年と2025年の指数で約1,950倍" },
            { label: "小学校教員の初任給で換算すると", value: "約620万〜800万円", note: "小学校教員の初任給を、1900年ごろと2026年1月（愛媛県）で比べた金額", highlight: true },
          ]}
        />
        <ColumnH3>月給の計算</ColumnH3>
        <p>月給40円は、野口が横浜海港検疫所で検疫医官補をしていたときの金額です（<SourceLink href="https://www.minyu-net.com/serial/isei/isei15.html">福島民友</SourceLink>）。300円を40円で割ると、7.5になります。</p>
        <ColumnH3>企業物価指数の計算</ColumnH3>
        <p><SourceLink href="https://www.boj.or.jp/about/education/oshiete/history/j12.htm">日本銀行の企業物価指数</SourceLink>の「戦前基準指数」では、明治34年（1901年）が0.469、2025年が912.9で、約1,950倍です。300円にかけると、約58万円になります。1900年の指数は表にないので、1年あとの値を使いました。</p>
        <p>企業物価指数は、企業どうしで取引される商品の価格をもとにしたものです。私たちが買う商品やサービスの値段を、そのまま表す数字ではありません。</p>
        <ColumnH3>初任給の計算</ColumnH3>
        <p>1900年ごろの小学校教員の初任給は、<SourceLink href="https://lib.city.niihama.lg.jp/wp-content/uploads/2024/01/59eeb11f67108dd290d7abbce4b38541.pdf">月10〜13円</SourceLink>でした。300円は、その23〜30か月分です。<SourceLink href="https://ehime-education.jp/conditions/">2026年1月時点の愛媛県の小学校教員の初任給</SourceLink>（大卒で月267,045円、手当は別）にあてはめると、約620万〜800万円になります。初任給の何か月分かをそろえた比較で、買えるモノの量が同じという意味ではありません。地域や学歴などの条件もそろえていません。</p>
        <p>300円は、野口の当時の月給の7.5か月分です。企業物価指数で換算すると約58万円、初任給で換算すると約620万〜800万円になります。同じ300円でも、比べる基準によって見える数字は大きく変わります。</p>
        <p>3つは、比べる年も基準もそろっていません。どれか1つが、300円の正しい「今の価値」というわけではありません。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="on">二人のその後</ColumnH2>
        <p>高利貸しから300円を借りて野口を送り出した血脇。二人の関係は、その後も続きました。</p>
        <Timeline
          items={[
            { year: "1900年", text: "血脇が高利貸しから300円を借り、野口をアメリカへ送り出します。" },
            { year: "1915年", text: <>帰国した野口は、血脇に金時計を贈ります（<SourceLink href="https://www.minyu-net.com/serial/isei/isei22.html">福島民友</SourceLink>）。同じ年、野口は帝国学士院の恩賜賞を受け、賞金1,000円を血脇に預けました。血脇は野口の恩師の小林栄と相談し、野口の母や家族のための田畑の購入や、地元の学校と老人会への寄付に使うことにしました（<SourceLink href="https://www.minyu-net.com/serial/isei/isei12.html">福島民友</SourceLink>）。</> },
            { year: "1922年", text: <>アメリカを訪れた血脇に、野口はシカゴで別れるまでの38日間付き添って、世話をしました（<SourceLink href="https://www.tdc.ac.jp/noguchi/life.html">東京歯科大学</SourceLink>）。</> },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="matome">分かることと、分からないこと</ColumnH2>
        <p>野口が渡米費の大半を使い、血脇が高利貸しから300円を借りたことは、大学の資料と血脇の回想から分かります。</p>
        <p>一方で、宴で使った金額は分かりません。借りた300円を野口が現金で返したかどうかも、調べた範囲の資料からは分かりませんでした。</p>
        <p>ただ、血脇が野口を送り出した1900年から22年後、二人はアメリカで38日間をともに過ごしていました。</p>
        <p>300円の借金だけでは語れない、二人の長い関係が続いていたのです。</p>
      </section>

      <section aria-labelledby="refs" className="border-t border-border pt-1">
        <details className="group">
          <summary id="refs" className="flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-bold text-foreground/80 [&::-webkit-details-marker]:hidden">
            参考資料・出典（{sourceGroups.reduce((n, g) => n + g.items.length, 0)}件）
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          {sourceGroups.map((g) => (
            <div key={g.title} className="pt-2">
              <p className="text-sm font-bold text-foreground">{g.title}</p>
              <ul>
                {g.items.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block min-h-11 py-2 text-sm text-foreground/80 wrap-anywhere underline decoration-border underline-offset-4 hover:text-foreground">
                      {s.label}
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </section>

      <EndCta />
    </LegalLayout>
  )
}

// 本文の事実のそばに置く出典のリンク
function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-red">
      {children}
    </a>
  )
}
