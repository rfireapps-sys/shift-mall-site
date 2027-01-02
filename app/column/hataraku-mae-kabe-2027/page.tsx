// コラム（2027/1/2作成。2027/1/8公開の予定）。下書きは yomiyasu-work/hataraku-mae-kabe-2027-final.md。
// 基準は2027年1月2日時点の資料（2027年の収入。社会保険の加入条件は2027年10月からの変更も書いた）。
// レビュー2回と反証を通した（yomiyasu-work の hataraku-mae-kabe-2027-review.md・refute.md）。
// 毎年の税制改正、社会保険の加入条件（企業規模の縮小）、扶養の認定の扱い、住民税の非課税の基準、源泉徴収税額表が変わったら見直す。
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
import { ExampleFigure, OrderFigure } from "./figures"

const SLUG = "hataraku-mae-kabe-2027"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

const sources = [
  { label: "日本年金機構「短時間労働者に対する健康保険・厚生年金保険の適用の拡大」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/tanjikan.html" },
  { label: "日本年金機構「2026年10月 短時間労働者の賃金要件の撤廃」", href: "https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202610/100104.html" },
  { label: "日本年金機構「適用事業所と被保険者」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html" },
  { label: "日本年金機構「短時間労働者に対する健康保険・厚生年金保険の適用拡大Q&A集（令和8年10月・令和9年10月施行分）」（PDF）", href: "https://www.nenkin.go.jp/oshirase/topics/2021/0219.files/QA0810.pdf" },
  { label: "日本年金機構「厚生年金保険の保険料」", href: "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" },
  { label: "日本年金機構「複数の事業所に雇用されるようになったときの手続き」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20131022.html" },
  { label: "日本年金機構「従業員が家族を被扶養者にするとき」", href: "https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html" },
  { label: "日本年金機構「19歳以上23歳未満の方の被扶養者認定における年間収入要件」", href: "https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html" },
  { label: "日本年金機構「労働契約内容による年間収入での被扶養者の認定」", href: "https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202605/0501.html" },
  { label: "厚生労働省「労働契約内容による年間収入の取扱いに係るQ&A」（PDF）", href: "https://www.mhlw.go.jp/content/001678029.pdf" },
  { label: "日本年金機構「国民年金に加入するための手続き」", href: "https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html" },
  { label: "日本年金機構「収入の増加により配偶者の健康保険の扶養から外れました。年金の手続きは必要ですか。」", href: "https://www.nenkin.go.jp/section/faq/kokunen/seido/kanyu/haigusha/syuunyuuzouka.html" },
  { label: "調布市「国民年金の加入・種別変更・喪失手続」", href: "https://www.city.chofu.lg.jp/060080/p038052.html" },
  { label: "横浜市「国民健康保険にはみんな加入しないといけないのですか。」", href: "https://www.city.yokohama.lg.jp/faq/kukyoku/kenko/hoken-nenkin/20211025153024853.html" },
  { label: "e-Gov法令検索「国民健康保険法施行規則」（第3条）", href: "https://laws.e-gov.go.jp/law/333M50000100053" },
  { label: "e-Gov法令検索「労働基準法」（第15条）", href: "https://laws.e-gov.go.jp/law/322AC0000000049" },
  { label: "e-Gov法令検索「労働基準法施行規則」（第5条）", href: "https://laws.e-gov.go.jp/law/322M40000100023" },
  { label: "国税庁「源泉所得税の改正のあらまし（令和8年4月）」（PDF）", href: "https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf" },
  { label: "国税庁「給与所得の源泉徴収税額表（令和9年分）」（PDF）", href: "https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" },
  { label: "国税庁 No.1180 扶養控除（2026年分からの金額は、ページの注に書かれています）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" },
  { label: "国税庁 No.1177 特定親族特別控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1177.htm" },
  { label: "国税庁 No.1191 配偶者控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" },
  { label: "国税庁 No.1195 配偶者特別控除", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1195.htm" },
  { label: "国税庁「給与所得者の扶養控除等の（異動）申告」", href: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_01.htm" },
  { label: "国税庁 No.2520 2か所以上から給与をもらっている人の源泉徴収", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2520.htm" },
  { label: "中央区「令和9年度から適用される個人住民税の主な改正」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/r9kaisei.html" },
  { label: "中央区「住民税がかからない方」", href: "https://www.city.chuo.lg.jp/a0009/kurashi/zeikin/juuminzei/kakaranaikata.html" },
  { label: "大田区「特別区民税・都民税（住民税）・森林環境税の計算のしくみ」", href: "https://www.city.ota.tokyo.jp/seikatsu/zeikin/kazei/keisannosikumi.html" },
  { label: "厚生労働省「『配偶者手当』の在り方の検討をお願いします」（PDF）", href: "https://www.mhlw.go.jp/content/11200000/001496664.pdf" },
]

const list = "list-disc space-y-2 pl-5"
const link = "underline decoration-border underline-offset-4 hover:text-red"
const answer = "font-bold text-foreground"

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "jikan", label: "最初に見るのは週の労働時間" },
    { id: "kenpo", label: "家族の健康保険はこれから1年の見込み" },
    { id: "kazoku", label: "家族の税金は1月から12月までの給与" },
    { id: "jibun", label: "自分の税金は最後でも間に合う" },
    { id: "kakemochi", label: "掛け持ちなら、足す壁と足さない壁がある" },
    { id: "steps", label: "契約の前から最初の給料日までにやること" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={columnBeforeTitle(c)}
      afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}
    >
      <p>「年収の壁」には、いくつもの金額があります。働き始める前にどれから見ればいいのか、迷う人も多いと思います。</p>
      <p className="text-lg font-bold text-foreground">
        <Em>最初に確かめるのは年収ではなく、契約で決まった週の労働時間です</Em>。
      </p>
      <p>働く時間によっては、年収に関係なく勤め先の社会保険に入ります。入ると、家族の健康保険の扶養から外れます。</p>
      <p>そのあとで、家族の健康保険の扶養、家族の税金、自分の税金の順に見ていきます。</p>
      <p>この記事は2027年にパートやアルバイトを始める人に向けた説明です。収入が給与だけの場合を書いています。壁の金額をまとめて見たい人は「<Link href="/income-walls" className={link}>年収の壁の早見ガイド</Link>」を見てください。</p>
      <OrderFigure />
      <Toc items={toc} />

      <section className="space-y-4">
        <ColumnH2 id="jikan">最初に見るのは契約で決まった週の労働時間</ColumnH2>
        <p className={answer}>週20時間以上の契約だと、年収に関係なく勤め先の社会保険に入ることがあります。</p>
        <p>以前は「月8.8万円（年収で約106万円）以上」という条件もありました。この条件は2026年10月1日になくなりました。</p>
        <ColumnH3>週20時間以上で入る人の条件</ColumnH3>
        <p>次の4つにすべてあてはまると、勤め先の社会保険に入ります。</p>
        <ul className={list}>
          <li>契約で決まった労働時間が、週20時間以上</li>
          <li>2か月を超えて働く見込みがある</li>
          <li>学生ではない（休学中・定時制・通信制の人などは、学生でも対象です）</li>
          <li>厚生年金に入っている人が51人以上の会社で働く（店ごとではなく会社全体で、フルタイムの人と、その4分の3以上働く人を数えます）</li>
        </ul>
        <p>51人に届かない会社でも、働く人の過半数の代表などの同意を得て、会社が年金事務所に申し出ていれば対象になります。国や自治体の職場は、人数に関係なく対象です。</p>
        <p>時間が月単位で決まっている契約では、1か月の時間を12分の52（約4.33）で割ると、週の時間になります。</p>
        <p>勤め先の社会保険に入ると、<Em>年収が130万円未満でも、家族の健康保険の扶養から外れます</Em>。保険料は勤め先と分けて負担し、自分の分は給与から引かれます。そのぶん、将来の年金は増えます。</p>
        <ColumnH3>週20時間未満でも入ることがある人</ColumnH3>
        <p>契約が週20時間未満でも、安心はできません。実際の労働時間が2か月続けて週20時間以上になり、その後も続く見込みなら、3か月目から入ります。ほかの3つの条件にあてはまる場合です。</p>
        <p>週の労働時間と月の労働日数が、どちらも正社員など通常の働き方の人の4分の3以上なら、会社の人数に関係なく入ります。<Em>時間と日数がどちらも4分の3以上なら、学生も入ります</Em>。</p>
        <p>ただし、個人経営の店などには社会保険の対象にならない所もあります。</p>
        <ColumnH3>2か月以内の契約で働く人</ColumnH3>
        <p>2か月以内の契約で、更新の見込みもない人は入りません。</p>
        <p>契約書に「更新する場合がある」と書かれていれば、ほかの条件にあてはまる人は、原則としてはじめから入ります。</p>
        <ColumnH3>2027年10月から36人以上の会社も対象になる</ColumnH3>
        <p><Em>2027年10月からは、会社の人数の条件が51人以上から36人以上に下がります</Em>。</p>
        <p>厚生年金に入っている人が36〜50人の会社で週20時間以上働く人は、ほかの条件にもあてはまると、契約が同じでも10月から社会保険に入ります。働き始める前に、10月からどうなるかも勤め先に聞いておきます。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="kenpo">家族の健康保険の扶養はこれから1年の見込みで見る</ColumnH2>
        <p className={answer}>基準は、これから1年間の収入の見込みが130万円未満かどうかです。</p>
        <p>ここを見るのは、親や配偶者の勤め先の健康保険で、扶養に入っている人です。国民健康保険には扶養の考え方がないので、家族が国民健康保険の人には、この基準は関係ありません。</p>
        <p>基準の金額は人によって変わります。</p>
        <ul className={list}>
          <li>19〜22歳の人：150万円未満。その年の12月31日の年齢で見ます。配偶者の扶養に入っている人は、130万円未満のままです。</li>
          <li>60歳以上の人や、一定の障害がある人：180万円未満。</li>
        </ul>
        <p>金額のほかに、家族の収入と比べる条件もあります。同居なら原則として家族の収入の半分未満、別居なら仕送りの額より少ないことが条件です。</p>
        <p>間違えやすいのは見る期間です。<Em>健康保険の扶養は12月までの合計ではなく、これから1年間の見込みで見ます</Em>。</p>
        <p>たとえば、2027年4月から毎月11万円を受け取る人は、次のようになります。</p>
        <ExampleFigure />
        <p>2027年の給与は99万円でも、1年分の見込みは132万円です。19〜22歳などでなければ、130万円以上なので扶養から外れます。月の目安は、130万円を12で割った108,333円以下です。賞与や通勤手当などの手当も入れて計算します。</p>
        <ColumnH3>契約書で見込みを判定してもらえる人</ColumnH3>
        <p>収入が給与だけの人は、労働条件通知書などに書かれた賃金で見込みを判定してもらえます。2026年4月に始まった扱いです。</p>
        <p>手当と賞与は、見込みに入ります。通勤手当も入ります。税金では、通勤手当は決まった額まで給与に数えません。</p>
        <p>契約にはっきり書かれていない残業代は、判定のときの見込みに入りません。ただし、残業がふつうの範囲を超えて、収入が基準を大きく上回ると、あとの確認で扶養から外れることがあります。</p>
        <p>次のような契約では、この方法を使えません。</p>
        <ul className={list}>
          <li>働く時間がはっきり書かれていない</li>
          <li>契約期間が1年未満</li>
          <li>「通勤手当あり」とだけ書かれていて、金額が分からない</li>
        </ul>
        <p>使えないときは、残業代の見込みも含めて、給与明細や課税証明書などで判定されます。<Em>契約を結ぶ前に、時間・期間・手当の金額が書かれているかを見ておきます</Em>。</p>
        <p>契約書で判定してもらうには、収入が給与だけだという本人の申し立ても要ります。契約の更新や変更があったときは、新しい書類を出します。</p>
        <ColumnH3>扶養から外れたあとの届け出</ColumnH3>
        <p>扶養から外れる届け出は、家族の勤め先を通してします。</p>
        <p>勤め先の社会保険に入らない人は、国民健康保険に入ります。外れた日から14日以内に、世帯主が市区町村へ届け出ます。</p>
        <p>配偶者の扶養に入っていた20歳以上60歳未満の人は、勤め先の社会保険に入らないとき、国民年金の保険料も自分で納めます。国民年金も、14日以内に市区町村へ届け出ます。</p>
      </section>

      <MidCta>
      <p>見込みを出すには、月ごとの収入を先まで並べてみるのが近道です。{siteConfig.appName}は勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。扶養の判定には契約書や給与明細を使います。</p>
      </MidCta>

      <section className="space-y-4">
        <ColumnH2 id="kazoku">家族の税金は2027年1月から12月までの給与で見る</ColumnH2>
        <p className={answer}>給与の合計が136万円を超えると、あなたを扶養している家族の控除が変わります。</p>
        <p>変わるのは自分の税金ではなく、親や配偶者の税金です。勤め先の社会保険に入った人も、ここは別に確かめます。</p>
        <p><Em>2027年に受け取る給与が136万円以下なら、家族は扶養控除や配偶者控除を受けられます</Em>。扶養控除の対象は16歳以上です。配偶者控除は、控除を受ける側の合計所得が1,000万円を超えると受けられません。</p>
        <p>136万円を超えると、16〜18歳や23歳以上の子などは、扶養控除の対象から外れます。</p>
        <p>19〜22歳の子と配偶者には、別の控除があります。配偶者の場合は、ここでも1,000万円の条件があります。所得税では、少し超えただけなら控除の額が変わらないことが多く、そのあと段階的に減ります。減り始める金額は「<Link href="/income-walls" className={link}>年収の壁の早見ガイド</Link>」で確かめられます。</p>
        <p>4月や10月から働く人は、前の勤め先で2027年に受け取った給与も足します。</p>
        <ColumnH3>家族手当の条件は会社ごとに違う</ColumnH3>
        <p>家族の勤め先が配偶者手当や家族手当を出していることがあります。手当に収入の条件があるか、いくらまでかは、会社が決めています。</p>
        <p>税金や健康保険の基準と同じとは限りません。働き始める前に、家族から勤め先に確かめてもらいます。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="jibun">自分の税金は最後に確かめれば間に合う</ColumnH2>
        <p className={answer}>所得税は給与から控除を引いた残りにかかります。少し超えただけで、急に大きくはなりません。</p>
        <p>2027年の給与の合計で見た目安は、次のとおりです。</p>
        <ul className={list}>
          <li>所得税：178万円を超えるとかかります。</li>
          <li>住民税：東京23区などでは、119万円を超えるとかかります。扶養している家族がいない人の目安です。</li>
        </ul>
        <p>所得税は178万円以下でも、毎月の給与から引かれることがあります。引かれすぎた分は、年末調整か確定申告で戻ります。</p>
        <p>住民税には、所得に応じた分と定額の分があります。定額の分は、東京23区では今、森林環境税と合わせて年5,000円です。</p>
        <p>住民税がかかり始める金額は、住んでいる市区町村や家族の人数などで変わります。未成年者・障害者・寡婦・ひとり親には、別の基準があります。2027年の給与にかかる住民税は、2028年度に納めます。</p>
        <ColumnH3>扶養控除等申告書は最初の給料日の前日までに出す</ColumnH3>
        <p>働き始めると、勤め先から「扶養控除等申告書」を渡されます。扶養している家族がいなくても、原則として出す書類です。</p>
        <p><Em>最初の給料日の前日までに出します</Em>。出さないと、給与から所得税が多めに引かれ、年末調整も受けられません。</p>
        <ColumnH3>この記事で使う言葉</ColumnH3>
        <Terms
          items={[
            { term: "社会保険", desc: "この記事では、勤め先で入る健康保険と厚生年金のことです。" },
            { term: "扶養", desc: "家族に養われている人として扱われることです。健康保険と税金では、別の制度です。" },
            { term: "労働条件通知書", desc: "賃金や働く時間などを書いた書類です。勤め先は、契約を結ぶときに、こうした条件を書面などで示す決まりです。" },
            { term: "控除", desc: "税金を計算するときに、収入や所得から引く金額です。" },
            { term: "扶養控除等申告書", desc: "給与から引く所得税の計算と、年末調整のために勤め先に出す書類です。" },
          ]}
        />
      </section>

      <section className="space-y-4">
        <ColumnH2 id="kakemochi">掛け持ちなら、足して見る壁と勤め先ごとに見る壁がある</ColumnH2>
        <p className={answer}>労働時間は勤め先ごとに見て、収入は全部の勤め先を足して見ます。</p>
        <ul className={list}>
          <li>勤め先の社会保険：勤め先ごとに見ます。2か所の時間を足して週20時間以上になっても、それだけでは入りません。2か所とも条件にあてはまったときは、10日以内に本人の届け出が要ります。</li>
          <li>家族の健康保険の扶養：収入を足して見ます。契約書で判定してもらうには、全部の勤め先の契約書がいります。</li>
          <li>家族の税金と自分の税金：1月から12月までの給与を足して見ます。</li>
        </ul>
        <p><Em>扶養控除等申告書を出せるのは、1か所だけです</Em>。どちらに出すかは「<Link href="/column/kakemochi-nenmatsu-chosei" className={link}>掛け持ちバイトの年末調整はどっちで受ける？</Link>」で説明しています。</p>
      </section>

      <section className="space-y-4">
        <ColumnH2 id="steps">契約の前から最初の給料日までにやること</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>家族の健康保険の扶養と、税金の扶養に入っているかを家族に聞きます。</li>
          <li>労働条件通知書で、週の労働時間・契約期間・賃金・通勤手当の金額を見ます。契約を結ぶ前に見せてもらえるか、聞いてみます。</li>
          <li><Em>社会保険に入る契約かどうかを、勤め先に聞きます</Em>。人数の条件に届かない会社なら、2027年10月から対象になるかも聞きます。</li>
          <li>社会保険に入らず、家族の健康保険の扶養に入っている人は、1年分の見込みを出して基準と比べます。迷うときは、家族の勤め先に聞いてもらいます。</li>
          <li>2027年12月までに受け取る給与の見込みを家族に伝えます。家族手当の条件も確かめてもらいます。</li>
          <li>最初の給料日の前日までに、扶養控除等申告書を出します。掛け持ちの人が出せるのは、1か所だけです。</li>
          <li>働く時間や時給が変わったら、2に戻って確かめ直します。</li>
        </ol>
        <p>この記事は2027年1月2日時点の資料をもとにした一般的な説明です。自分の場合に迷うときは、社会保険は勤め先や年金事務所、健康保険の扶養は家族の勤め先、所得税は税務署、住民税は市区町村に相談できます。</p>
        <SourceList items={sources} />
      </section>

      <EndCta />
    </LegalLayout>
  )
}
