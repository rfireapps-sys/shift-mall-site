// 記事の図（2026/12/23）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { Figure, FigureNote, FlowArrow, FlowColumns, FlowStep } from "@/components/column-parts"

// 図1：受け取る時期（所得税法226条、国税庁の手引）
export function WhenFigure() {
  return (
    <Figure caption="図1　2026年分は、続けて働く人は2027年2月1日まで、辞めた人は1か月以内">
      <FlowColumns>
        <div className="space-y-2">
          <p className="text-center text-sm font-bold text-foreground">続けて働く人</p>
          <FlowStep>2026年に給与をもらう</FlowStep>
          <FlowArrow />
          <FlowStep>年が明ける</FlowStep>
          <FlowArrow />
          <FlowStep tone="red">2027年<br />2月1日までに受け取る</FlowStep>
        </div>
        <div className="space-y-2">
          <p className="text-center text-sm font-bold text-foreground">年の途中で辞めた人</p>
          <FlowStep>2026年に給与をもらう</FlowStep>
          <FlowArrow />
          <FlowStep>勤め先を辞める</FlowStep>
          <FlowArrow />
          <FlowStep tone="red">辞めた日から<span className="whitespace-nowrap">1か月以内</span>に受け取る</FlowStep>
        </div>
      </FlowColumns>
      <FigureNote>
        期限は原則1月31日です。2027年1月31日は日曜日で、国税庁の手引では2026年分は2027年2月1日までとされています。掛け持ちの人は、勤め先ごとに見ます。
      </FigureNote>
    </Figure>
  )
}

// 図2：もらえないときの順番（国税庁「源泉徴収票不交付の届出手続」と確認票）
export function MissingFigure() {
  return (
    <Figure caption="図2　勤め先に頼み、期限を過ぎても渡されなければ税務署に届け出る">
      <div className="space-y-2">
        <FlowStep>勤め先に頼む（アプリやWeb明細に届いていないかも確かめる）</FlowStep>
        <FlowArrow />
        <FlowStep>頼んだ記録を残す（いつ・どこで・誰に・方法・やりとり）</FlowStep>
        <FlowArrow />
        <FlowStep>期限を過ぎても渡されない（2026年分は、続けて働く人は2027年2月1日を過ぎても、辞めた人は辞めた日から1か月を過ぎても）</FlowStep>
        <FlowArrow />
        <FlowStep tone="red">税務署に「源泉徴収票不交付の届出書」を出す</FlowStep>
        <FlowArrow />
        <FlowStep>届け出たあとも、勤め先に頼み続ける。確定申告がいる人は、2027年3月15日の前に、給与明細を持って税務署に相談する</FlowStep>
      </div>
      <FigureNote>なくしたときは、この届出の対象になりません。勤め先に再発行を頼みます。国税庁の案内をもとに作りました。</FigureNote>
    </Figure>
  )
}
