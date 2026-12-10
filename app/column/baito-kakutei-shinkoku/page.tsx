// コラム2本目（2026/12/9、毎週の自動運転で作成）。制度の中身は、社労士の立場のレビュー（Opus）と反証（Opus）を2回通した。
// 2026/12/10、ユーザーの指示でパート・派遣の節を足し、タイトルとサムネから「掛け持ち・いくらから」を外した。
// 基準は2026年分（令和8年分）。毎年の税制改正と、確定申告の期間が変わるたびに見直す。住民税の申告の条件は横浜市の案内による。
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
import { CountFigure, KakuteiChart } from "./figures"

const SLUG = "baito-kakutei-shinkoku"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return { title: `${c.title} | ${siteConfig.appName}`, description: c.description }
}

const sources = [
  { label: "国税庁 No.1900 給与所得者で確定申告が必要な人", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" },
  { label: "国税庁 No.1900 給与所得者で確定申告が必要な人（質疑応答）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900_qa.htm" },
  { label: "国税庁 No.2030 還付申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" },
  { label: "国税庁 No.1910 中途退職で年末調整を受けていないとき", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1910.htm" },
  { label: "国税庁 No.2020 確定申告", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm" },
  { label: "国税庁 No.7411 給与所得の源泉徴収票（給与支払報告書）の提出範囲と提出枚数等", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm" },
  { label: "国税庁 No.1500 雑所得", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1500.htm" },
  { label: "国税庁「令和8年分 確定申告特集」申告の受付", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/shinkoku-nagare/shinkoku-nagare.htm" },
  { label: "国税庁「スマホとマイナンバーカードでe-Tax」", href: "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/smartphone-mynaportal-etax/index.htm" },
  { label: "国税庁「マイナポータル連携」", href: "https://www.nta.go.jp/taxes/tetsuzuki/mynumberinfo/mynapo.htm" },
  { label: "e-Gov法令検索「所得税法」（第6条・第28条・第190条）", href: "https://laws.e-gov.go.jp/law/340AC0000000033" },
  { label: "e-Gov法令検索「労働者派遣法」（第2条）", href: "https://laws.e-gov.go.jp/law/360AC0000000088" },
  { label: "横浜市「市民税・県民税の申告について」", href: "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "answer", label: "年末調整を受けたなら、原則いらない" },
    { id: "part", label: "パートや派遣でも同じ？" },
    { id: "who", label: "確定申告がいるバイトは？" },
    { id: "count", label: "いくらから？ 20万円の数え方" },
    { id: "refund", label: "いらなくても、すると税金が戻ることがある" },
    { id: "juminzei", label: "住民税の申告は別にいることがある" },
    { id: "how", label: "スマホでのやり方" },
    { id: "next", label: "1月から3月15日までにやること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>年が明けると源泉徴収票を渡されて、「バイトやパートでも確定申告はいるの？」と気になる人が多いと思います。</p>
      <p className="text-lg font-bold text-foreground"><Em>1か所で働いて年末調整を受けたなら、確定申告は原則いりません</Em>。</p>
      <p>いるのは、主に次の2つの場合です。</p>
      <ul className={list}>
        <li><Em>掛け持ちで、年末調整されなかった給与とほかの所得の合計が年20万円を超えるとき</Em></li>
        <li><Em>バイトのほかに、業務委託などの所得が年20万円を超えるとき</Em></li>
      </ul>
      <p>どちらも給与から所得税を引く（源泉徴収の）対象になっている人の話です。毎月引かれた額が0円の人も含みます。</p>
      <KakuteiChart />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="answer">年末調整を受けたなら、原則いらない</ColumnH2>
        <p className="font-bold text-foreground">年末調整で1年分の所得税が精算されるので、<Em>確定申告は原則いりません</Em>。</p>
        <p>年末調整は、勤め先が1年分の所得税を計算し直して精算する手続きです。精算が済んだ人は、自分で申告しなくても所得税の手続きが終わります。</p>
        <ColumnH3>この記事で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "確定申告", desc: "1年分の所得税を自分で計算して、税務署に出すことです。2026年分は2027年2月16日から3月15日までに出します。" },
            { term: "年末調整", desc: "1年分の所得税を、勤め先が計算し直して精算することです。「扶養控除等申告書」を出した勤め先で受けます。" },
            { term: "源泉徴収票", desc: "1年間の給与と、引かれた所得税が書かれた紙です。勤め先は翌年1月31日までに渡します。年の途中でやめたときは、やめてから1か月以内に渡します。" },
            { term: "所得", desc: "収入から経費などを引いた金額です。給与の場合は、収入から給与所得控除を引きます。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="part">パートや派遣でも同じ？</ColumnH2>
        <p className="font-bold text-foreground"><Em>パートも派遣も、バイトと同じ「給与」</Em>なので、<Em>この記事の決まりがそのまま当てはまります</Em>。</p>
        <ul className={list}>
          <li>バイト・パート・派遣と呼び方が違っても、雇われて受け取る給料は、税金の上ではどれも「給与」です。</li>
          <li>派遣で働く人を雇っているのは、派遣先ではなく派遣会社です。給料を払う派遣会社が所得税を引きます。</li>
          <li>派遣会社に扶養控除等申告書を出していて、年末もその派遣会社に雇われていれば、ふつうは派遣会社で年末調整を受けます。<Em>年の途中で派遣会社との雇用契約が終わった人は、その派遣会社では年末調整されません</Em>（下の「いらなくても、すると税金が戻ることがある」）。</li>
          <li>同じ派遣会社のまま派遣先が変わっただけなら、勤め先は1か所です。<Em>2つの派遣会社から給料をもらった人や、派遣とバイトを両方している人は、勤め先が2か所以上</Em>として図1を見ます。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="who">確定申告がいるバイトは？</ColumnH2>
        <p className="font-bold text-foreground"><Em>掛け持ちの人と、バイトのほかに所得がある人は、年20万円を超えるかを見ます</Em>。</p>

        <ColumnH3>掛け持ちしている人</ColumnH3>
        <p>年末調整を受けるのは、扶養控除等申告書を出した1か所だけです。<Em>ほかの勤め先の給与は年末調整されません</Em>。</p>
        <p>年の途中で勤め先が変わった人も同じです。前の勤め先の源泉徴収票を新しい勤め先に出して、合わせて年末調整を受けた分は入りません。</p>
        <p><Em>年末調整されなかった給与の収入と、給与以外の所得の合計が年20万円を超えると、確定申告がいることがあります</Em>。</p>
        <p>ただし、例外があります。<Em>次の2つに当てはまれば、申告はいりません</Em>。</p>
        <ul className={list}>
          <li><Em>すべての給与の収入</Em>（源泉徴収票の支払金額の合計）から、社会保険料控除などの<Em>所得控除を引いた金額が150万円以下</Em>。基礎控除・医療費控除・寄附金控除・雑損控除は引きません。</li>
          <li><Em>給与以外の所得が20万円以下</Em></li>
        </ul>
        <p>
          どちらの勤め先で年末調整を受けるかは、「
          <Link href="/column/kakemochi-nenmatsu-chosei" className={link}>
            掛け持ちバイトの年末調整はどっちで受ける？
          </Link>
          」にまとめています。
        </p>

        <ColumnH3>バイトのほかに所得がある人</ColumnH3>
        <p>勤め先が1か所でも、<Em>給与以外の所得の合計が年20万円を超えると、確定申告がいります</Em>。</p>
        <p>給与以外の所得には、業務委託で受けた仕事の報酬や、原稿料などの副業の所得（雑所得）があります。</p>

        <ColumnH3>申告すると税金が戻る人は、義務にならない</ColumnH3>
        <p>上の条件に当てはまっても、<Em>確定申告をすると税金が戻る人には、申告の義務がありません</Em>。ただし、<Em>申告しないと、引かれすぎた所得税は戻りません</Em>。</p>
        <p>確定申告をしない人は、住民税の申告がいることもあります（下の「住民税の申告は別にいることがある」）。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="count">いくらから？ 20万円の数え方</ColumnH2>
        <p className="font-bold text-foreground"><Em>20万円は、給与は「収入」で、副業は「所得」で数えます</Em>。</p>
        <ul className={list}>
          <li>年末調整されなかった給与は「収入」で数えます。<Em>源泉徴収票の「支払金額」</Em>です。</li>
          <li>給与以外の副業は「所得」で数えます。売上や報酬の金額（所得税が引かれる前の金額）から、<Em>仕事にかかった経費を引いた金額</Em>です。</li>
        </ul>
        <CountFigure />
        <p><Em>20万円は、確定申告がいるかどうかの線です。所得税がかかるかどうかの線とは違います</Em>。</p>
        <p>
          2026年分は、給与だけなら年178万円以下で所得税がかかりません。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="refund">いらなくても、すると税金が戻ることがある</ColumnH2>
        <p className="font-bold text-foreground"><Em>年末調整を受けていない人は、確定申告をすると、引かれすぎた所得税が戻ることがあります</Em>。</p>
        <p>次のような人は、給与から所得税が多めに引かれたままのことがあります。</p>
        <ul className={list}>
          <li>年の途中で仕事をやめて（派遣会社との雇用契約が終わった人も含みます）、その年に次の勤め先で働いていない人</li>
          <li>扶養控除等申告書を出していない勤め先の給与（掛け持ちの少ない方など）がある人</li>
        </ul>
        <p>この申告を「還付申告」といいます。<Em>還付申告は2027年1月1日から5年間出せます</Em>。2月16日より前でも出せます。</p>
        <p>給与や報酬から<Em>所得税が1円も引かれていない人は、戻る所得税がありません</Em>。源泉徴収票が何枚かあるときは、「源泉徴収税額」を合計して見ます。</p>
        <p>確定申告をするときは、<Em>20万円以下の給与やほかの所得も含めて、すべての所得を申告します</Em>。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="juminzei">住民税の申告は別にいることがある</ColumnH2>
        <p className="font-bold text-foreground"><Em>確定申告をしない人でも、住民税の申告がいることがあります</Em>。</p>
        <p>確定申告をした人は住民税の申告をしたものとして扱われます。確定申告をしない人は、次のような場合に住民税の申告がいります（横浜市の案内から）。</p>
        <ul className={list}>
          <li><Em>2か所以上から給与をもらっている</Em></li>
          <li><Em>給与のほかに所得がある（20万円以下でも）</Em></li>
          <li><Em>年の途中でやめて、その年に次の勤め先で働いていない</Em></li>
          <li><Em>日払いなどで、源泉徴収票をもらっていない</Em></li>
        </ul>
        <p>横浜市の申告の期限は毎年3月15日です。<Em>扱いは自治体によって違う</Em>ので、2027年1月1日に住んでいる市区町村の案内で確かめてください。</p>
      </section>

      <MidCta>
        <p>
          掛け持ちしていると、年末調整されなかった方の給与に加えて、すべての給与を合わせた金額も、申告がいるかに関わります（150万円の例外など）。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="how">スマホでのやり方</ColumnH2>
        <p className="font-bold text-foreground"><Em>マイナンバーカードがあれば、スマホで申告書を作って送れます</Em>。</p>
        <p>国税庁の「確定申告書等作成コーナー」で、画面の案内に沿って金額を入れると、申告書ができます。できた申告書はe-Taxで送ります。</p>
        <ColumnH3>用意するもの</ColumnH3>
        <ul className={list}>
          <li>マイナンバーカードを読み取れるスマホ</li>
          <li>マイナンバーカード</li>
          <li>マイナンバーカードの2つの暗証番号（数字4桁と、英数字6〜16文字）</li>
          <li>マイナポータルのアプリ（マイナアプリ）</li>
          <li><Em>すべての勤め先の源泉徴収票（やめた勤め先の分も）</Em></li>
        </ul>
        <p>スマホにマイナンバーカードの機能を入れている人は、カードを読み取らなくても送れます。</p>
        <p>マイナポータルと連携すると、源泉徴収票のデータを取り込める勤め先もあります。取り込めない分は紙の源泉徴収票を見て入れます。</p>
        <p>2026年分の作成コーナーの操作の説明は、2027年1月に国税庁のサイトに載る予定です。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="next">1月から3月15日までにやること</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>2026年に働いた<Em>すべての勤め先から、源泉徴収票をもらいます</Em>。やめた勤め先の分も含めます。</li>
          <li><Em>図1で、確定申告がいるかを確かめます</Em>。</li>
          <li>いるときは、<Em>2027年2月16日から3月15日までに確定申告をします</Em>。</li>
          <li>いらないときも、<Em>年末調整を受けていない給与があれば、申告すると所得税が戻ることがあります</Em>。</li>
          <li>確定申告をしないときは、<Em>住民税の申告がいるかを、市区町村の案内で確かめます</Em>。</li>
        </ol>
        <p>この記事は一般的な説明です。自分の場合に迷うときは、税務署や市区町村の窓口で相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
