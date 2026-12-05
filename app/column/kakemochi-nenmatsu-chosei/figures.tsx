// 記事の図（2026/12/5）。部品は components/column-parts.tsx の共通の図の部品を使う。
import {
  ChartBranch,
  ChartQuestion,
  ChartResult,
  CompareCard,
  CompareCards,
  Figure,
  FigureNote,
  FlowArrow,
  FlowColumns,
  FlowStep,
} from "@/components/column-parts"

// 図1：2つのバイトと年末調整の流れ
export function FlowFigure() {
  return (
    <Figure caption="図1　年末調整を受けるのは1か所だけ">
      <FlowColumns>
        <div>
          <FlowStep>バイトA</FlowStep>
          <FlowArrow />
          <FlowStep>扶養控除等申告書を出す</FlowStep>
          <FlowArrow />
          <FlowStep tone="red">年末調整を受ける</FlowStep>
        </div>
        <div>
          <FlowStep>バイトB</FlowStep>
          <FlowArrow />
          <FlowStep tone="muted">申告書は出さない</FlowStep>
          <FlowArrow />
          <FlowStep tone="muted">年末調整されない</FlowStep>
          <FlowArrow />
          <FlowStep tone="muted">Bの給与とほかの所得が年20万円を超えたら、確定申告がいることがある（図3）</FlowStep>
        </div>
      </FlowColumns>
    </Figure>
  )
}

// 図2：甲欄と乙欄で、毎月引かれる所得税を比べる（令和8年分の月額表）
export function KouOtsuFigure() {
  return (
    <Figure caption="図2　月10万円の給与から引かれる所得税（2026年分）">
      <CompareCards>
        <CompareCard label="申告書を出した方" sub="甲欄（扶養親族等0人）" value="0円" />
        <CompareCard label="出していない方" sub="乙欄" value="3,063円" highlight />
      </CompareCards>
      <FigureNote>
        社会保険料などを引いたあとの給与が月10万円で、月払いのとき。国税庁「給与所得の源泉徴収税額表（令和8年分）」の月額表から。
      </FigureNote>
    </Figure>
  )
}

// 図3：確定申告がいるかのチャート（国税庁 No.1900 の3号と、その(注)の150万円の条件）
export function KakuteiChart() {
  return (
    <Figure caption="図3　確定申告はいる？（2か所から給与をもらう人）">
      <div className="space-y-3">
        <ChartQuestion>Q1　「年末調整を受けなかった給与」と「給与以外の所得」の合計は、年20万円を超える？</ChartQuestion>
        <ChartBranch label="いいえ">
          <ChartResult>
            所得税の確定申告は原則いりません。引かれすぎた所得税は申告すると戻ることがあります。住民税の申告がいるかは、市区町村の案内で確かめます。
          </ChartResult>
        </ChartBranch>
        <ChartBranch label="はい">
          <div className="space-y-3">
            <ChartQuestion>
              Q2　2か所の給与の合計から、一部の所得控除を引いた金額が150万円以下で、給与以外の所得も20万円以下？
            </ChartQuestion>
            <ChartBranch label="はい">
              <ChartResult>確定申告はいりません。申告すると、引かれた所得税が戻ることがあります。</ChartResult>
            </ChartBranch>
            <ChartBranch label="いいえ">
              <ChartResult need>確定申告がいることがあります。ただし、申告すると税金が戻る人には、申告の義務はありません。</ChartResult>
            </ChartBranch>
          </div>
        </ChartBranch>
      </div>
      <FigureNote>
        給与の全部から所得税が引かれている（源泉徴収されている）人向けのチャートです。Q2で引くのは社会保険料控除などで、雑損控除・医療費控除・寄附金控除・基礎控除は引きません。国税庁 No.1900 をもとに作りました。
      </FigureNote>
    </Figure>
  )
}
