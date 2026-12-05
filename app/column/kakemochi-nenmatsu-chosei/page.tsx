// コラム1本目（2026/12/4、12/5に読みやすさを改訂）。制度の中身は、社労士の立場のレビュー（Sonnet）と反証（Opus）を通した。
// 基準は2026年分（令和8年分）。毎年の税制改正と、確定申告の期間が変わるたびに見直す。
import type { Metadata } from "next"
import Link from "next/link"
import { LegalLayout } from "@/components/legal-layout"
import {
  CategoryBadge,
  ColumnH2,
  ColumnH3,
  EndCta,
  MidCta,
  PublishedAt,
  Toc,
  columnBreadcrumb,
} from "@/components/column-parts"
import { SourceList } from "@/app/income-walls/parts"
import { findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"
import { FlowFigure, KakuteiChart, KouOtsuFigure } from "./figures"

const SLUG = "kakemochi-nenmatsu-chosei"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return { title: `${c.title} | ${siteConfig.appName}`, description: c.description }
}

const sources = [
  { label: "国税庁「A2-1 給与所得者の扶養控除等の（異動）申告」", href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_01.htm" },
  { label: "国税庁 No.2520 2か所以上から給与をもらっている人の源泉徴収", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2520.htm" },
  { label: "国税庁 No.1900 給与所得者で確定申告が必要な人", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" },
  { label: "国税庁 No.2665 年末調整の対象となる人", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm" },
  { label: "国税庁 No.2668 年末調整の対象となる給与", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2668.htm" },
  { label: "国税庁 No.2030 還付申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" },
  { label: "国税庁 No.2508 給与所得となるもの", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2508.htm" },
  { label: "国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」", href: "https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" },
  { label: "国税庁「月額表の乙欄を適用する給与等に対する税額の電算機計算について（令和8年分）」", href: "https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/denshi_02.pdf" },
  { label: "横浜市「市民税・県民税の申告について」", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"

// 用語の説明。正式名称を残し、すぐあとにふつうの言葉で意味を書く（文化庁「公用文作成の考え方」、2026/12/5の書き方の方針）
function Terms({ items }: { items: { term: string; desc: string }[] }) {
  return (
    <dl className="space-y-3 rounded-lg bg-white p-4 md:p-5">
      {items.map((t) => (
        <div key={t.term}>
          <dt className="font-bold text-foreground">{t.term}</dt>
          <dd>{t.desc}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "answer", label: "先に答え：年末調整は1か所だけ" },
    { id: "which", label: "どっちで受ける？" },
    { id: "smaller", label: "少ない方の勤め先では、何をする？" },
    { id: "kakutei", label: "確定申告はいる？" },
    { id: "juminzei", label: "住民税の申告がいることもある" },
    { id: "quit", label: "年の途中で片方をやめたときは？" },
    { id: "next", label: "次にやること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={
        <>
          {columnBreadcrumb(c)}
          {/* サムネ（cordy.jp の記事ページと同じく、パンくずの下・タイトルの上に置く。2026/12/5、ユーザー指示） */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/column/${SLUG}/opengraph-image`}
            width={1200}
            height={630}
            alt=""
            className="mb-5 h-auto w-full rounded-lg border-2 border-ink"
          />
          <CategoryBadge>{c.category}</CategoryBadge>
          <div className="h-3" />
        </>
      }
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>バイトを2つ掛け持ちしていると、年末調整の書類を2か所から渡されることがあります。どちらに出せばいいのか、迷いますよね。</p>
      <p className="text-lg font-bold text-foreground">答えは1つです。年末調整を受けるのは、1か所だけです。</p>
      <FlowFigure />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="answer">先に答え：年末調整は1か所だけ</ColumnH2>
        <p className="font-bold text-foreground">年末調整を受けるのは、「扶養控除等申告書」を出した勤め先だけです。</p>
        <ul className={list}>
          <li>扶養控除等申告書は2か所以上で働いていても、1か所にしか出せません。</li>
          <li>申告書を出さなかった方の給与は、原則として年末調整されません。</li>
          <li>その給与とほかの所得の合計が年20万円を超えると、確定申告がいることがあります（図3）。</li>
        </ul>
        <ColumnH3>3つの言葉</ColumnH3>
        <Terms
          items={[
            { term: "年末調整", desc: "1年分の所得税を、勤め先が計算し直して精算することです。" },
            { term: "扶養控除等申告書", desc: "年末調整を受けるために、勤め先に出す書類です。扶養する家族がいなくても、1か所に出します。正式な名前は「給与所得者の扶養控除等（異動）申告書」です。" },
            { term: "確定申告", desc: "1年分の所得税を自分で計算して、税務署に出すことです。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="which">どっちで受ける？</ColumnH2>
        <p className="font-bold text-foreground">まず、今年どちらに出したかを確かめます。</p>
        <p>申告書はふつう、その年の最初の給与をもらう前に出します。働き始めたときに勤め先で書いた人は、その勤め先で年末調整を受けます。</p>
        <p>年末に渡された申告書は用紙の上の「令和○年分」を見ます。今年の分か、来年の分かを確かめます。</p>

        <ColumnH3>まだ出していないときの選び方</ColumnH3>
        <p>まだ出していない人や、来年の分を出す人は、どちらに出すかを自分で選べます。ただし、出せるのは1か所だけです。</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>12月まで働く方に出します。年の途中でやめた勤め先では、原則として年末調整を受けられません。</li>
          <li>迷ったら、年間の収入が多い方に出します。申告書を出していない方は、所得税が多めに引かれるからです（下の図2）。</li>
        </ol>
        <p>これは国税庁の仕組みから考えた目安です。決まりではありません。</p>
        <p>日雇いや2か月以内の契約で「丙欄」が使われる勤め先では、申告書を出す必要がありません。</p>

        <ColumnH3>申告書を出さない方は、所得税が多めに引かれる</ColumnH3>
        <p>申告書を出した勤め先では「甲欄」、出していない勤め先では「乙欄」という表で所得税を計算します。乙欄は基礎控除や扶養控除などを差し引く前提になっていません。</p>
        <KouOtsuFigure />
        <p>収入が多い方が乙欄になると、引かれすぎる金額も大きくなります。引かれすぎた所得税は確定申告をすると戻ることがあります。</p>
        <p className="text-sm">※月払いの場合です。日払いは日額表を使います。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="smaller">少ない方の勤め先では、何をする？</ColumnH2>
        <p className="font-bold text-foreground">年末調整の書類は出しません。</p>
        <ul className={list}>
          <li>扶養控除等申告書は出しません。「ほかの勤め先で年末調整を受けます」と伝えます。</li>
          <li>保険料控除申告書など、年末調整のための書類も出しません。</li>
          <li>間違えて両方に出したときは、両方の勤め先に伝えて相談します。</li>
          <li>年明けに「源泉徴収票」をもらいます。2か所分とも取っておきます。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="kakutei">確定申告はいる？</ColumnH2>
        <p className="font-bold text-foreground">年末調整を受けなかった給与とほかの所得の合計が、年20万円を超えるかが目安です。例外もあるので、下の図で確かめます。</p>
        <KakuteiChart />
        <ColumnH3>チャートの言葉</ColumnH3>
        <Terms
          items={[
            { term: "年末調整を受けなかった給与", desc: "申告書を出していない方の給与です。源泉徴収票の「支払金額」で見ます。非課税の通勤手当は入りません。" },
            { term: "給与以外の所得", desc: "副業の雑所得などです。退職金は入りません。" },
            { term: "2か所とも申告書を出していないとき", desc: "どちらの給与も年末調整されません。2か所の給与を合わせて見ます。" },
          ]}
        />

        <ColumnH3>確定申告がいらなくても、すると戻ることがある</ColumnH3>
        <p>乙欄で引かれすぎた所得税は確定申告をすると戻ることがあります。この申告を「還付申告」といい、翌年の1月1日から5年間出せます。</p>
        <p>確定申告をするときは、20万円以下の給与やほかの所得も含めます。すべての所得を申告します。</p>
        <p>2026年分の確定申告の期間は2027年2月16日から3月15日までです。</p>

        <ColumnH3>20万円は、確定申告の線だけ</ColumnH3>
        <p>年20万円は、確定申告がいるかどうかの線です。</p>
        <p>
          親の扶養や社会保険の扶養に入れるかは、2か所の収入を合わせて見ます。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="juminzei">住民税の申告がいることもある</ColumnH2>
        <p className="font-bold text-foreground">所得税の確定申告がいらなくても、住民税の申告は別です。</p>
        <p>
          横浜市などの自治体では、2か所以上から給与をもらっていて、年末調整されなかった給与などが20万円以下の人にも、住民税の申告を求めています。確定申告をした人は住民税の申告をしたものとして扱われます。
        </p>
        <p>扱いは自治体によって違います。2027年1月1日に住んでいる市区町村の案内で確かめてください。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="quit">年の途中で片方をやめたときは？</ColumnH2>
        <Terms
          items={[
            { term: "年末調整を受ける方をやめたとき", desc: "12月に支払われる給与を受け取る前にやめると、そこでは原則として年末調整を受けられません。" },
            { term: "残る勤め先で受けられるか", desc: "新しく申告書を出して年末調整を受けられるかは、勤め先に確かめます。受けられないときは、確定申告で精算します。" },
            { term: "少ない方をやめたとき", desc: "やめた勤め先から源泉徴収票をもらっておきます。確定申告がいるかを見るときに使います。" },
          ]}
        />
      </section>

      <MidCta>
        <p>
          少ない方の収入が年20万円を超えそうかは、2つの勤め先の収入を合わせて見ておくと分かりやすくなります。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="next">次にやること</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>今年、扶養控除等申告書をどちらに出したか思い出します。分からなければ、勤め先に聞きます。</li>
          <li>年明けに、2か所の源泉徴収票をもらいます。</li>
          <li>図3のチャートで、確定申告がいるかを確かめます。</li>
          <li>いるときは、2027年2月16日から3月15日までに確定申告をします。</li>
          <li>いらないときも、申告すると引かれた所得税が戻ることがあります。</li>
          <li>住民税の申告がいるかを、市区町村の案内で確かめます。</li>
        </ol>
        <p>自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
