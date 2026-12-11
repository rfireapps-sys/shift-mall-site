// コラム1本目（2026/12/4、12/5に読みやすさを改訂）。制度の中身は、社労士の立場のレビュー（Sonnet）と反証（Opus）を通した。
// 基準は2026年分（令和8年分）。毎年の税制改正と、確定申告の期間が変わるたびに見直す。
import type { Metadata } from "next"
import Link from "next/link"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  ColumnH3,
  EndCta,
  MidCta,
  PublishedAt,
  Terms,
  Toc,
  columnBeforeTitle,
  Em,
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

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "answer", label: "年末調整は1か所だけ" },
    { id: "which", label: "どっちで受ける？" },
    { id: "smaller", label: "少ない方の勤め先では、何をする？" },
    { id: "kakutei", label: "確定申告はいる？" },
    { id: "juminzei", label: "住民税の申告がいることもある" },
    { id: "quit", label: "年の途中で片方をやめたときは？" },
    { id: "next", label: "年末から3月までにやること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>バイトを2つ掛け持ちしていると、年末調整の書類を2か所から渡されることがあります。どちらに出せばいいのか、迷いますよね。</p>
      <p className="text-lg font-bold text-foreground">答えは1つです。<Em>年末調整を受けるのは、1か所だけです</Em>。</p>
      <FlowFigure />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="answer">年末調整は1か所だけ</ColumnH2>
        <p className="font-bold text-foreground"><Em>年末調整を受けるのは、「扶養控除等申告書」を出した勤め先だけです</Em>。</p>
        <ul className={list}>
          <li><Em>扶養控除等申告書は2か所以上で働いていても、1か所にしか出せません</Em>。</li>
          <li><Em>申告書を出さなかった方の給与は、原則として年末調整されません</Em>。</li>
          <li><Em>その給与とほかの所得の合計が年20万円を超えると、確定申告がいることがあります</Em>（図3）。</li>
        </ul>
        <ColumnH3>この記事で使う言葉</ColumnH3>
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
        <p className="font-bold text-foreground"><Em>まず、今年どちらに出したかを確かめます</Em>。</p>
        <p>申告書はふつう、その年の最初の給与をもらう前に出します。<Em>働き始めたときに勤め先で書いた人は、その勤め先で年末調整を受けます</Em>。</p>
        <p>年末に渡された申告書は用紙の上の「令和○年分」を見ます。<Em>今年の分か、来年の分かを確かめます</Em>。</p>

        <ColumnH3>まだ出していないときの選び方</ColumnH3>
        <p>まだ出していない人や、来年の分を出す人は、<Em>どちらに出すかを自分で選べます</Em>。ただし、<Em>出せるのは1か所だけです</Em>。</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li><Em>12月まで働く方に出します</Em>。年の途中でやめた勤め先では、原則として年末調整を受けられません。</li>
          <li><Em>迷ったら、年間の収入が多い方に出します</Em>。申告書を出していない方は、所得税が多めに引かれるからです（下の図2）。</li>
        </ol>
        <p>これは国税庁の仕組みから考えた<Em>目安です。決まりではありません</Em>。</p>
        <p><Em>日雇いや2か月以内の契約で「丙欄」が使われる勤め先では、申告書を出す必要がありません</Em>。</p>

        <ColumnH3>申告書を出さない方は、所得税が多めに引かれる</ColumnH3>
        <p>申告書を出した勤め先では「甲欄」、出していない勤め先では「乙欄」という表で所得税を計算します。<Em>乙欄は基礎控除や扶養控除などを差し引く前提になっていません</Em>。</p>
        <KouOtsuFigure />
        <p><Em>収入が多い方が乙欄になると、引かれすぎる金額も大きくなります</Em>。<Em>引かれすぎた所得税は確定申告をすると戻ることがあります</Em>。</p>
        <p className="text-sm">※月払いの場合です。日払いは日額表を使います。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="smaller">少ない方の勤め先では、何をする？</ColumnH2>
        <p className="font-bold text-foreground"><Em>年末調整の書類は出しません</Em>。</p>
        <ul className={list}>
          <li><Em>扶養控除等申告書は出しません</Em>。<Em>「ほかの勤め先で年末調整を受けます」と伝えます</Em>。</li>
          <li><Em>保険料控除申告書など、年末調整のための書類も出しません</Em>。</li>
          <li><Em>間違えて両方に出したときは、両方の勤め先に伝えて相談します</Em>。</li>
          <li>年明けに<Em>「源泉徴収票」をもらいます。2か所分とも取っておきます</Em>。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="kakutei">確定申告はいる？</ColumnH2>
        <p className="font-bold text-foreground"><Em>年末調整を受けなかった給与とほかの所得の合計が、年20万円を超えるかが目安です</Em>。<Em>例外もあるので、下の図で確かめます</Em>。</p>
        <KakuteiChart />
        <ColumnH3>図3で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "年末調整を受けなかった給与", desc: "申告書を出していない方の給与です。源泉徴収票の「支払金額」で見ます。非課税の通勤手当は入りません。" },
            { term: "給与以外の所得", desc: "副業の雑所得などです。退職金は入りません。" },
            { term: "2か所とも申告書を出していないとき", desc: "どちらの給与も年末調整されません。2か所の給与を合わせて見ます。" },
          ]}
        />

        <ColumnH3>確定申告がいらなくても、すると戻ることがある</ColumnH3>
        <p><Em>乙欄で引かれすぎた所得税は確定申告をすると戻ることがあります</Em>。この申告を「還付申告」といい、<Em>翌年の1月1日から5年間出せます</Em>。</p>
        <p>確定申告をするときは、<Em>20万円以下の給与やほかの所得も含めます。すべての所得を申告します</Em>。</p>
        <p><Em>2026年分の確定申告の期間は2027年2月16日から3月15日まで</Em>です。</p>

        <ColumnH3>20万円は、確定申告の線だけ</ColumnH3>
        <p><Em>年20万円は、確定申告がいるかどうかの線です</Em>。</p>
        <p>
          <Em>親の扶養や社会保険の扶養に入れるかは、2か所の収入を合わせて見ます</Em>。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="juminzei">住民税の申告がいることもある</ColumnH2>
        <p className="font-bold text-foreground"><Em>所得税の確定申告がいらなくても、住民税の申告は別です</Em>。</p>
        <p>
          横浜市などの自治体では、<Em>2か所以上から給与をもらっていて、年末調整されなかった給与などが20万円以下の人にも、住民税の申告を求めています</Em>。確定申告をした人は住民税の申告をしたものとして扱われます。
        </p>
        <p><Em>扱いは自治体によって違います</Em>。2027年1月1日に住んでいる市区町村の案内で確かめてください。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="quit">年の途中で片方をやめたときは？</ColumnH2>
        <Terms
          items={[
            { term: "年末調整を受ける方をやめたとき", desc: <><Em>12月に支払われる給与を受け取る前にやめると、そこでは原則として年末調整を受けられません</Em>。</> },
            { term: "残る勤め先で受けられるか", desc: <><Em>新しく申告書を出して年末調整を受けられるかは、勤め先に確かめます</Em>。<Em>受けられないときは、確定申告で精算します</Em>。</> },
            { term: "少ない方をやめたとき", desc: <><Em>やめた勤め先から源泉徴収票をもらっておきます</Em>。確定申告がいるかを見るときに使います。</> },
          ]}
        />
      </section>

      <MidCta>
        <p>
          少ない方の収入が年20万円を超えそうかは、2つの勤め先の収入を合わせて見ておくと分かりやすくなります。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="next">年末から3月までにやること</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>今年、<Em>扶養控除等申告書をどちらに出したか思い出します</Em>。分からなければ、勤め先に聞きます。</li>
          <li><Em>年明けに、2か所の源泉徴収票をもらいます</Em>。</li>
          <li><Em>図3のチャートで、確定申告がいるかを確かめます</Em>。</li>
          <li>いるときは、<Em>2027年2月16日から3月15日までに確定申告をします</Em>。</li>
          <li>いらないときも、<Em>申告すると引かれた所得税が戻ることがあります</Em>。</li>
          <li><Em>住民税の申告がいるかを、市区町村の案内で確かめます</Em>。</li>
        </ol>
        <p>自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
