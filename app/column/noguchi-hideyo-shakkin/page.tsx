// コラム4本目（2026/12/20作成）。火曜にツイートする「物語から始める」シリーズの1本目。
// 税金・社会保険の記事ではないので、社労士の立場のレビューは通していない（ユーザー決定）。
// 根拠は、東京歯科大学の資料・同窓会報401号（血脇守之助の著作の引用）・福島民友の連載・記念会と内閣府の年表。
// 2026/12/21、ユーザー指示で、報告書のような書き方を物語の流れに書き直した（お手本はオモコロ・ねとらぼなど。事実は資料にあるものだけで、会話や気持ちは作っていない）。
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
import { TravelMoneyFigure } from "./figures"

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
    { id: "utage", label: "出航の数日前の夜、渡米費が消えた" },
    { id: "koriga", label: "血脇は、生まれて初めて高利貸しからお金を借りた" },
    { id: "ima", label: "その300円は、いまのいくら？" },
    { id: "shinkoku", label: "使い込みは、これが初めてではなかった" },
    { id: "on", label: "野口は、恩をどう返したのか" },
    { id: "next", label: "旅のお金を、使い込まないために" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>1900年12月。野口英世は、アメリカへ向かう船に乗ろうとしていました。ところが、船が出る数日前の夜、その船に乗るためのお金を、一晩で使ってしまいます。</p>
      <p className="text-lg font-bold text-foreground">
        そのお金を、野口の代わりに借りた人がいます。恩人の血脇守之助です。借りたのは<Em>300円</Em>でした。
      </p>
      <p>300円は、いまのいくらなのでしょうか。物価で数えると、約58万円です。小学校教員の初任給で数えると、<Em>約500万〜650万円</Em>になります。同じ300円でも、何と比べるかで、10倍近く違います。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="utage">出航の数日前の夜、渡米費が消えた</ColumnH2>
        <p className="font-bold text-foreground">野口が使ったのは、<Em>アメリカへ行くためのお金</Em>です。</p>
        <p>野口は出発の直前に、横浜の神風楼で、友人たちと送別の宴を開きました。東京歯科大学の資料には、渡航費用のほとんどを使い果たしたとあります。</p>
        <p>手元には、いくら残ったのでしょうか。資料には書かれていません。分かるのは「ほとんど」ということだけです。</p>
        <ColumnH3>渡米費はどう用意したのか</ColumnH3>
        <p className="font-bold text-foreground">渡米費は、血脇のつてで用意された300円でした。</p>
        <p>東京歯科大学の資料に、血脇のつてで300円を渡航費用として用立ててもらったとあります。血脇守之助は歯科医です。野口が上京してから、暮らしと勉強を支えてきた人でした。このお金をだれが出したかは、書かれていません。</p>
        <TravelMoneyFigure />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="koriga">血脇は、生まれて初めて高利貸しからお金を借りた</ColumnH2>
        <p className="font-bold text-foreground">渡米費が消えたあと、<Em>血脇が高利貸しから300円を借りました</Em>。</p>
        <p>血脇は、のちにこう書いています。生まれて初めて高利貸しから300円を借りて、野口の渡米費にした、と。高利貸しとは、高い利息を取ってお金を貸す人のことです。</p>
        <p>野口は1900年12月5日、横浜から亜米利加丸に乗りました。出航の日、血脇が甲板で切符を手渡したと伝えられています。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="ima">その300円は、いまのいくら？</ColumnH2>
        <p className="font-bold text-foreground">野口の月給の<Em>7.5か月分</Em>です。いまの金額は、何と比べるかで変わります。</p>
        <p>野口は以前、横浜の検疫所で働いていました。月給は40円で、300円を40円で割ると7.5になります。</p>
        <ColumnH3>物価で数えると、約58万円</ColumnH3>
        <p>日本銀行が公表している企業物価指数で数えました。明治34年（1901年）が0.469、2025年が912.9で、約1,950倍です。300円にかけると、約58万円になります。1900年の指数は表にないので、1年あとの値を使いました。</p>
        <ColumnH3>給料で数えると、約500万〜650万円</ColumnH3>
        <p>1900年ごろの小学校教員の初任給は、月10〜13円でした。300円は、その23〜30か月分です。いまの教員の初任給（愛媛県で月約21.5万円）にあてはめると、約500万〜650万円になります。</p>
        <p>どちらが正しい、とは言えません。物価で数えると、300円は「かなりの大金」です。給料で数えると、2年分以上の初任給にあたる金額です。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="shinkoku">使い込みは、これが初めてではなかった</ColumnH2>
        <p className="font-bold text-foreground">清国へ行く前にも、<Em>旅費の大半を使ってしまいました</Em>。</p>
        <p>野口は、ペストの対策のために、清国へ行くことになりました。ところが出発の前に、旅費の大半を使ってしまいます。</p>
        <p>血脇は、妻の着物を質に入れて、15円を工面しました。野口が持って行ったのは、そのうち5円だけでした。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="on">野口は、恩をどう返したのか</ColumnH2>
        <p className="font-bold text-foreground">血脇への恩に応えた話が、いくつか残っています。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>1915年、恩賜賞の賞金を血脇に預けました。</li>
          <li>同じ年に帰国したときは、血脇に金時計を贈りました。同じ金時計は、世話になった八子弥寿平の家と、恩師の小林栄にも贈っています。</li>
          <li>1922年に血脇がアメリカを訪れると、野口は心を尽くしてもてなしました。</li>
        </ul>
        <p>ただ、高利貸しから借りた300円を、野口が血脇に現金で返したという記述は、調べた範囲では見つかりませんでした。</p>
      </section>

      <MidCta>
        <p>{siteConfig.appName}では欲しい物をまず空想のお金で買ってみることができます。実際のお金は動きません。</p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="next">旅のお金を、使い込まないために</ColumnH2>
        <p>旅行や引っ越しのお金も、手元にあると、別のことに使ってしまうことがあります。野口の話のようにならないために、次の3つを、お金が手元にあるうちに済ませます。</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><Em>使い道が決まったお金は生活費と分けて置きます</Em>。</li>
          <li>飲み会や買い物の前に、残しておく金額を決めておきます。</li>
          <li>支払う日と金額を、カレンダーに書き出します。</li>
        </ol>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
