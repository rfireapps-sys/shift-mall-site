// 記事の図（2026/12/20。2026/12/21に、2回出る300円を分けた。金額の比較は12/22に本文のカードへ移した）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { Figure, FigureNote, FlowArrow, FlowStep } from "@/components/column-parts"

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
