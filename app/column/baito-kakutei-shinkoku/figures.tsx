// 記事の図（2026/12/9）。部品は components/column-parts.tsx の共通の図の部品を使う。
import {
  ChartBranch,
  ChartQuestion,
  ChartResult,
  CompareCard,
  CompareCards,
  Figure,
  FigureNote,
} from "@/components/column-parts"

// 図1：確定申告がいるかのチャート（国税庁 No.1900 の2号・3号と、3号の(注)の150万円の条件）
export function KakuteiChart() {
  return (
    <Figure caption="図1　確定申告はいる？（バイト・パート・派遣の人）">
      <div className="space-y-3">
        <ChartQuestion>Q1　2026年に、同じ時期に2か所以上の勤め先から給与をもらった？（転職で時期が重ならない人は「いいえ」）</ChartQuestion>
        <ChartBranch label="いいえ">
          <ChartResult>Q2へ（勤め先が1か所の人）</ChartResult>
        </ChartBranch>
        <ChartBranch label="はい">
          <ChartResult>Q3へ（勤め先が2か所以上の人）</ChartResult>
        </ChartBranch>
      </div>
      <div className="mt-6 space-y-3">
        <ChartQuestion>Q2　勤め先が1か所の人：給与以外の所得の合計は、年20万円を超える？</ChartQuestion>
        <ChartBranch label="いいえ">
          <ChartResult>
            確定申告は原則いりません。年末調整を受けていないときは、申告すると所得税が戻ることがあります。住民税の申告がいるかは、市区町村の案内で確かめます。
          </ChartResult>
        </ChartBranch>
        <ChartBranch label="はい">
          <ChartResult need>確定申告が原則いります。</ChartResult>
        </ChartBranch>
      </div>
      <div className="mt-6 space-y-3">
        <ChartQuestion>Q3　勤め先が2か所以上の人：年末調整されなかった給与の収入と、給与以外の所得の合計は、年20万円を超える？</ChartQuestion>
        <ChartBranch label="いいえ">
          <ChartResult>
            所得税の確定申告は原則いりません。年末調整されなかった給与から所得税が引かれていれば、申告すると戻ることがあります。住民税の申告がいるかは、市区町村の案内で確かめます。
          </ChartResult>
        </ChartBranch>
        <ChartBranch label="はい">
          <ChartResult need>確定申告がいることがあります。150万円の例外に当たるかを確かめます。</ChartResult>
        </ChartBranch>
      </div>
      <FigureNote>
        給与から所得税を引く（源泉徴収の）対象の人向けです。引かれた額が0円でも含みます。確定申告をすると税金が戻る人には、申告の義務がありません。国税庁 No.1900 をもとに作りました。
      </FigureNote>
    </Figure>
  )
}

// 図2：20万円を「収入」で数えるものと「所得」で数えるもの
export function CountFigure() {
  return (
    <Figure caption="図2　20万円は、給与は収入で、副業は所得で数える">
      <CompareCards>
        <CompareCard label="年末調整されなかった給与" sub="源泉徴収票の支払金額" value="収入" />
        <CompareCard label="業務委託などの副業" sub="売上や報酬（所得税が引かれる前）−経費" value="所得" highlight />
      </CompareCards>
      <FigureNote>国税庁 No.1900・No.1500 をもとに作りました。</FigureNote>
    </Figure>
  )
}
