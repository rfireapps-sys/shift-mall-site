// 記事の図（2026/12/16）。部品は components/column-parts.tsx の共通の図の部品を使う。
import {
  ChartBranch,
  ChartQuestion,
  ChartResult,
  CompareCard,
  CompareCards,
  Figure,
  FigureNote,
} from "@/components/column-parts"

// 図1：副業の確定申告がいるかのチャート（国税庁 No.1900 の2号・3号と、質疑応答）
export function FukugyoChart() {
  return (
    <Figure caption="図1　副業の確定申告はいる？（勤め先から給与をもらっている人）">
      <div className="space-y-3">
        <ChartQuestion>Q1　副業に、バイトやパートなどの給与はある？</ChartQuestion>
        <ChartBranch label="はい">
          <ChartResult>
            数え方が違います。「副業がバイトなら、数え方が違う」の節と、「バイトやパートでも確定申告はいる？」の記事を見ます。
          </ChartResult>
        </ChartBranch>
        <ChartBranch label="いいえ">
          <ChartResult>Q2へ（業務委託・原稿料・ネットでの販売などの副業だけの人）</ChartResult>
        </ChartBranch>
      </div>
      <div className="mt-6 space-y-3">
        <ChartQuestion>Q2　副業などの、給与以外の所得の合計は、2026年に20万円を超える？</ChartQuestion>
        <ChartBranch label="はい">
          <ChartResult need>確定申告が原則いります。</ChartResult>
        </ChartBranch>
        <ChartBranch label="いいえ">
          <ChartResult>
            所得税の確定申告は原則いりません。確定申告をしないときは、住民税の申告が原則いります。
          </ChartResult>
        </ChartBranch>
      </div>
      <FigureNote>
        本業の勤め先から、所得税を引く対象の給与をもらっている人向けです。所得は、売上や報酬から経費を引いた金額で、暗号資産の取引で出た利益なども合計します。給与の収入が年2,000万円を超える人は、この図に当てはまりません。確定申告をすると税金が戻る人などには、申告の義務がありません。国税庁 No.1900 をもとに作りました。
      </FigureNote>
    </Figure>
  )
}

// 図2：20万円は売上ではなく所得で数える（例の数字は計算で作ったもの）
export function CountFigure() {
  return (
    <Figure caption="図2　20万円は、売上から経費を引いた所得で数える">
      <CompareCards>
        <CompareCard label="副業の売上" sub="例：1年分の報酬の合計" value="25万円" />
        <CompareCard label="副業の所得" sub="売上25万円−経費8万円" value="17万円" highlight />
      </CompareCards>
      <FigureNote>この例は、所得が20万円以下なので、所得税の確定申告は原則いりません（住民税の申告は原則いります）。国税庁 No.1900・No.1500 をもとに作りました。</FigureNote>
    </Figure>
  )
}

// 図3：20万円以下の決まりは所得税だけで、住民税にはない（国税庁 No.1900、地方税法、横浜市の案内）
export function JuminzeiFigure() {
  return (
    <Figure caption="図3　副業の所得が20万円以下のとき、申告がいるかは税金ごとに違う">
      <CompareCards>
        <CompareCard label="所得税" sub="20万円以下なら、確定申告は" value="いらない" />
        <CompareCard label="住民税" sub="確定申告をしないなら、住民税の申告は" value="原則いる" highlight />
      </CompareCards>
      <FigureNote>
        勤め先1か所から給与をもらい、ほかに確定申告をする理由がない人の例です。20万円以下なら確定申告がいらない決まりは、所得税にだけあります。確定申告をした人は、住民税の申告をしなくてよくなります。住民税の申告のしかたは、市区町村によって違います。国税庁 No.1900、地方税法（第317条の2・第317条の3）、横浜市の案内をもとに作りました。
      </FigureNote>
    </Figure>
  )
}
