// 記事の図（2026/12/20。2026/12/21に、2回出る300円を分け、金額の比較の図を足した）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { CompareCard, CompareCards, Figure, FigureNote, FlowArrow, FlowStep } from "@/components/column-parts"

// 図1：渡米費がなくなってから出発するまでの流れ（東京歯科大学の資料と同窓会報401号）
export function TravelMoneyFigure() {
  return (
    <Figure caption="図1　最初の300円は宴で消え、血脇が、新たに300円を借りた">
      <FlowStep>① 最初の渡米費300円を、血脇のつてで用意する</FlowStep>
      <FlowArrow />
      <FlowStep>送別の宴で、ほとんどを使い果たす</FlowStep>
      <FlowArrow />
      <FlowStep tone="red">② 血脇が、高利貸しから新たに300円を借り、渡航費にする</FlowStep>
      <FlowArrow />
      <FlowStep>1900年12月5日、アメリカへ出発する</FlowStep>
      <FigureNote>東京歯科大学「野口英世の生涯」、東京歯科大学同窓会報401号をもとに作りました。</FigureNote>
    </Figure>
  )
}

// 図2：300円を、2つの比べ方で数えた金額（金額は本文の計算）
export function MoneyCompareFigure() {
  return (
    <Figure caption="図2　300円は、何と比べるかで金額が変わる">
      <CompareCards>
        <CompareCard label="物価で数えると" sub="企業物価指数（約1,950倍）" value="約58万円" />
        <CompareCard label="初任給で数えると" sub="小学校教員の初任給（約500万〜650万円）" value="約500万円" highlight />
      </CompareCards>
      <FigureNote>どちらも本文の計算です。比べるものによって金額が変わります。</FigureNote>
    </Figure>
  )
}
