// 記事の図（2027/1/2）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { CompareCard, CompareCards, Figure, FigureNote, FlowArrow, FlowStep } from "@/components/column-parts"

// 図1：確かめる順番
export function OrderFigure() {
  return (
    <Figure caption="図1　年収の壁は、契約の時間から順に4つ確かめる">
      <FlowStep tone="red">① 勤め先の社会保険：契約で決まった週の労働時間を見る</FlowStep>
      <FlowArrow />
      <FlowStep>② 家族の健康保険の扶養：これから1年間の収入の見込みを見る</FlowStep>
      <FlowArrow />
      <FlowStep>③ 家族の税金：2027年1月から12月までの給与を見る</FlowStep>
      <FlowArrow />
      <FlowStep>④ 自分の税金：同じ1月から12月までの給与を見る</FlowStep>
      <FigureNote>
        ①で社会保険に入る人は、家族の健康保険の扶養から外れるので、②を飛ばして③へ進みます。健康保険でも税金でも家族の扶養に入っていない人は、②と③を飛ばします。
      </FigureNote>
    </Figure>
  )
}

// 図2：月11万円の例（税金と健康保険の扶養で、見る期間が違う）
export function ExampleFigure() {
  return (
    <Figure caption="図2　同じ月11万円でも、税金は99万円、健康保険は132万円で見る">
      <CompareCards>
        <CompareCard label="税金で見る金額" sub="2027年4月〜12月の9か月分" value="99万円" />
        <CompareCard label="健康保険の扶養で見る金額" sub="これから1年間の12か月分" value="132万円" highlight />
      </CompareCards>
      <FigureNote>
        2027年4月から1年以上、毎月11万円を受け取る見込みで、ほかに収入がない人の例です。会社の人数の条件に届かないなど、勤め先の社会保険には入らない場合です。
      </FigureNote>
    </Figure>
  )
}
