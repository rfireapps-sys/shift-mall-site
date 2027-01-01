// コラム（2026/12/31、毎週の自動運転で作成。2027/1/1公開の分）。下書きは yomiyasu-work/gakusei-baito-kakutei-shinkoku-final.md。
// 基準は2026年分（令和8年分）。一次情報の確認日は2026/12/31（yomiyasu-work の sources）。
// 社労士の立場のレビュー（Opus）2回。1回目は反証も通した。2回目は高・中なしで、低の指摘は反証を通さずに反映した。
// 2027/1/1、公開後の外部レビューのうち4件を反映（更正の請求と修正申告、扶養の賃金に含むもの、学生納付特例の所得、親が払った国民年金保険料）。反証も通した。
// 毎年の税制改正、勤労学生控除の条件、住民税の非課税の基準、社会保険の扶養の判定、確定申告の期間が変わったら見直す。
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
import { DeductionFigure, ExampleFigure, RefundChart } from "./figures"

const SLUG = "gakusei-baito-kakutei-shinkoku"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const sources = [
  { label: "国税庁 No.1130 社会保険料控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1130.htm" },
  { label: "国税庁 No.2026 確定申告を間違えたとき", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2026.htm" },
  { label: "国税庁 No.2030 還付申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" },
  { label: "国税庁 No.1175 勤労学生控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1175.htm" },
  { label: "国税庁 No.1199 基礎控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" },
  { label: "国税庁 No.1410 給与所得控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" },
  { label: "国税庁 No.1180 扶養控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" },
  { label: "国税庁 No.1177 特定親族特別控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1177.htm" },
  { label: "国税庁 No.1910 中途退職で年末調整を受けていないとき", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1910.htm" },
  { label: "国税庁 No.2520 2か所以上から給与をもらっている人の源泉徴収", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2520.htm" },
  { label: "国税庁 No.2665 年末調整の対象となる人", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm" },
  { label: "国税庁「源泉所得税の改正のあらまし（令和8年4月）」（PDF）", href: "https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf" },
  { label: "国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」（PDF）", href: "https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" },
  { label: "国税庁「令和8年分 所得税及び復興特別所得税の確定申告の手引き」（PDF）", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2026/pdf/060.pdf" },
  { label: "国税庁「令和8年分 確定申告特集」申告の受付", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/shinkoku-nagare/shinkoku-nagare.htm" },
  { label: "国税庁「確定申告書等作成コーナー」", href: "https://www.keisan.nta.go.jp/kyoutu/ky/sm/top" },
  { label: "国税庁「確定申告期に多いお問合せ事項Q&A」（Q6）", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/qa/02.htm" },
  { label: "国税庁「定額減税について」", href: "https://www.nta.go.jp/users/gensen/teigakugenzei/01.htm" },
  { label: "中央区「令和9年度から適用される個人住民税の主な改正」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/r9kaisei.html" },
  { label: "中央区「基礎控除、所得控除の種類と控除額（人的控除）」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/shotokukoujo/zintekikozyo.html" },
  { label: "中央区「住民税額の計算」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/zeigaku/keisan.html" },
  { label: "中央区「住民税がかからない方」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/kakaranaikata.html" },
  { label: "横浜市「市民税・県民税の申告について」", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html" },
  { label: "e-Gov法令検索「所得税法」（第2条・第82条・第122条）", href: "https://laws.e-gov.go.jp/law/340AC0000000033" },
  { label: "e-Gov法令検索「地方税法」（第34条・第314条の2・第317条の3）", href: "https://laws.e-gov.go.jp/law/325AC0000000226" },
  { label: "日本年金機構「従業員が家族を被扶養者にするとき」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html" },
  { label: "日本年金機構「19歳以上23歳未満の方の被扶養者認定における年間収入要件」", href: "https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html" },
  { label: "厚生労働省「労働契約内容による年間収入が基準額未満である場合の被扶養者の認定における年間収入の取扱いに係るQ&A」（PDF）", href: "https://www.mhlw.go.jp/content/001678029.pdf" },
  { label: "日本年金機構「国民年金保険料の学生納付特例制度」", href: "https://www.nenkin.go.jp/service/kokunen/menjo/20150514.html" },
  { label: "日本年金機構「短時間労働者に対する健康保険・厚生年金保険の適用の拡大」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/tanjikan.html" },
  { label: "相模原市「市・県民税の申告と所得税の確定申告について」", href: "https://www.city.sagamihara.kanagawa.jp/kurashi/zeikin/jyuminzei_kojin/1013124/index.html" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"
const answer = "font-bold text-foreground"

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "withheld", label: "「源泉徴収税額」が0円なら、戻る所得税はない" },
    { id: "full", label: "給与の合計が178万円以下なら、全額戻る" },
    { id: "kinro", label: "勤労学生控除で差が出るのは住民税" },
    { id: "past", label: "2022年分と2023年分は、所得税も変わる" },
    { id: "oya", label: "申告しても、それだけで親の扶養からは外れない" },
    { id: "period", label: "2027年1月1日から2031年12月31日まで出せる" },
    { id: "steps", label: "源泉徴収票をそろえてから、申告を送るまで" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p>バイトの給与明細や源泉徴収票を見て、「引かれた税金は戻ってくるの？」と気になる学生は多いと思います。</p>
      <p className="text-lg font-bold text-foreground">
        <Em>2026年の収入が給与だけで合計178万円以下なら、引かれた所得税は確定申告をすると全額戻ります</Em>。
      </p>
      <p>所得税が引かれていない人は、申告しても戻るお金がありません。年末調整で、もう戻っている人もいます。</p>
      <p>「勤労学生控除」は2026年分では戻る所得税を増やしません。役に立つのは主に住民税です。</p>
      <p>この記事は日本に住んでいて、収入が給与だけの学生に向けた説明です。</p>
      <RefundChart />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="withheld">「源泉徴収税額」が0円なら、戻る所得税はない</ColumnH2>
        <p className={answer}>戻るのは、給与から引かれた所得税だけです。</p>
        <p>まず、源泉徴収票の「源泉徴収税額」の欄を見ます。<Em>全部の勤め先の票でこの欄が0円なら、申告しても戻る所得税はありません</Em>。</p>
        <ColumnH3>所得税が引かれたままになりやすい学生</ColumnH3>
        <ul className={list}>
          <li>扶養控除等申告書を出していない勤め先がある人。給与が少ない月でも所得税が引かれます。掛け持ちの2か所目がよくある例です。</li>
          <li>年の途中でバイトを辞めて、その年に次の勤め先で働いていない人。原則として、年末調整を受けていません。</li>
        </ul>
        <p>扶養控除等申告書を出した勤め先では、給与が月払いなら、社会保険料を引いたあとの額が10万5,000円未満の月は、所得税が引かれません（2026年分）。</p>
        <p>その勤め先で年末調整も受けた人は、所得税の精算が済んでいます。ほかに給与がなければ、戻る分は勤め先から受け取っています。</p>
        <p>源泉徴収票をまだ受け取っていない人は、「<Link href="/column/baito-gensen-choshuhyo" className={link}>バイトの源泉徴収票はいつもらえる？</Link>」を見てください。</p>
        <ColumnH3>この記事で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "源泉徴収", desc: "勤め先が給与から所得税を引いて、本人の代わりに国に納めることです。" },
            { term: "扶養控除等申告書", desc: "給与から引く所得税の計算と、年末調整のために、勤め先に出す書類です。同じ時期に2\u2060か\u2060所以上で働いていても、1\u2060か\u2060所にしか出せません。" },
            { term: "還付申告", desc: "引かれすぎた所得税を返してもらうための確定申告です。" },
            { term: "勤労学生控除", desc: "働いて収入を得ている学生の、税金の計算のもとになる金額を減らす仕組みです。所得税では27万円、住民税では26万円を引きます。" },
            { term: "所得", desc: "収入から経費などを引いた金額です。給与の場合は、収入から給与所得控除を引きます。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="full">給与の合計が178万円以下なら、引かれた所得税は全額戻る</ColumnH2>
        <p className={answer}>2026年分は給与だけで年178万円以下なら、1年分の所得税が0円になるからです。</p>
        <p>178万円はだれでも引ける2つの控除を足した金額です。</p>
        <ul className={list}>
          <li>給与所得控除：74万円（給与が年220万円以下の場合）</li>
          <li>基礎控除：104万円（所得が489万円以下の場合）</li>
        </ul>
        <p>たとえば、扶養控除等申告書を出さずに、1か所で月8万円のバイトを1年続けた人は、次のようになります。</p>
        <ExampleFigure />
        <p><Em>178万円は全部の勤め先の給与を足して見ます</Em>。手取りではなく、源泉徴収票の「支払金額」の合計です。</p>
        <p>178万円を超えた人も、引かれた額が1年分の所得税より多ければ、差額が戻ります。逆に、足りない分を納めることもあります。申告がいるかどうかは、「<Link href="/column/baito-kakutei-shinkoku" className={link}>バイトやパートでも確定申告はいる？</Link>」で確かめてください。</p>
      </section>

      <MidCta>
        <p>戻るかどうかは1年分の給与の合計で変わります。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。</p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="kinro">勤労学生控除で差が出るのは所得税ではなく住民税</ColumnH2>
        <p className={answer}><Em>2026年分の所得税は、勤労学生控除を使っても戻る額が増えません</Em>。住民税は安くなることがあります。</p>
        <p>勤労学生控除を使えるのは、給与だけなら年163万円以下の学生です。給与が178万円以下なら、控除を使わなくても所得税は0円です。そのため、控除を足しても所得税は変わりません。</p>
        <DeductionFigure />
        <ColumnH3>対象になる学生</ColumnH3>
        <p>次のすべてに当てはまる人です。2026年分は2026年12月31日の時点で見ます。</p>
        <ul className={list}>
          <li>大学、高校、高等専門学校などの学生。専修学校や各種学校は、一定の課程だけが対象です。</li>
          <li>バイトなど、自分が働いて得た所得がある。</li>
          <li>1年の所得の合計が89万円以下（給与だけなら163万円以下）。</li>
          <li>働いて得たもの以外の所得（配当など）が10万円以下。</li>
        </ul>
        <p>自分の学校が対象か分からないときは、学校の窓口で確かめます。2026年の途中で卒業し、12月31日に学生ではなかった人は対象になりません。その場合も、引かれすぎた所得税は確定申告で戻ります。</p>
        <ColumnH3>給与が119万円を超えた人は、住民税を確かめる</ColumnH3>
        <p>東京23区などでは、養っている家族がいない人の場合、2026年の給与が119万円以下なら住民税がかかりません。この金額は市区町村によって変わります。</p>
        <p><Em>給与が119万円を超えて163万円以下の学生は、勤労学生控除で住民税が安くなることがあります</Em>。2026年の収入にかかる住民税は、2027年度に納めます。</p>
        <p>たとえば、給与が年140万円の場合です。</p>
        <ul className={list}>
          <li>所得は140万円から給与所得控除の74万円を引いた66万円です。</li>
          <li>住民税の基礎控除43万円と勤労学生控除26万円を足すと、69万円です。</li>
          <li>引ける金額のほうが大きいので、所得に応じてかかる「所得割」は0円です。</li>
          <li>控除を使わないと、残りの23万円に所得割がかかります。</li>
        </ul>
        <p>控除を使えば、給与143万円までは、同じように所得割が0円です。</p>
        <p>ただし、定額でかかる「均等割」と森林環境税は残ります。東京23区では合わせて年5,000円です。</p>
        <p>2027年1月1日の時点で18歳未満の人は、基準が別です。2026年の所得が135万円以下（給与だけなら209万円以下）なら、住民税はかかりません。</p>
        <p>扶養控除等申告書の「勤労学生」の欄に書き、その勤め先で年末調整を受けた人は、控除を受けています。<Em>それ以外の人は、確定申告か住民税の申告で控除を受けます</Em>。</p>
        <p>確定申告をする人は、所得税の額が変わらなくても、申告書に勤労学生控除を書きます。その内容が住民税の計算に使われ、住民税の申告を別に出す必要はありません。</p>
        <p>住民税の申告は2027年1月1日に住んでいる市区町村に出します。横浜市の場合、2027年度分の期限は2027年3月15日で、勤労学生控除を受ける人は学生証などを用意します。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="past">2022年分と2023年分は、勤労学生控除で所得税も変わる</ColumnH2>
        <p className={answer}>この2年分は給与だけで年103万円を超えて130万円以下なら、控除を使うと所得税が0円になります。</p>
        <p>当時は控除を使わない場合、所得税がかからない給与は103万円まででした。103万円以下の人は、控除を使わなくても、引かれた所得税が申告で全額戻ります。</p>
        <p>控除を書き忘れて所得税が引かれたままの人は、今からでも申告できます。期限は<Em>まだ申告していなければ、2022年分は2027年12月31日まで、2023年分は2028年12月31日まで</Em>です。学生だったかどうかはその年の12月31日の時点で見ます。</p>
        <p>2024年分と2025年分は、給与だけの学生なら、勤労学生控除を使っても所得税は変わりません。2024年分には1人最大3万円の定額減税があり、2025年分は給与160万円以下なら所得税がかからないためです。引かれすぎた所得税があれば、この2年分も申告すると戻ります。</p>
        <p>すでに確定申告をした年の分で、所得税を多く納めていたときや、戻る額が少なかったときは、「更正の請求」という手続きで直します。反対に、納める額が少なかったときや、戻る額が多すぎたときは「修正申告」をします。控除を足しても所得税の額が変わらない年は、更正の請求はできません。</p>
        <p>住民税は2024年分と2025年分も勤労学生控除で安くなることがあります。還付の申告をする人は控除も書きます。申告をしない人と、申告したときに控除を書き忘れた人は、市区町村に確かめてください。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="oya">確定申告をしても、それだけで親の扶養からは外れない</ColumnH2>
        <p className={answer}>扶養に入れるかは、主に収入の額で決まります。確定申告をしたかどうかでは決まりません。</p>
        <p>税金の扶養と社会保険の扶養は、基準の金額が違います。</p>
        <ColumnH3>親の税金の扶養</ColumnH3>
        <p>2026年の給与の合計で見ます。親と生計を一にしていて、収入が給与だけの場合の金額です。</p>
        <ul className={list}>
          <li>136万円以下：親が扶養控除を受けられます（2026年12月31日に16歳以上の子）。</li>
          <li>136万円を超えて197万円以下：2026年12月31日に19〜22歳なら、親は特定親族特別控除を受けられます。子の給与が159万円以下なら、親の所得税の控除額は扶養控除と同じ63万円です。159万円を超えると段階的に減ります。</li>
          <li>136万円を超えて19〜22歳でない人と、197万円を超えた人：親はどちらの控除も受けられません。</li>
        </ul>
        <p>勤労学生控除を使っても、この金額は変わりません。<Em>給与が163万円以下で勤労学生控除を受けられても、親の扶養控除の基準は136万円のまま</Em>です。</p>
        <ColumnH3>親の社会保険の扶養</ColumnH3>
        <p>親が勤め先の健康保険に入っている場合の話です。これからの1年間の収入の見込みで見ます。</p>
        <ul className={list}>
          <li>130万円未満（その年の12月31日に19〜22歳なら150万円未満）が基準です。</li>
          <li>ほかに、同居なら原則として親の収入の半分未満、別居なら仕送りの額未満という条件もあります。</li>
          <li>給与だけの人は、労働契約の内容で判定されることがあります。このときは、契約に書かれた手当や賞与も収入に入ります。契約に書かれていない残業代は、原則として入りません。契約で働く時間が決まっていない人や、契約期間が1年未満の人は、給与明細などで判定されます。掛け持ちの人は、全部の勤め先の収入を足して見ます。</li>
        </ul>
        <p>働く時間と日数が正社員の4分の3以上になるなどして、自分が勤め先の社会保険に入ると、金額にかかわらず親の扶養から外れます。くわしくは「<Link href="/income-walls" className={link}>年収の壁の早見ガイド</Link>」にまとめています。</p>
        <p>親の健康保険の扶養に入っていても、20歳以上の学生は、自分が厚生年金に入っていなければ国民年金の保険料がかかります。本人の所得が一定額以下の学生は、申請すると納付が猶予される制度（学生納付特例）を使えます。見るのは、猶予を受ける年度の前の年の所得です。親の所得は関係ありません。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="period">還付の申告は、2027年1月1日から2031年12月31日まで</ColumnH2>
        <p className={answer}>2026年分の還付申告は2月16日を待たずに出せます。</p>
        <p>2月16日から3月15日までは2026年分の確定申告の期間です。税金が戻るだけの人は、この期間の前でもあとでも申告できます。</p>
        <p>ただし、住民税の勤労学生控除も受けたい人は、3月15日までに申告しておくと安心です。住民税の額は、申告の内容をもとに市区町村が決めるためです。過ぎても申告できますが、最初の住民税の通知に間に合わず、あとから税額が変わることがあります。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="steps">源泉徴収票をそろえてから、還付の申告を送るまで</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>2026年に働いた全部の勤め先から、源泉徴収票をもらいます。辞めた勤め先の分も含めます。</li>
          <li>「源泉徴収税額」と「支払金額」を、それぞれ合計します。前の勤め先の分が入っている票は、二重に足しません。</li>
          <li>引かれた所得税があれば、国税庁の「確定申告書等作成コーナー」で申告書を作ります。<Em>全部の給与と、ほかの所得も入れます</Em>。2026年分の確定申告書等作成コーナーは、2027年1月4日の午前8時30分ごろから使える予定です。</li>
          <li>勤労学生控除の対象なら、控除も入れます。専修学校や各種学校などの人は、学校が出す証明書がいります。自分で国民年金保険料を払った人は、社会保険料控除も入れます。親が代わりに払った分は、自分の申告には入れません。親と生計を一にしていれば、払った親が社会保険料控除を受けられます。</li>
          <li>戻るお金を受け取る口座を書いて、申告書を送ります。口座は自分の名義のものにします。</li>
          <li>確定申告をしない人は、住民税の申告がいるかを市区町村の案内で確かめます。給与が119万円を超えて163万円以下なら、勤労学生控除を受けているかも見ます（2027年1月1日に18歳未満で、給与209万円以下の人は住民税がかからないので、控除の確認は不要です）。</li>
          <li>1年分の給与の合計を親に伝えます。親の控除が変わることがあるためです。</li>
        </ol>
        <p>スマホでのやり方と用意するものは、「<Link href="/column/baito-kakutei-shinkoku" className={link}>バイトやパートでも確定申告はいる？</Link>」にまとめています。</p>
        <p>この記事は一般的な説明です。自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
