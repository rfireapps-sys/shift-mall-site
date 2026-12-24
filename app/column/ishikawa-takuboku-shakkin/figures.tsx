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
      <FigureNote><NoteLink href="https://meiji.repo.nii.ac.jp/record/14182/files/toshokankiyo_17_199.pdf">池田功の講演録</NoteLink>、<NoteLink href="https://ddnavi.com/article/d729001/a/">ダ・ヴィンチWeb</NoteLink>をもとに作りました。</FigureNote>
    </Figure>
  )
}

// 図2：1909年の春の日記（翻刻サイト「啄木日記」）
export function AprilFigure() {
  return (
    <Figure caption="図2　1909年4月〜5月の日記">
      <Timeline
        items={[
          { year: "4月7日", text: "手元にあるのは、前借りしたお金の残りの5円札1枚。" },
          { year: "4月11日", text: "娘の京子の小遣いが20銭しかないと言われ、会社から少し多めに前借り。" },
          { year: "4月20日", text: "肩掛けを質に入れて60銭。" },
          { year: "4月25日", text: "月給日。受け取った現金は7円。残りの18円は前借り済み。" },
          { year: "5月1日", text: "25円を前借り。" },
        ]}
      />
      <FigureNote><NoteLink href="https://takubokudiary.higoyomi.com/m42romaji.htm">翻刻サイト「啄木日記」のローマ字日記</NoteLink>をもとに、短くまとめました。</FigureNote>
    </Figure>
  )
}

function NoteLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-red">
      {children}
    </a>
  )
}
