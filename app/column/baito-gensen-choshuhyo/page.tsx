// コラム（2026/12/23、毎週の自動運転で作成）。制度の中身は、社労士の立場のレビュー（Opus）と反証（Opus）を2回通した。
// 基準は2026年分（令和8年分）。毎年の税制改正、源泉徴収票の手引、確定申告の期間が変わったら見直す。
// 2026年分の交付期限「2027年2月1日」は、国税庁の法定調書の手引の記載による。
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
import { MissingFigure, WhenFigure } from "./figures"

const SLUG = "baito-gensen-choshuhyo"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const sources = [
  { label: "国税庁 No.7411「給与所得の源泉徴収票」の提出範囲と提出枚数等", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm" },
  { label: "国税庁 No.2520 2か所以上から給与をもらっている人の源泉徴収", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2520.htm" },
  { label: "国税庁 No.2674 中途就職者の年末調整", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm" },
  { label: "国税庁 No.2030 還付申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" },
  { label: "国税庁「令和8年分 確定申告特集」申告の受付", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/shinkoku-nagare/shinkoku-nagare.htm" },
  { label: "国税庁「F5-4 源泉徴収票不交付の届出手続」", href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100017.htm" },
  { label: "国税庁「『源泉徴収票不交付の届出書』を提出される前に、ご確認ください。」（PDF）", href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf" },
  { label: "国税庁「源泉徴収票不交付の届出書」記載例（PDF）", href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/r08/kisai_shinsei04.pdf" },
  { label: "国税庁「給与所得の源泉徴収票等の電磁的方法による提供（電子交付）に係るQ&A」", href: "https://www.nta.go.jp/publication/pamph/hotei/denshikofu-qa/answer.htm" },
  { label: "国税庁「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」給与所得の源泉徴収票の章（PDF）", href: "https://www.nta.go.jp/publication/pamph/hotei/tebiki2026/PDF/02.pdf" },
  { label: "国税庁「源泉徴収票等の添付が不要となりました」（PDF）", href: "https://www.nta.go.jp/publication/pamph/pdf/0019003-121_01.pdf" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"
const answer = "font-bold text-foreground"

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "when", label: "続けて働く人は1月31日、辞めた人は1か月以内" },
    { id: "all", label: "金額が少なくても、掛け持ち先からももらえる" },
    { id: "quit", label: "辞めた勤め先の分は、年末調整か確定申告で使う" },
    { id: "missing", label: "もらえないときは、勤め先に頼んでから税務署へ" },
    { id: "read", label: "見る欄は、支払金額と源泉徴収税額" },
    { id: "january", label: "1月のうちに、働いた勤め先の分をそろえる" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p>年末が近づくと、「源泉徴収票はいつもらえるの？」と気になる人が多いと思います。</p>
      <p className="text-lg font-bold text-foreground">
        <Em>バイトの源泉徴収票は翌年の1月31日までにもらいます</Em>。
      </p>
      <p>2027年1月31日は日曜日で、国税庁の手引では、2026年分は2027年<span className="whitespace-nowrap">2月1日</span>までとされています。</p>
      <p>
        <Em>年の途中で辞めた人は辞めた日から<span className="whitespace-nowrap">1か月以内</span></Em>です。翌年の1月を待つ必要はありません。
      </p>
      <WhenFigure />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="when">続けて働く人は1月31日、辞めた人は1か月以内</ColumnH2>
        <p className={answer}>勤め先には、この期限までに源泉徴収票を渡す義務があります。</p>
        <p>期限は所得税法という法律で決まっています。早めに渡す勤め先もあるので、受け取る日は勤め先によって違います。</p>
        <ColumnH3>給与明細とは別の書類</ColumnH3>
        <ul className={list}>
          <li>給与明細は、給与が支払われるたびに受け取る明細です。</li>
          <li>源泉徴収票は1年分の給与と所得税をまとめた書類です。</li>
        </ul>
        <p>給与明細が毎月そろっていても、源泉徴収票は別に受け取ります。</p>
        <ColumnH3>紙ではなく、データで渡されることもある</ColumnH3>
        <p>勤め先は、本人の承諾を得れば、源泉徴収票をデータで渡せます。</p>
        <p>勤め先が「期限までに返事がなければ、承諾したものとみなします」と前もって知らせている場合もあります。このときは、返事をしないと承諾した扱いになります。</p>
        <p>紙で届かないときは、勤め先のアプリやWeb明細も確かめます。紙でほしいときは、勤め先に頼めば紙で受け取れます。</p>
        <ColumnH3>この記事で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "源泉徴収票", desc: "1年分の給与の総額と、所得税の額などが書かれた書類です。正式な名前は「給与所得の源泉徴収票」です。" },
            { term: "年末調整", desc: "1年分の所得税を、勤め先が計算し直して精算することです。" },
            { term: "扶養控除等申告書", desc: "給与から引く所得税の計算と、年末調整のために、勤め先に出す書類です。同じ時期に2\u2060か\u2060所以上で働いていても、1\u2060か\u2060所にしか出せません。" },
            { term: "確定申告", desc: "1年分の所得税を自分で計算して、税務署に出すことです。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="all">金額が少なくても、掛け持ち先からももらえる</ColumnH2>
        <p className={answer}>
          雇われて給与をもらっていれば、<Em>金額にかかわらず、勤め先ごとに受け取れます</Em>。
        </p>
        <ul className={list}>
          <li>パートやアルバイトも対象です。日払いの給与でも、渡す義務は同じです。</li>
          <li>
            <span className="whitespace-nowrap">2か所</span>で働いた人は<span className="whitespace-nowrap">2か所</span>からそれぞれ受け取ります。
          </li>
          <li>年末調整を受けていない勤め先からも受け取れます。</li>
        </ul>
        <p>給与が少ないと、勤め先が税務署に源泉徴収票を出さなくてよい場合があります。これは税務署に出すかどうかの決まりです。本人に渡す義務はなくなりません。</p>
        <p>業務委託など、雇用契約ではない仕事の報酬には、給与所得の源泉徴収票は出ません。</p>
      </section>

      <MidCta>
        <p>
          掛け持ちの総収入の見込みは{siteConfig.appName}でまとめて確認できます。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="quit">辞めた勤め先の分は、年末調整か確定申告で使う</ColumnH2>
        <p className={answer}>
          <Em>新しい勤め先の年末調整に出すか、確定申告をするときに金額を入力します</Em>。
        </p>
        <ColumnH3>新しい勤め先の年末調整に出すとき</ColumnH3>
        <p>年の途中で勤め先を変えた人は、前の勤め先の源泉徴収票を新しい勤め先に出します。前の給与も合わせて、年末調整を受けるためです。</p>
        <p>これは、前の勤め先にも新しい勤め先にも、扶養控除等申告書を出していた場合の話です。申告書を出していなかった勤め先の給与は、同時の掛け持ちでも、先に辞めた所でも合算されません。</p>
        <p>前の勤め先の給与を確かめられないと、新しい勤め先では年末調整を受けられません。その場合の精算は自分でする確定申告で行います。申告がいるかは、この節の終わりで紹介する記事で確かめます。</p>
        <ColumnH3>確定申告をするとき</ColumnH3>
        <p>申告書に源泉徴収票を付ける必要はありません。ただし、書かれた金額を申告書に入力するので、手元に置いておきます。</p>
        <p>
          <Em>前の勤め先の分も合わせて年末調整を受けた人は、前の分を二重に足さないようにします</Em>。新しい勤め先の源泉徴収票の金額に、前の勤め先の給与や社会保険料も入っているからです。
        </p>
        <p>合算されたかどうかは新しい勤め先の源泉徴収票の「摘要」欄で確かめます。合算した場合は、前の勤め先の名前や支払金額などがここに書かれます。</p>
        <p>
          確定申告がいるかどうかは、「
          <Link href="/column/baito-kakutei-shinkoku" className={link}>
            バイトやパートでも確定申告はいる？
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="missing">もらえないときは、勤め先に頼んでから税務署へ</ColumnH2>
        <p className={answer}>
          まず勤め先に頼み、<Em>期限を過ぎても渡されないときは、税務署に「源泉徴収票不交付の届出書」を出せます</Em>。
        </p>
        <MissingFigure />
        <ColumnH3>頼んだ記録を残す</ColumnH3>
        <p>頼む方法は、直接会う、電話、文書のどれでもかまいません。次の5つをメモに残します。</p>
        <ul className={list}>
          <li>いつ頼んだか</li>
          <li>どこで頼んだか</li>
          <li>誰に頼んだか</li>
          <li>どの方法で頼んだか</li>
          <li>どんなやりとりをしたか（相手の返事も）</li>
        </ul>
        <ColumnH3>税務署に届け出る</ColumnH3>
        <p>届出書は住所地などを受け持つ税務署に出します。e-Taxソフトでも、書面でも出せます。</p>
        <p>頼んだ記録と、手元に給与明細があればその写しを付けます。届出書には、自分の名前を勤め先に伝えてよいかを選ぶ欄があります。</p>
        <p>
          届け出ると、税務署が勤め先に、源泉徴収票を渡すよう指導します。ただし、この指導に法律上の拘束力はなく、<Em>届け出ても、必ず受け取れるとは限りません</Em>。それでも、勤め先が源泉徴収票を渡す義務はなくなりません。届け出たあとも、自分から勤め先に頼み続けます。
        </p>
        <p>確定申告がいる人は、源泉徴収票が届かなくても、申告の期限（2027年3月15日）の前に、給与明細を持って税務署に相談します。</p>
        <ColumnH3>なくしたときは、届出ではなく再発行を頼む</ColumnH3>
        <p>一度受け取った源泉徴収票をなくしたときは、この届出の対象になりません。勤め先に再発行を頼みます。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="read">見る欄は、支払金額と源泉徴収税額</ColumnH2>
        <p className={answer}>この2つの欄で、1年分の給与の総額と所得税の額が分かります。</p>
        <ul className={list}>
          <li>
            <strong className="text-foreground">支払金額</strong>：その年の給与の総額です。<Em>手取りではなく、税金や社会保険料が引かれる前の金額</Em>です。
          </li>
          <li>
            <strong className="text-foreground">源泉徴収税額</strong>：年末調整を受けた人は、精算したあとの1年分の所得税です。受けていない人は、給与から引く所得税の合計です。どちらも復興特別所得税を含みます。
          </li>
        </ul>
        <p>確定申告では、「社会保険料等の金額」など、ほかの欄の金額も入力します。</p>
        <ColumnH3>年末調整を受けたかを確かめる</ColumnH3>
        <p>
          「給与所得控除後の金額」と「所得控除の額の合計額」は、年末調整をした人だけに書かれる欄です。<Em>2つとも空欄なら、その勤め先では年末調整を受けていないと考えられます</Em>。
        </p>
        <p>年末調整を受けていない人は、確定申告をすると所得税が戻ることがあります。2026年分は2027年1月1日から5年間申告できます。給与からも報酬からも所得税が引かれていない人は、戻る所得税がありません。</p>
        <ColumnH3>学生は、全部の勤め先の支払金額を足す</ColumnH3>
        <p>
          親の税金の扶養に入れるかは、全部の勤め先の給与を合わせて見ます。2026年分は、<Em>収入が給与だけなら、合計136万円以下が扶養控除の基準</Em>です。前の勤め先の分が入っている票は、ここでも二重に足しません。
        </p>
        <p>
          その年の12月31日時点で<span className="whitespace-nowrap">19〜22歳</span>の人は、収入が給与だけの場合、136万円を超えても197万円以下なら、親が別の控除（特定親族特別控除）を受けられます。親の所得税の控除額は、159万円までは変わらず、それを超えると段階的に減ります。
        </p>
        <p>
          社会保険の扶養は、基準が別です。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="january">1月のうちに、働いた勤め先の分をそろえる</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>2026年に給与をもらった勤め先を、辞めた所も含めて全部書き出します。</li>
          <li>受け取った源泉徴収票と照らし合わせます。前の勤め先の票を新しい勤め先に出した人は、新しい票の「摘要」欄に前の分が書かれているかを見ます。書かれていれば、前の分は新しい票に含まれています。</li>
          <li>
            足りない分を勤め先に頼みます。<Em>辞めて<span className="whitespace-nowrap">1か月</span>を過ぎた勤め先の分は、1月31日を待たずに頼みます</Em>。
          </li>
          <li>続けて働いている勤め先の分が2027年2月1日を過ぎても届かないときも、勤め先に頼みます。それでも渡されなければ、税務署に届け出ます。</li>
          <li>年末調整を受けていない給与や、給与以外の所得がある人は、確定申告がいるかを確かめます。</li>
          <li>確定申告をしない人は、住民税の申告がいるかを、2027年1月1日に住んでいる市区町村の案内で確かめます。</li>
        </ol>
        <p>この記事は一般的な説明です。自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
