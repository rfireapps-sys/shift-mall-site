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
  ColumnH3,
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
const ZAIDAN_IKUU = "https://www.zaidan-hakodate.com/jimbutsu/07_ma/07-miyazaki.html"
const NIKKIN = "https://www.nikkinonline.com/article/361483"
const DAVINCI = "https://ddnavi.com/article/d729001/a/"
const WIKI = "https://ja.wikipedia.org/wiki/%E7%9F%B3%E5%B7%9D%E5%95%84%E6%9C%A8"
const BOJ_API = "https://www.stat-search.boj.or.jp/api/v1/getDataCode?format=json&lang=jp&db=PR01&code=PRCG_28Z0000000"
const BOJ_1909 = `${BOJ_API}&startDate=190901&endDate=190912`
const BOJ_2025 = `${BOJ_API}&startDate=202501&endDate=202512`
const NDL = "https://ndlsearch.ndl.go.jp/books/R100000002-I000000951764"
const AOZORA = "https://www.aozora.gr.jp/cards/000153/card816.html"

const sourceGroups = [
  { title: "大学・自治体・公的な団体の資料", items: [
  { label: "池田功「没後100年 啄木の魅力」（明治大学図書館紀要）：合計1,372円、金田一の100円と言葉、親族の分", href: IKEDA },
  { label: "『函館市史』通説編4：日記の寄贈", href: HAKODATE_SHISHI },
  { label: "函館市文化・スポーツ振興財団 人物伝「石川啄木」：亡くなった日と病名", href: ZAIDAN_TAKUBOKU },
  { label: "同「宮崎郁雨」：郁雨の経歴", href: ZAIDAN_IKUU },
  { label: "日本銀行 企業物価指数の戦前基準指数（総平均）1909年の月次データ（JSON形式）：換算の分母", href: BOJ_1909 },
  { label: "同 2025年の月次データ（JSON形式）：換算の分子", href: BOJ_2025 },
  ] },
  { title: "啄木の日記と歌（翻刻・電子テキスト）", items: [
  { label: "翻刻サイト「啄木日記」明治42年ローマ字日記：前借り、質屋、月給日の7円", href: ROMAJI },
  { label: "同 明治42年当用日記：朝日新聞社の給料の条件", href: TOUYOU },
  { label: "青空文庫『一握の砂』：引用した一首", href: AOZORA },
  ] },
  { title: "借金メモについての文章（本文はこの記事では未確認）", items: [
  { label: "国立国会図書館サーチ：宮崎郁雨「啄木の借金メモ」を収める本の書誌と目次", href: NDL },
  ] },
  { title: "新聞・雑誌・ウェブの記事", items: [
  { label: "ニッキン「ニッキン抄」：借り先の人数", href: NIKKIN },
  { label: "ダ・ヴィンチWeb：借金メモの件数と時期、家賃の未払い", href: DAVINCI },
  { label: "Wikipedia「石川啄木」：50銭の端数、公表の経緯", href: WIKI },
  ] },
]

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "haru", label: "給料を前借りしても足りなかった春" },
    { id: "memo", label: "借金メモの正体" },
    { id: "aite", label: "借金の相手と使い道" },
    { id: "sonogo", label: "死後に残った記録" },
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
      <p className="text-lg font-bold text-foreground">1909年4月25日の給料日、石川啄木が受け取った現金は<Em>7円</Em>でした。</p>
      <p>当時の啄木は新聞社で校正の仕事をしていて、月給は25円です。残りの18円は、前借りですでに受け取っていました。その5日前には、肩掛け（ショール）を質屋に持って行き、60銭を借りています。</p>
      <p>啄木が自分で書いた「借金メモ」の合計は<Em>1,372円</Em>で、<Em>月給の約55か月分</Em>にあたります。企業物価指数を使った参考の換算では、約216万円です。ただし、亡くなった時点で残っていた借金の合計を示す数字ではありません。</p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="haru">給料を前借りしても足りなかった春</ColumnH2>
        <p className="font-bold text-foreground">日記には、お金が足りない春の様子が残っています。</p>
        <p>啄木は1909年の3月、東京朝日新聞社で働き始めました。誘いを受けたときの条件は、<SourceLink href={TOUYOU}>月25円に夜勤一夜につき1円</SourceLink>です。</p>
        <p>4月の日記はローマ字で書かれています。ここでは、漢字かな交じりに直した<SourceLink href={ROMAJI}>翻刻</SourceLink>を引きます。</p>
        <AprilFigure />
        <p>4月25日の日記には、浅草や吉原へ行った話も出てきます。</p>
        <ColumnH3>時計を取り戻すか、下宿代を払うか</ColumnH3>
        <p>5月1日にはこう書いています。</p>
        <Quote source={<>石川啄木の日記。<SourceLink href={ROMAJI}>翻刻サイト「啄木日記」</SourceLink>から</>}>
          「前借は首尾よく行って二十五円借りた。今月はこれでもう取る所がない。」
        </Quote>
        <p>啄木は以前、友人の並木から時計を借りて、質に入れていました。借りた25円でその時計を受け戻すか、下宿代にあてるかで迷います。</p>
        <Quote source={<>同じ日の日記。<SourceLink href={ROMAJI}>翻刻サイト「啄木日記」</SourceLink>から</>}>
          「時計を受けると宿にやるのが足らなくなり、宿に二十円やれば時計はダメだ」
        </Quote>
        <p>迷った啄木は、浅草へ出かけています。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="memo">借金メモの正体</ColumnH2>
        <p className="font-bold text-foreground">この春の日記とは別に、啄木は誰からいくら借りたのかを書き留めたメモも残していました。</p>
        <p>借りた相手は<Em>約60人</Em>とする<SourceLink href={NIKKIN}>記事</SourceLink>があります。</p>
        <p>明治大学の池田功教授は<SourceLink href={IKEDA}>講演</SourceLink>で、実際に啄木が書いたメモとして紹介し、合計を1,372円としています。</p>
        <p>メモには現金で借りたお金だけでなく、<SourceLink href={DAVINCI}>家賃の未払い</SourceLink>も書かれているとされます。</p>
        <p>借りた時期は、<SourceLink href={DAVINCI}>1904年の暮れから1909年まで</SourceLink>とする記事があります。何年分もの借りを書き並べた数字です。</p>
        <p>メモを書いた時期は、1909年ごろとする資料もあれば、亡くなる2年ほど前とする資料もあります。作った理由は分かっていません。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="aite">借金の相手と使い道</ColumnH2>
        <ColumnH3>最も多く貸したのは、宮崎郁雨</ColumnH3>
        <p className="font-bold text-foreground">郁雨が150円、次いで<SourceLink href={IKEDA}>金田一京助が100円</SourceLink>です。</p>
        <p>郁雨は<SourceLink href={ZAIDAN_IKUU}>函館の友人</SourceLink>で、のちに啄木の妻の妹と結婚しました。金田一は盛岡中学の先輩で、のちに言語学者になりました。</p>
        <LenderFigure />
        <p>池田教授によると、合計のうち450円ほど（<Em>約3分の1</Em>）は親族からの借金です。父や郁雨、妻の実家などから借りていました。</p>
        <p>池田教授の講演録には、金田一の言葉も引かれています。</p>
        <Quote source={<>金田一京助の言葉。<SourceLink href={IKEDA}>池田功の講演録</SourceLink>から再引用</>}>
          「彼から返してもらおうなどという気は1回もありませんでした」
        </Quote>
        <ColumnH3>借金は遊びに使われたのか？</ColumnH3>
        <p className="font-bold text-foreground"><Em>日記には遊びに出かけた記録があります。ただし、借りたお金のどれだけを遊びに使ったのかは分かりません。</Em></p>
        <p>日記にはほかに、質入れや下宿代、家族に送るお金の話も出てきます。</p>
        <p>返済の全体を示す資料は見つかりませんでした。1909年6月には、下宿代を<SourceLink href={ROMAJI}>月10円ずつの分割</SourceLink>で払うことにした記録があります。全部返したとも、まったく返さなかったとも言えません。</p>
        <ColumnH3>1,372円は、今ならいくら？</ColumnH3>
        <p className="font-bold text-foreground">企業物価指数で換算すると、<Em>約216万円</Em>です。企業物価による参考の換算で、生活費や給料の価値を示すものではありません。</p>
        <StatCards
          items={[
            { label: "企業物価指数で換算すると", value: "約216万円", note: "1909年と2025年の戦前基準指数で約1,571倍", highlight: true },
          ]}
        />
        <p>企業物価指数は、企業どうしで取引される商品の価格をもとにしたものです。倍率は、日本銀行が公開する<SourceLink href={BOJ_1909}>1909年</SourceLink>と<SourceLink href={BOJ_2025}>2025年</SourceLink>の月ごとの指数をそれぞれ平均して出しました（約0.581と約912.6）。</p>
        <p>当時の月給とくらべると、25円を全額返済に回しても約4年7か月かかる額です。夜勤の分を足すと合計30円以上という条件でした。月30円として計算しても、約46か月分になります。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="sonogo">死後に残った記録</ColumnH2>
        <p>啄木は<SourceLink href={ZAIDAN_TAKUBOKU}>1912年4月13日、肺結核で亡くなりました</SourceLink>。満26歳でした。</p>
        <p>啄木の日記は、妻の節子の遺志で<SourceLink href={HAKODATE_SHISHI}>函館の図書館に寄贈されました</SourceLink>。借金メモは、のちに宮崎郁雨が<SourceLink href={WIKI}>世に紹介した</SourceLink>とされます。</p>
        <p>メモと日記からは、啄木が多くの人からお金を借り、前借りを重ねていたことが分かります。<Em>いくら返したのかまでは分かりません。</Em></p>
        <p>歌集『一握の砂』には、有名な一首があります。</p>
        <Quote source={<>石川啄木<SourceLink href={AOZORA}>『一握の砂』</SourceLink></>}>
          はたらけど／はたらけど猶わが生活楽にならざり／ぢつと手を見る
        </Quote>
        <p>この歌を詠んだ啄木は、約60人の名前が並ぶ借金メモも残していました。</p>
      </section>

      <section aria-labelledby="refs" className="border-t border-border pt-1">
        <details className="group">
          <summary id="refs" className="flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-bold text-foreground/80 [&::-webkit-details-marker]:hidden">
            参考資料・出典（{sourceGroups.reduce((n, g) => n + g.items.length, 0)}件）
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="pt-2 text-sm text-foreground/80">数字の補足：借金メモは<SourceLink href={DAVINCI}>64件</SourceLink>と紹介する記事もあります（件数と人数は別の数え方です）。合計は<SourceLink href={WIKI}>50銭の端数まで書く資料</SourceLink>もあります。</p>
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

      <p>啄木の日記には、月給25円や手元に来た現金7円が書き残されています。お金の記録は、100年以上たっても当時の暮らしを知る手がかりになります。今の自分の収入がいくらになりそうかは、アプリで確かめることもできます。</p>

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
