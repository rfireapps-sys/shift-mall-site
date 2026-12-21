// コラム4本目（2026/12/20作成）。火曜にツイートする「物語から始める」シリーズの1本目。
// 税金・社会保険の記事ではないので、社労士の立場のレビューは通していない（ユーザー決定）。
// 根拠は、東京歯科大学の資料・同窓会報401号（血脇守之助の著作の引用）・福島民友の連載・記念会と内閣府の年表。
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
  { label: "野口英世記念会の年表", href: "https://www.noguchihideyo.or.jp/sp/person/history.html" },
  { label: "内閣府 野口英世アフリカ賞の年表", href: "https://www.cao.go.jp/noguchisho/about/chronological.html" },
]

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "utage", label: "出航の数日前、渡米費が一晩で消えた" },
    { id: "koriga", label: "恩人は高利貸しから300円を借りた" },
    { id: "shinkoku", label: "清国へ行く前にも、旅費を使い込んでいた" },
    { id: "on", label: "野口は恩をどう返したのか" },
    { id: "next", label: "旅の資金を使い込まないためにできること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>1900年、アメリカへ向かう船が出る数日前のことです。野口英世は横浜の神風楼で、友人たちと送別の宴を開きました。そして用意していた渡米費を一夜のうちに使ってしまいました。</p>
      <p className="text-lg font-bold text-foreground">
        恩人の血脇守之助が、野口のために高利貸しから借りたお金は300円です。小学校教員の初任給で数えると、<Em>いまの約500万〜650万円</Em>にあたります。
      </p>
      <p>1900年ごろの小学校教員の初任給は、月10〜13円でした。300円は、その23〜30か月分です。いまの教員の初任給（愛媛県で月約21.5万円）にあてはめると、約500万〜650万円になります。ただし、昔のお金は、何と比べるかで今の金額が大きく変わります。この金額は目安です。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="utage">出航の数日前、渡米費が一晩で消えた</ColumnH2>
        <p className="font-bold text-foreground">宴で使ったのは、<Em>アメリカへ行くためのお金</Em>でした。</p>
        <p>東京歯科大学の資料には出発の直前に横浜の料亭で送別会を開き、渡航費用のほとんどを使ってしまったとあります。使った金額は書かれていません。</p>
        <ColumnH3>渡米費はどう用意したのか</ColumnH3>
        <p className="font-bold text-foreground">宴の前にも、300円が用意されていました。</p>
        <p>同じ資料には血脇のつてで300円を渡航費用として用立ててもらったとあります。血脇守之助は歯科医で、野口が上京してから暮らしと勉強を支えてきた人です。このお金をだれが出したかは書かれていません。</p>
        <TravelMoneyFigure />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="koriga">恩人は高利貸しから300円を借りた</ColumnH2>
        <p className="font-bold text-foreground">渡米費がなくなったあと、<Em>血脇は高利貸しからお金を借りました</Em>。</p>
        <p>血脇はのちに、生まれて初めて高利貸しから300円の借金をして野口の渡米費にした、と書いています。高利貸しとは、高い利息を取ってお金を貸す人のことです。</p>
        <p>野口は1900年12月5日、横浜から亜米利加丸に乗ってアメリカへ出発しました。</p>
        <ColumnH3>当時の300円はどれくらい？</ColumnH3>
        <p className="font-bold text-foreground"><Em>野口の月給の7.5か月分</Em>です。</p>
        <p>野口は以前、横浜の検疫所で働いていて、そのときの月給は40円でした。300円を40円で割ると、7.5になります。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="shinkoku">清国へ行く前にも、旅費を使い込んでいた</ColumnH2>
        <p className="font-bold text-foreground">使い込みは、これが初めてではありませんでした。</p>
        <p>野口はペストの対策のために清国へ行くことになりました。ところが出発の前に、<Em>旅費の大半を使ってしまいます</Em>。血脇は妻の着物を質に入れて15円を借り、野口に渡しました。野口はそのうち5円だけを持って出発しました。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="on">野口は恩をどう返したのか</ColumnH2>
        <p className="font-bold text-foreground">血脇への恩に応えた話がいくつか残っています。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>1915年、恩賜賞の賞金を血脇に預けました。</li>
          <li>同じ年に帰国したときは、血脇に金時計を贈りました。同じ金時計は世話になった八子弥寿平の家と、恩師の小林栄にも贈っています。</li>
          <li>1922年に血脇がアメリカを訪れると、野口は心を尽くしてもてなしました。</li>
        </ul>
      </section>

      <MidCta>
        <p>{siteConfig.appName}では欲しい物をまず空想のお金で買ってみることができます。実際のお金は動きません。</p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="next">旅の資金を使い込まないためにできること</ColumnH2>
        <p>旅行や引っ越しのお金も、手元にあると別のことに使ってしまうことがあります。次の3つを、お金が手元にあるうちに済ませます。</p>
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
