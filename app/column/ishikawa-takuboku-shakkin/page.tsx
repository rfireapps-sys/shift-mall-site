// 火曜にツイートする「物語から始める」シリーズ（あの人のお金の話）の2本目（2026/12/23作成）。
// 税金・社会保険の記事ではないので、社労士の立場のレビューは通していない（1本目と同じ、ユーザー決定）。
// 根拠は yomiyasu-work/ishikawa-takuboku-shakkin-sources.md。野口英世の記事で受けたGPTの指摘を最初から反映した
// （数字を先に出す・出典を事実のそばに置く・換算は基準を分けて「今の価値」と言わない・本文から言える範囲で結ぶ・途中のアプリ紹介を置かない）。
// 日記の引用は個人サイトの翻刻で、全集とは照合していない。宮崎郁雨の「啄木の借金メモ」の本文も未読。
// 新しい資料が見つかったら見直す。
import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  EndCta,
  Em,
  Quote,
  StatCards,
  Toc,
  columnAfterTitle,
  columnArticleClass,
  columnBeforeTitle,
} from "@/components/column-parts"
import { ChevronDown } from "lucide-react"
import { columnMetadata, findColumn } from "@/lib/columns"
import { AprilFigure, LenderFigure } from "./figures"

const SLUG = "ishikawa-takuboku-shakkin"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const IKEDA = "https://meiji.repo.nii.ac.jp/record/14182/files/toshokankiyo_17_199.pdf"
const ROMAJI = "https://takubokudiary.higoyomi.com/m42romaji.htm"
const TOUYOU = "http://takubokudiary.higoyomi.com/m42touyou.htm"
const HAKODATE_SHISHI = "https://archives.c.fun.ac.jp/hakodateshishi/tsuusetsu_04/shishi_06-02/shishi_06-02-08-02-04.htm"
const ZAIDAN_TAKUBOKU = "https://www.zaidan-hakodate.com/jimbutsu/01_a/01-ishikawa_ta.html"
const ZAIDAN_SETSUKO = "https://www.zaidan-hakodate.com/jimbutsu/01_a/01-ishikawa_se.html"
const ZAIDAN_IKUU = "https://www.zaidan-hakodate.com/jimbutsu/07_ma/07-miyazaki.html"
const NIKKIN = "https://www.nikkinonline.com/article/361483"
const DAVINCI = "https://ddnavi.com/article/d729001/a/"
const WIKI = "https://ja.wikipedia.org/wiki/%E7%9F%B3%E5%B7%9D%E5%95%84%E6%9C%A8"
const BOJ = "https://www.stat-search.boj.or.jp/"
const AOZORA = "https://www.aozora.gr.jp/cards/000153/card816.html"

const sourceGroups = [
  { title: "大学・自治体・公的な団体の資料", items: [
  { label: "池田功「没後100年 啄木の魅力」（明治大学図書館紀要）", href: IKEDA },
  { label: "『函館市史』通説編4", href: HAKODATE_SHISHI },
  { label: "函館市文化・スポーツ振興財団 人物伝「石川啄木」", href: ZAIDAN_TAKUBOKU },
  { label: "同「石川節子」", href: ZAIDAN_SETSUKO },
  { label: "同「宮崎郁雨」", href: ZAIDAN_IKUU },
  { label: "日本銀行 時系列統計データ（企業物価指数の戦前基準指数）", href: BOJ },
  ] },
  { title: "啄木の日記と歌（翻刻・電子テキスト）", items: [
  { label: "翻刻サイト「啄木日記」明治42年ローマ字日記", href: ROMAJI },
  { label: "同 明治42年当用日記", href: TOUYOU },
  { label: "青空文庫『一握の砂』", href: AOZORA },
  ] },
  { title: "新聞・雑誌・ウェブの記事", items: [
  { label: "ニッキン「ニッキン抄」（借り先の人数）", href: NIKKIN },
  { label: "ダ・ヴィンチWeb（借金メモの件数と書いた時期）", href: DAVINCI },
  { label: "Wikipedia「石川啄木」（メモの中身と公表の経緯）", href: WIKI },
  ] },
]

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "memo", label: "借金メモは、啄木が自分で書いた" },
    { id: "ikuu", label: "いちばん多く貸したのは、宮崎郁雨だった" },
    { id: "haru", label: "1909年の春、前借と質屋と浅草" },
    { id: "ima", label: "1,372円は、今ならいくら？" },
    { id: "fumitaoshi", label: "全部遊びに使って、踏み倒したの？" },
    { id: "sonogo", label: "26歳で亡くなったあと" },
    { id: "matome", label: "資料でも分からないこと" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={
        <>
          {columnBeforeTitle(c)}
          <p className="text-sm font-bold text-red">物語から始めるお金の話 #02</p>
        </>
      }
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p className="text-lg font-bold text-foreground">1909年4月、石川啄木は肩掛を質屋に持って行き、60銭を借りました。</p>
      <p>そのころの啄木は新聞社で校正の仕事をしていました。月給は25円です。一方で、啄木が自分で書いた「借金メモ」の合計は<Em>1,372円</Em>。<Em>月給の約55か月分</Em>にあたります。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="memo">借金メモは、啄木が自分で書いた</ColumnH2>
        <p className="font-bold text-foreground">メモに残る借り先は<Em>約60人</Em>です。</p>
        <p>数え方は資料で分かれていて、<SourceLink href={DAVINCI}>64件</SourceLink>などとするものもあります（<SourceLink href={NIKKIN}>約60人とする記事</SourceLink>）。明治大学の池田功教授は<SourceLink href={IKEDA}>講演</SourceLink>で、実際に啄木が書いたメモとして紹介し、合計を1,372円としています。</p>
        <p>書いた時期ははっきりしません。1909年ごろとする資料もあれば、亡くなる2年ほど前とする資料もあります。作った理由も分かっていません。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="ikuu">いちばん多く貸したのは、宮崎郁雨だった</ColumnH2>
        <p className="font-bold text-foreground">郁雨が150円、次いで<SourceLink href={IKEDA}>金田一京助が100円</SourceLink>です。</p>
        <p>郁雨は函館の友人で、のちに啄木の妻の妹と結婚します。金田一は盛岡中学の先輩で、のちに言語学者になります。</p>
        <LenderFigure />
        <p>池田教授によると、合計の<Em>約3分の1</Em>、450円ほどは親族からの借金です。父や郁雨、妻の実家などから借りていました。</p>
        <p>金田一は、こんな言葉を残したと伝えられています。</p>
        <Quote source={<>金田一京助の言葉。<SourceLink href={IKEDA}>池田功の講演録</SourceLink>から再引用</>}>
          「彼から返してもらおうなどという気は1回もありませんでした」
        </Quote>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="haru">1909年の春、前借と質屋と浅草</ColumnH2>
        <p className="font-bold text-foreground">日記には、お金が足りない春の様子が残っています。</p>
        <p>啄木は1909年の3月、東京朝日新聞社で働き始めました。誘いを受けたときの条件は、<SourceLink href={TOUYOU}>月25円に夜勤一夜につき1円</SourceLink>です。</p>
        <p>4月の日記はローマ字で書かれています。ここでは、漢字かな交じりに直した<SourceLink href={ROMAJI}>翻刻</SourceLink>を引きます。</p>
        <AprilFigure />
        <p>4月25日の月給日、<Em>手元に来た現金は7円</Em>でした。残りの18円は前借ですでに受け取っていた分です。</p>
        <p>同じ日の日記には浅草や吉原へ行った話も出てきます。</p>
        <p>5月1日にはこう書いています。</p>
        <Quote source={<>石川啄木の日記。<SourceLink href={ROMAJI}>翻刻サイト「啄木日記」</SourceLink>から</>}>
          「前借は首尾よく行って二十五円借りた。今月はこれでもう取る所がない。」
        </Quote>
        <p>このお金を下宿代に使うか、質に入れた時計を出すかで迷ったあげく、啄木は浅草へ出かけました。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="ima">1,372円は、今ならいくら？</ColumnH2>
        <p className="font-bold text-foreground">当時の月給とくらべると、<Em>約55か月分</Em>です。</p>
        <StatCards
          items={[
            { label: "啄木の月給とくらべると", value: "約55か月分", note: "月給25円に対して。夜勤を足した30円なら約46か月分。今の円への換算ではありません", highlight: true },
            { label: "企業物価指数で換算すると", value: "約216万円", note: "1909年と2025年の戦前基準指数で約1,571倍" },
          ]}
        />
        <p>月給を一円も使わず返済に回しても、約4年7か月かかる額です。</p>
        <p><SourceLink href={BOJ}>企業物価指数</SourceLink>は企業どうしで取引される商品の価格をもとにしたものです。給料の水準や、暮らしの感覚をそのまま表す数字ではありません。<SourceLink href={IKEDA}>別の換算</SourceLink>で680万円などとする例もありますが、比べる基準や年が違います。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="fumitaoshi">全部遊びに使って、踏み倒したの？</ColumnH2>
        <p className="font-bold text-foreground"><Em>そう言い切れる資料は見つかりませんでした。</Em></p>
        <p>遊びに使ったことは、本人の日記から分かります。けれど借金メモの中身は遊びのお金だけではありません。<SourceLink href={WIKI}>お店のツケや支払いの遅れ</SourceLink>も含まれるとされます。日記には質入れや、家族に送るお金の話も出てきます。</p>
        <p>返済についても、全体を示す資料は見つかりませんでした。下宿代を<SourceLink href={ROMAJI}>月10円ずつの分割</SourceLink>で払うことにした記録はあります。全部返したとも、まったく返さなかったとも言えません。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="sonogo">26歳で亡くなったあと</ColumnH2>
        <p>啄木は<SourceLink href={ZAIDAN_TAKUBOKU}>1912年4月13日、肺結核で亡くなりました</SourceLink>。満26歳でした。</p>
        <p>妻の節子はその年の6月に<SourceLink href={ZAIDAN_SETSUKO}>次女を出産し、翌年の5月に亡くなります</SourceLink>。啄木の日記は節子の遺志で<SourceLink href={HAKODATE_SHISHI}>函館の図書館に寄贈されました</SourceLink>。</p>
        <p>宮崎郁雨はのちに<SourceLink href={WIKI}>啄木の借金メモを世に紹介した</SourceLink>とされます。函館の立待岬にある啄木の墓は、<SourceLink href={ZAIDAN_IKUU}>1926年に郁雨らが建てたもの</SourceLink>です。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="matome">資料でも分からないこと</ColumnH2>
        <p>啄木が多くの人からお金を借り、前借を重ねていたことは、本人のメモと日記から分かります。</p>
        <p>一方で、<Em>メモをいつ何のために書いたのか、いくら返したのかは分かりません。</Em></p>
        <p>歌集『一握の砂』には、有名な一首があります。</p>
        <Quote source={<>石川啄木<SourceLink href={AOZORA}>『一握の砂』</SourceLink></>}>
          はたらけど／はたらけど猶わが生活楽にならざり／ぢつと手を見る
        </Quote>
        <p>啄木が残したのは歌だけではありません。約60人の名前が並ぶメモも残りました。</p>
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
