// 記事の図（2026/12/23）。部品は components/column-parts.tsx の共通の図の部品を使う。
import { CompareCard, CompareCards, Figure, FigureNote, Timeline } from "@/components/column-parts"

// 図1：借金メモで額が大きい2人
export function LenderFigure() {
  return (
    <Figure caption="図1　借りた額が大きいのは、郁雨と金田一">
      <CompareCards>
        <CompareCard label="宮崎郁雨" sub="函館の友人" value="150円" highlight />
        <CompareCard label="金田一京助" sub="盛岡中学の先輩" value="100円" />
      </CompareCards>
      <FigureNote>池田功の講演録、ダ・ヴィンチWebをもとに作りました。</FigureNote>
    </Figure>
  )
}

// 図2：1909年の春の日記（翻刻サイト「啄木日記」）
export function AprilFigure() {
  return (
    <Figure caption="図2　1909年4月〜5月の日記">
      <Timeline
        items={[
          { year: "4月7日", text: "前借の残りは、5円札1枚。" },
          { year: "4月11日", text: "娘の京子の小遣いが20銭しかないと言われ、社から少し多めに前借。" },
          { year: "4月20日", text: "肩掛を質に入れて60銭。" },
          { year: "4月25日", text: "月給日。受け取ったのは現金7円と、18円の前借証。" },
          { year: "5月1日", text: "25円を前借。" },
        ]}
      />
      <FigureNote>翻刻サイト「啄木日記」のローマ字日記をもとに、短くまとめました。</FigureNote>
    </Figure>
  )
}
