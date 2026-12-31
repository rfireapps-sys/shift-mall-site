// 記事の図（2026/12/31）。部品は components/column-parts.tsx の共通の図の部品を使う。
import {
  ChartBranch,
  ChartQuestion,
  ChartResult,
  CompareCard,
  CompareCards,
  Figure,
  FigureNote,
} from "@/components/column-parts"

// 図1：戻るかどうかの判断の順番
export function RefundChart() {
  return (
    <Figure caption="図1　所得税が引かれていて、給与の合計が178万円以下なら全額戻る">
      <div className="space-y-3">
        <ChartQuestion>Q1　2026年分の源泉徴収票に、「源泉徴収税額」が1円以上の票がある？</ChartQuestion>
        <ChartBranch label="いいえ">
          <ChartResult>戻る所得税はありません。住民税の申告がいるかと、勤労学生控除を確かめます。</ChartResult>
        </ChartBranch>
        <ChartBranch label="はい">
          <ChartResult>Q2へ</ChartResult>
        </ChartBranch>
      </div>
      <div className="mt-6 space-y-3">
        <ChartQuestion>Q2　全部の勤め先の給与を足すと、178万円以下？</ChartQuestion>
        <ChartBranch label="はい">
          <ChartResult need>確定申告をすると、引かれた所得税が全額戻ります。</ChartResult>
        </ChartBranch>
        <ChartBranch label="いいえ">
          <ChartResult>一部が戻ることも、納めることもあります。確定申告がいるかを確かめます。</ChartResult>
        </ChartBranch>
      </div>
      <FigureNote>収入が給与だけの人の図です。2026年分の金額です。</FigureNote>
    </Figure>
  )
}

// 図2：月8万円の例（令和8年分の源泉徴収税額表・乙欄）
export function ExampleFigure() {
  return (
    <Figure caption="図2　月8万円を1年続け、毎月所得税が引かれた人は29,400円が戻る">
      <CompareCards>
        <CompareCard label="引かれた所得税" sub="月2,450円×12か月" value="29,400円" />
        <CompareCard label="1年分の所得税" sub="給与は年96万円" value="0円" highlight />
      </CompareCards>
      <FigureNote>
        差額の29,400円が戻ります。扶養控除等申告書を出さず、社会保険料が引かれていない場合です。2026年分の源泉徴収税額表（乙欄、3.063％）で計算しました。
      </FigureNote>
    </Figure>
  )
}

// 図3：勤労学生控除で差が出る税金
export function DeductionFigure() {
  return (
    <Figure caption="図3　2026年分の勤労学生控除は、住民税で差が出る">
      <CompareCards>
        <CompareCard label="所得税" sub="控除がなくても0円" value="変わらない" />
        <CompareCard label="住民税" sub="26万円を引いて計算" value="安くなる" highlight />
      </CompareCards>
      <FigureNote>
        給与だけで年163万円以下の学生の場合です。住民税がもともとかからない人（東京23区などで給与119万円以下）は、住民税も変わりません。
      </FigureNote>
    </Figure>
  )
}
