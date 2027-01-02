// コラム3本目（2026/12/16、毎週の自動運転で作成）。制度の中身は、社労士の立場のレビュー（Opus）と反証（Opus）を2回通した。
// 基準は2026年分（令和8年分）。毎年の税制改正、確定申告の期間、暗号資産の課税の見直し（申告分離課税）が決まったら見直す。
// 住民税の申告の条件は横浜市の案内による。
import type { Metadata } from "next"
import Link from "next/link"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  ColumnH3,
  EndCta,
  MidCta,
  Terms,
  Toc,
  columnAfterTitle,
  columnArticleClass,
  columnBeforeTitle,
  Em,
} from "@/components/column-parts"
import { SourceList } from "@/app/income-walls/parts"
import { columnMetadata, findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"
import { CountFigure, FukugyoChart, JuminzeiFigure } from "./figures"

const SLUG = "fukugyo-kakutei-shinkoku-20man"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const sources = [
  { label: "国税庁 No.1900 給与所得者で確定申告が必要な人", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" },
  { label: "国税庁 No.1900 給与所得者で確定申告が必要な人（質疑応答）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900_qa.htm" },
  { label: "国税庁 No.1500 雑所得", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1500.htm" },
  { label: "国税庁 No.2030 還付申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" },
  { label: "国税庁 No.2795 原稿料や講演料などの源泉徴収", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2795.htm" },
  { label: "国税庁「暗号資産等に関する税務上の取扱いについて（FAQ）」", href: "https://www.nta.go.jp/publication/pamph/pdf/virtual_currency_faq_03.pdf" },
  { label: "国税庁「令和8年分 確定申告特集」申告の受付", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/shinkoku-nagare/shinkoku-nagare.htm" },
  { label: "e-Gov法令検索「所得税法」（第120条・第121条）", href: "https://laws.e-gov.go.jp/law/340AC0000000033" },
  { label: "e-Gov法令検索「地方税法」（第317条の2・第317条の3・附則第7条）", href: "https://laws.e-gov.go.jp/law/325AC0000000226" },
  { label: "横浜市「市民税・県民税の申告について」", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "rule", label: "「20万円以下ならいらない」は、勤め先1か所の人の決まり" },
    { id: "count", label: "20万円は「所得」で数える" },
    { id: "baito", label: "副業がバイトなら、数え方が違う" },
    { id: "juminzei", label: "20万円以下でも、住民税の申告はいる" },
    { id: "shinkoku", label: "確定申告をするなら、20万円以下の副業も書く" },
    { id: "refund", label: "副業の報酬から所得税が引かれていたら" },
    { id: "next", label: "年明けから3月15日までにやること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p>副業を始めて年末が近づくと、「20万円以下なら確定申告はいらないって本当？」と気になる人が多いと思います。</p>
      <p className="text-lg font-bold text-foreground">
        <Em>勤め先1か所から給与をもらう人は、副業などの所得が年20万円以下なら、所得税の確定申告は原則いりません</Em>。
      </p>
      <p>ただし、次の2つに気を付けます。</p>
      <ul className={list}>
        <li>20万円は売上ではなく、売上から経費を引いた「所得」で数えます。</li>
        <li>確定申告をしない人も、<Em>住民税の申告は原則として別にいります</Em>。</li>
      </ul>
      <FukugyoChart />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="rule">「20万円以下ならいらない」は、勤め先1か所の人の決まり</ColumnH2>
        <p className="font-bold text-foreground">給与を1か所からもらい、その給与が所得税を引く対象になっている人の決まりです。</p>
        <p>国税庁の案内では、次のどちらにも当てはまる人は、所得税の確定申告をしなくてよいとされています。</p>
        <ul className={list}>
          <li>給与を1か所からもらっていて、その給与の全部が所得税を引く（源泉徴収の）対象になっている。毎月引かれた額が0円の人も含みます。給与の収入は年2,000万円以下。</li>
          <li>給与以外の所得の合計が年20万円以下。</li>
        </ul>
        <p>会社員やパートで、勤め先で年末調整を受けている人の多くが当てはまります。副業だけで生活している人（給与のない人）は、この決まりの対象ではありません。</p>
        <ColumnH3>この記事で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "確定申告", desc: "1年分の所得税を自分で計算して、税務署に出すことです。2026年分は2027年2月16日から3月15日までに出します。" },
            { term: "年末調整", desc: "1年分の所得税を、勤め先が計算し直して精算することです。" },
            { term: "所得", desc: "収入から経費などを引いた金額です。" },
            { term: "雑所得", desc: "給与や事業などのどれにも当たらない所得です。原稿料などの副業の所得の多くは、雑所得になります。" },
            { term: "住民税の申告", desc: "住んでいる市区町村に、前の年の所得を知らせる手続きです。確定申告をした人は住民税の申告をしたものとして扱われます。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="count">20万円は「所得」で数える</ColumnH2>
        <p className="font-bold text-foreground">20万円は<Em>売上から経費を引いた所得</Em>で数えます。</p>
        <ul className={list}>
          <li>所得は副業の売上や報酬の金額（所得税が引かれる前の金額）から、仕事にかかった経費を引いた金額です。</li>
          <li>副業が2つ以上あるときは、所得を合計します。副業のほかに、給与以外の所得（暗号資産の取引で出た利益など）があれば、それも合わせます。</li>
          <li>売上が20万円を超えていても、経費を引いた所得が20万円以下なら、この決まりに当てはまります。</li>
        </ul>
        <CountFigure />
        <p>経費として引けるのは、その副業のためにかかった費用です。経費を引くときは、領収書などを取っておきます。</p>
        <p>
          20万円は、確定申告がいるかどうかの線です。<Em>所得税がかかるかどうかや、家族の扶養に入れるかどうかの線とは違います</Em>。親の扶養に入っている学生などは、20万円以下の副業も扶養の判定に入ります。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="baito">副業がバイトなら、数え方が違う</ColumnH2>
        <p className="font-bold text-foreground">副業がバイトやパートなどの給与なら、<Em>経費を引かずに「収入」で数えます</Em>。</p>
        <p>勤め先が2か所以上になると、扶養控除等申告書を出していない方の給与は年末調整されません。この年末調整されなかった給与の収入（源泉徴収票の支払金額）と、給与以外の所得の合計が、年20万円を超えるかを見ます。</p>
        <p>
          20万円を超えても、申告がいらない例外があります。例外の条件は「
          <Link href="/column/baito-kakutei-shinkoku" className={link}>
            バイトやパートでも確定申告はいる？
          </Link>
          」にまとめています。
        </p>
        <p>副業もバイトで確定申告をしない人の住民税の申告は、市区町村によって案内が分かれています。横浜市のように、<span className="whitespace-nowrap">2か所以上</span>から給与をもらう人に申告を求める市区町村もあります。住んでいる市区町村の案内で確かめてください。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="juminzei">20万円以下でも、住民税の申告はいる</ColumnH2>
        <p className="font-bold text-foreground">所得税の確定申告をしない人は、<Em>20万円以下の副業でも、住民税の申告が原則いります</Em>。</p>
        <p>20万円以下で確定申告をしなくてよいのは、所得税の話です。住民税には、この決まりがありません。20万円以下の副業の所得も住民税の計算に入ります。</p>
        <JuminzeiFigure />
        <p>横浜市の案内では、給与を1か所からもらっていて、給与以外の所得が20万円以下の人に、住民税の申告を求めています。期限は毎年3月15日です。</p>
        <p>申告のしかたは市区町村によって違うので、2027年1月1日に住んでいる市区町村の案内で確かめてください。住民税がかからない人は、申告がいらない市区町村もあります。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="shinkoku">確定申告をするなら、20万円以下の副業も書く</ColumnH2>
        <p className="font-bold text-foreground">医療費控除などで確定申告をするときは、<Em>20万円以下の副業の所得も申告に含めます</Em>。</p>
        <p>20万円以下ならいらないというのは、申告をしなくてよい場合の決まりです。確定申告をする人が20万円以下の所得を書かなくてよいという意味ではありません。</p>
        <p>たとえば、次のような理由で確定申告をする人は、副業の所得も一緒に書きます。</p>
        <ul className={list}>
          <li>医療費控除を受ける</li>
          <li>住宅ローン控除を初めて受ける</li>
          <li>年の途中で勤め先をやめて、年末調整を受けていない</li>
        </ul>
        <p>確定申告をすれば、住民税の申告は別にしなくてよくなります。</p>
        <p>2026年の寄附でふるさと納税のワンストップ特例を申し込んだ人が、確定申告や住民税の申告をすると、<Em>特例は使えなくなります</Em>。その申告に、寄附した分も書きます。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="refund">副業の報酬から所得税が引かれていたら</ColumnH2>
        <p className="font-bold text-foreground">副業の報酬から所得税が引かれていた人は、確定申告をすると、<Em>その一部または全部が戻ることがあります</Em>。</p>
        <p>原稿料や講演料などは、払う側が所得税を引いてから払うことがあります。1回の支払いが100万円以下なら、引かれる割合は10.21%です。引かれたかどうかは支払いの明細などで確かめます。</p>
        <p>引かれた所得税が1年分の所得税より多ければ、確定申告で戻ります。この申告を「還付申告」といい、2027年1月1日から5年間出せます。2月16日より前でも出せます。</p>
        <p>副業の報酬から所得税が引かれていなければ、副業の分で戻る所得税はありません。</p>
      </section>

      <MidCta>
        <p>
          副業がバイトやパートの人は、給与の合計も申告がいるかに関わります。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="next">年明けから3月15日までにやること</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>2026年の副業の売上と経費を、1年分まとめます。</li>
          <li>売上から経費を引いて、所得を出します。副業が2つ以上なら合計します。</li>
          <li>図1で、確定申告がいるかを確かめます。</li>
          <li>20万円を超えたら、<Em>原則として2027年2月16日から3月15日までに確定申告をします</Em>。</li>
          <li>20万円以下で確定申告をしないときは、3月15日までに、住んでいる市区町村に住民税の申告をします。ふるさと納税をした人は、寄附した分も書きます。</li>
        </ol>
        <p>この記事は一般的な説明です。自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
