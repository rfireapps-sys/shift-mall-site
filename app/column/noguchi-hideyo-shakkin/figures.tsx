// 記事の図（2026/12/20）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { Figure, FigureNote, FlowArrow, FlowStep } from "@/components/column-parts"

// 図1：渡米費がなくなってから出発するまでの流れ（東京歯科大学の資料と同窓会報401号）
export function TravelMoneyFigure() {
  return (
    <Figure caption="図1　用意した渡米費が宴で消え、血脇が高利貸しから300円を借りた">
      <FlowStep>血脇のつてで、渡米費の300円を用意する</FlowStep>
      <FlowArrow />
      <FlowStep>送別の宴で、ほとんどを使ってしまう</FlowStep>
      <FlowArrow />
      <FlowStep tone="red">血脇が高利貸しから300円を借りる</FlowStep>
      <FlowArrow />
      <FlowStep>1900年12月5日、アメリカへ出発する</FlowStep>
      <FigureNote>東京歯科大学「野口英世の生涯」、東京歯科大学同窓会報401号をもとに作りました。</FigureNote>
    </Figure>
  )
}
