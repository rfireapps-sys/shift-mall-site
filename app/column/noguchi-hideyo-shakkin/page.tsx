// コラム4本目（2026/12/20作成）。火曜にツイートする「物語から始める」シリーズの1本目。
// 税金・社会保険の記事ではないので、社労士の立場のレビューは通していない（ユーザー決定）。
// 根拠は、東京歯科大学の資料・同窓会報401号（血脇守之助の著作の引用）・福島民友の連載・記念会と内閣府の年表。
// 2026/12/21、ユーザー指示で、報告書のような書き方を物語の流れに書き直した（お手本はオモコロ・ねとらぼなど。事実は資料にあるものだけで、会話や気持ちは作っていない）。
// 2026/12/21、GPTのレビュー（58点）を受けて、冒頭・見出しの順番・300円が2回出る図・血脇との関係・実用パートの位置を直した（ユーザー指示で、指摘をそのまま受け入れた）。
// 新しい資料が見つかったら見直す。
import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  ColumnH3,
  EndCta,
  MidCta,
  PublishedAt,
  Toc,
  columnBeforeTitle,
  Em,
} from "@/components/column-parts"
import { SourceList } from "@/app/income-walls/parts"
import { findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"
import { MoneyCompareFigure, TravelMoneyFigure } from "./figures"

const SLUG = "noguchi-hideyo-shakkin"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return { title: `${c.title} | ${siteConfig.appName}`, description: c.description }
}

const sources = [
  { label: "東京歯科大学「野口英世の生涯」", href: "https://www.tdc.ac.jp/noguchi/life.html" },
  { label: "東京歯科大学同窓会報401号（血脇守之助の著作を引用）", href: "https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/" },
  { label: "同じ号の2ページ目", href: "https://tdc-alumni.jp/2015/11/02/academia/tdca_120th_anniversary/401_yokohama_quarantine_station/2/" },
  { label: "福島民友の連載「血脇守之助（３）」", href: "https://www.minyu-net.com/serial/isei/isei12.html" },
  { label: "福島民友の連載「北里柴三郎（２）」", href: "https://www.minyu-net.com/serial/isei/isei15.html" },
  { label: "福島民友の連載「八子弥寿平」", href: "https://www.minyu-net.com/serial/isei/isei22.html" },
  { label: "新居浜市立図書館「値段史年表」（1900年ごろの初任給と、令和4年の愛媛県の初任給）", href: "https://lib.city.niihama.lg.jp/wp-content/uploads/2024/01/59eeb11f67108dd290d7abbce4b38541.pdf" },
  { label: "日本銀行 貨幣博物館「江戸時代の1両は今のいくら？」（比べるモノで金額が変わる例）", href: "https://www.imes.boj.or.jp/cm/history/historyfaq/mod/1ryou.pdf" },
  { label: "日本銀行「教えて！にちぎん」の企業物価指数の表（明治34年と2025年の戦前基準指数）", href: "https://www.boj.or.jp/about/education/oshiete/history/j12.htm" },
  { label: "野口英世記念会の年表", href: "https://www.noguchihideyo.or.jp/sp/person/history.html" },
  { label: "内閣府 野口英世アフリカ賞の年表", href: "https://www.cao.go.jp/noguchisho/about/chronological.html" },
]

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "utage", label: "野口は旅費のほとんどを使い果たした" },
    { id: "koriga", label: "血脇が頼ったのは、高利貸しだった" },
    { id: "shinkoku", label: "実は、清国行きの旅費も使い果たしていた" },
    { id: "ima", label: "300円は、いまならいくら？" },
    { id: "on", label: "借りた300円を、野口は返したのか？" },
    { id: "next", label: "旅費のように、使い道が決まっているお金はどうする？" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p className="text-lg font-bold text-foreground">渡米まで、あと数日。</p>
      <p>1900年12月、野口英世はアメリカへ向かう船を待っていました。ところが出航の数日前の夜、渡米費のほとんどを、送別の宴で使い果たしてしまいます。</p>
      <p>その穴を埋めたのが、恩人の血脇守之助（歯科医）でした。血脇は、高利貸しから<Em>300円</Em>を借ります。生まれて初めての、高利貸しからの借金でした。</p>
      <p>なぜ血脇は、そこまでして野口を送り出したのでしょうか。そして、その300円は、いまのいくらにあたるのでしょうか。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="utage">野口は旅費のほとんどを使い果たした</ColumnH2>
        <p>最初の渡米費として用意されたのは、300円でした。東京歯科大学の資料によると、血脇のつてで用立ててもらったお金です。血脇は、野口が上京してから、暮らしと勉強を支えてきた人でした。</p>
        <p>野口は出発の直前に、横浜の神風楼で、友人たちと送別の宴を開きます。そこで、渡航費用のほとんどを使い果たしてしまいました。</p>
        <p>ただ、いくら使い、いくら残ったのかまでは、資料から分かっていません。</p>
        <TravelMoneyFigure />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="koriga">血脇が頼ったのは、高利貸しだった</ColumnH2>
        <p>出航が迫るなか、血脇は高利貸しから、新たに300円を借りて渡航費に充てました。高利貸しとは、高い利息でお金を貸す業者のことです。</p>
        <p>血脇は後年、このときのことを「生れて始めて高利貸から三百圓の借金をして彼の渡米費にした」と書いています（東京歯科大学同窓会報に引用された、血脇の著書の文です）。</p>
        <p>1900年12月5日。野口は横浜から、亜米利加丸に乗りました。出航の日、血脇が甲板で切符を手渡したと伝えられています。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="shinkoku">実は、清国行きの旅費も使い果たしていた</ColumnH2>
        <p>野口が旅費を使ってしまったのは、このときが初めてではありません。</p>
        <p>ペストの対策のために清国へ行くことになったときも、出発の前に、旅費の大半を使ってしまいました。血脇は、妻の着物を質に入れて、15円を工面します。野口が持って行ったのは、そのうち5円だけでした。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="ima">300円は、いまならいくら？</ColumnH2>
        <p>野口は以前、横浜の検疫所で働いていました。月給は40円です。300円は、その<Em>7.5か月分</Em>にあたります。</p>
        <p>いまの金額は、何と比べるかで変わります。</p>
        <MoneyCompareFigure />
        <ColumnH3>物価で数えると、約58万円</ColumnH3>
        <p>日本銀行が公表している企業物価指数で数えました。明治34年（1901年）が0.469、2025年が912.9で、約1,950倍です。300円にかけると、約58万円になります。1900年の指数は表にないので、1年あとの値を使いました。</p>
        <ColumnH3>給料で数えると、約500万〜650万円</ColumnH3>
        <p>1900年ごろの小学校教員の初任給は、月10〜13円でした。300円は、その23〜30か月分です。いまの教員の初任給（愛媛県で月約21.5万円）にあてはめると、約500万〜650万円になります。</p>
        <p>どちらが正しい、とは言えません。物価で数えると、300円は「かなりの大金」です。給料で数えると、2年分以上の初任給にあたる金額です。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="on">借りた300円を、野口は返したのか？</ColumnH2>
        <p>高利貸しから借りた300円を、野口が血脇に現金で返したという記述は、調べた範囲では見つかりませんでした。</p>
        <p>ただ、二人の関係は、その後も続いています。</p>
        <p>1915年、野口は恩賜賞の賞金を血脇に預けました。同じ年に帰国したときは、血脇に金時計を贈っています。同じ金時計は、世話になった八子弥寿平の家と、恩師の小林栄にも贈りました。</p>
        <p>1922年に血脇がアメリカを訪れると、野口は最大のもてなしをしようとしたと伝えられています。</p>
        <p>借金を現金で返したかどうかは、分かりません。それでも、血脇が野口の人生で大きな存在だったことは、二人のその後からうかがえます。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="next">旅費のように、使い道が決まっているお金はどうする？</ColumnH2>
        <p>野口のように、予定していたお金を別のことに使ってしまわないためには、使う前の準備が役に立ちます。たとえば、旅行や引っ越しのお金なら、次のような方法があります。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>生活費とは別にしておく。</li>
          <li>必要な金額を、先に決めておく。</li>
          <li>支払う日を、カレンダーに書いておく。</li>
        </ul>
        <p>使う目的と日付を先に決めておくと、手元のお金を別のことに使ってしまうのを防ぎやすくなります。</p>
      </section>

      <MidCta>
        <p>働いた日や収入の見込みが分かると、旅行や買い物に使えるお金も考えやすくなります。{siteConfig.appName}では、仕事の予定をカレンダーに記録して、複数の仕事を合わせた収入の見込みを確かめられます。欲しい物を空想のお金で買ってみることもできます（実際のお金は動きません）。</p>
      </MidCta>

      <SourceList items={sources} />

      <EndCta />
    </LegalLayout>
  )
}
