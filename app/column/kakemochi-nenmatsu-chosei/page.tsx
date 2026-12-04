// コラム1本目（2026/12/4）。制度の中身は、社労士の立場のレビュー（Sonnet）と反証（Opus）を通した。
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
    { id: "answer", label: "先に答え：年末調整は1か所だけで受ける" },
    { id: "which", label: "どっちで受ける？" },
    { id: "smaller", label: "少ない方の勤め先では、何を出す？" },
    { id: "kakutei", label: "確定申告が必要になるのはどんなとき？" },
    { id: "juminzei", label: "住民税の申告が必要になることがある" },
    { id: "quit", label: "年の途中で片方をやめたときは？" },
    { id: "summary", label: "まとめ" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={
        <>
          {columnBreadcrumb(c)}
          <CategoryBadge>{c.category}</CategoryBadge>
          <div className="h-3" />
        </>
      }
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>
        バイトを掛け持ちしていると、年末調整の書類を2か所から渡されて、どちらに出せばいいのか迷います。先に答えを書くと、年末調整を受けられるのは「扶養控除等申告書」を出した1か所だけです。もう1か所の給与は年末調整されないので、金額によっては自分で確定申告をします。
      </p>
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="answer">先に答え：年末調整は1か所だけで受ける</ColumnH2>
        <ul className={list}>
          <li>「給与所得者の扶養控除等（異動）申告書」は、2か所以上から給与をもらっていても、どれか1か所にしか出せません。</li>
          <li>年末調整を受けられるのは、この申告書を出した勤め先だけです。申告書を出した勤め先の給与を「主たる給与」、もう1か所の給与を「従たる給与」と呼びます。</li>
          <li>従たる給与は原則として年末調整ができません。税金の過不足は自分で確定申告をして精算します。</li>
          <li>従たる給与とほかの所得の合計が年20万円以下なら、所得税の確定申告は原則として要りません。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="which">どっちで受ける？ まず、今年どちらに出したかを確かめる</ColumnH2>
        <p>
          扶養控除等申告書はふつう、その年の最初の給与をもらう前に出します。働き始めたときに勤め先で書いた人は、その勤め先がすでに年末調整を受ける側です。年末に渡された申告書は用紙の上の「令和○年分」を見て、今年の分か来年の分かを確かめます。
        </p>
        <p>
          出せるのは1か所だけですが、どちらに出すかは自分で選べます。まだどちらにも出していない人や、来年の分を出す人は、次の考え方が参考になります。
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>12月まで働く方に出します。年の途中でやめた勤め先では、原則として年末調整を受けられません。</li>
          <li>
            迷ったら、年間の収入が多い方に出します。申告書を出していない勤め先では、税額表の「乙欄」で税金を計算します。乙欄は基礎控除や扶養控除などを差し引く前提になっていないので、毎月の所得税が多めに引かれます。収入が多い方が乙欄になると、引かれすぎる金額も大きくなります。
          </li>
          <li>
            少ない方の収入が年20万円以下に収まれば、所得税の確定申告が要らない場合があります（くわしくは下の「
            <a href="#kakutei" className={link}>
              確定申告が必要になるのはどんなとき？
            </a>
            」）。
          </li>
        </ol>
        <p>
          これは国税庁の仕組みから考えたひとつの目安で、決まりではありません。日払いで「丙欄」が使われる勤め先では、申告書そのものを出す必要がありません。
        </p>

        <ColumnH3>乙欄だと、少ない給与からも所得税が引かれる</ColumnH3>
        <p>令和8年分（2026年分）の月額表で、社会保険料などを引いたあとの月の給与が10万円のときを比べます。</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm md:text-base">
            <thead>
              <tr className="border-b-2 border-ink text-foreground">
                <th scope="col" className="py-2 pr-4 font-bold">申告書</th>
                <th scope="col" className="py-2 pr-4 font-bold">使う欄</th>
                <th scope="col" className="py-2 font-bold">月10万円のときの所得税</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2 pr-4">出している勤め先</td>
                <td className="py-2 pr-4">甲欄（扶養親族等0人）</td>
                <td className="py-2 font-bold text-foreground">0円</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-4">出していない勤め先</td>
                <td className="py-2 pr-4">乙欄</td>
                <td className="py-2 font-bold text-red">3,063円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          乙欄では、甲欄なら0円になる10万5,000円未満の給与でも、その3.063%が引かれます（月払いの場合。日払いなどは日額表を使います）。引かれすぎた所得税は確定申告（還付申告）をすると戻ることがあります。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="smaller">少ない方の勤め先では、何を出す？</ColumnH2>
        <ul className={list}>
          <li>扶養控除等申告書は出しません。もう一方に出しているなら、「ほかの勤め先で年末調整を受けます」と伝えます。</li>
          <li>保険料控除申告書など、年末調整のための書類も年末調整を受けない勤め先には出しません。</li>
          <li>間違えて両方に出してしまったときは、どちらで年末調整を受けるかを両方の勤め先に伝えて、相談します。</li>
          <li>年が明けると、それぞれの勤め先から「源泉徴収票」を受け取ります。確定申告で2か所分とも使うので、取っておきます。</li>
        </ul>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="kakutei">確定申告が必要になるのはどんなとき？</ColumnH2>
        <p>2か所から給与をもらっていて、次の合計が年20万円を超えると、原則として確定申告が必要です。</p>
        <ul className={list}>
          <li>年末調整を受けなかった給与の収入金額</li>
          <li>給与と退職金以外の所得（副業の雑所得など）</li>
        </ul>
        <p>給与の収入金額は源泉徴収票の「支払金額」です。非課税の通勤手当は入りません。</p>
        <p>
          ただし例外があります。2か所の給与の収入金額の合計から、一部の所得控除（雑損控除・医療費控除・寄附金控除・基礎控除を除く）を引いた金額が150万円以下で、給与以外の所得が20万円以下なら、確定申告は要りません。
        </p>

        <ColumnH3>確定申告が要らなくても、すると戻ることがある</ColumnH3>
        <p>
          確定申告が要らない人でも、乙欄で引かれすぎた所得税は確定申告（還付申告）をすると戻ることがあります。還付申告は翌年の1月1日から5年間出せます。
        </p>
        <p>
          確定申告をするときは、20万円以下の給与やほかの所得も含めて、すべて申告します。2026年分の確定申告の期間は2027年2月16日から3月15日までです。
        </p>

        <ColumnH3>2か所とも申告書を出していないとき</ColumnH3>
        <p>
          どちらにも申告書を出していないと、どちらの給与も年末調整を受けません。この場合は、2か所の給与の収入金額を合わせて、20万円を超えるかで考えます。
        </p>

        <ColumnH3>20万円は、確定申告の要・不要だけの線</ColumnH3>
        <p>
          年20万円は、確定申告が必要かどうかを見るための線です。親の扶養に入れるかや、社会保険の扶養に入れるかなどは、2か所の収入を合わせて見ます。くわしくは「
          <Link href="/income-walls" className={link}>
            年収の壁の早見ガイド
          </Link>
          」にまとめています。
        </p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="juminzei">住民税の申告が必要になることがある</ColumnH2>
        <p>
          所得税の確定申告が要らない場合でも、住民税の申告は別です。横浜市などの自治体では、2か所以上から給与をもらっていて、年末調整されなかった給与とほかの所得の合計が20万円以下の人にも、住民税の申告を求めています。確定申告をした人は住民税の申告をしたものとして扱われます。
        </p>
        <p>扱いは自治体によって違います。2027年1月1日に住んでいる市区町村の案内で確かめてください。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="quit">年の途中で片方をやめたときは？</ColumnH2>
        <ul className={list}>
          <li>年末調整を受ける方（申告書を出した方）を、12月に支払われる給与を受け取る前にやめると、そこでは原則として年末調整を受けられません。</li>
          <li>残る勤め先に新しく申告書を出して年末調整を受けられるかは、勤め先に確かめます。受けられない場合は、確定申告で精算します。</li>
          <li>少ない方をやめた場合も、やめた勤め先から源泉徴収票を受け取っておきます。確定申告が必要かどうかを判断するときに使います。</li>
        </ul>
      </section>

      <MidCta>
        <p>
          少ない方の収入が年20万円を超えそうかは、2つの勤め先の収入を合わせて見ておくと分かりやすくなります。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。見込みなので、実際の金額は給与明細や源泉徴収票で確かめます。
        </p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="summary">まとめ</ColumnH2>
        <ul className={list}>
          <li>年末調整は扶養控除等申告書を出した1か所だけで受けます。</li>
          <li>まだ出していないなら、12月まで働く方、迷ったら収入が多い方に出します。</li>
          <li>少ない方の給与とほかの所得が年20万円を超えると、原則として確定申告が必要です。</li>
          <li>確定申告が要らなくても、引かれすぎた所得税は還付申告で戻ることがあります。</li>
          <li>住民税の申告は市区町村の案内で確かめます。</li>
          <li>自分の場合に迷うときは、税務署や市区町村の窓口で相談します。</li>
        </ul>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
