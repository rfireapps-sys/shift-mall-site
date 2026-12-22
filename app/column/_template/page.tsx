// 新しい記事の見本（2026/12/4、12/5に体裁の型を反映）。フォルダ名が「_」で始まるので、ページとしては公開されない。
// 使い方:
//   ①lib/columns.ts の columns に記事の情報を足す
//   ②このフォルダの page.tsx と opengraph-image.tsx を app/column/<slug>/ に写し、SLUG・本文・サムネの文字を書き換える
//   ③図がいるときは、components/column-parts.tsx の図の部品（Figure・FlowStep・CompareCard・ChartQuestion など）を組み合わせる。
//     図は「流れ」「金額の差」「判断の順番」を見せる所にだけ使う。1本目の app/column/kakemochi-nenmatsu-chosei/figures.tsx が実例
import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import {
  ColumnH2,
  EndCta,
  Figure,
  FigureNote,
  FlowArrow,
  FlowStep,
  MidCta,
  Terms,
  Toc,
  columnAfterTitle,
  columnArticleClass,
  columnBeforeTitle,
  Em,
} from "@/components/column-parts"
import { columnMetadata, findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"

const SLUG = "example"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return columnMetadata(c)
}

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "answer", label: "答えそのもの（例：年末調整は1か所だけ）" },
    { id: "detail", label: "読み手の問い（例：どっちで受ける？）" },
    { id: "next", label: "期間や場面を入れた手順（例：年末から3月までにやること）" },
  ]
  return (
    <LegalLayout title={c.title} brandHeader beforeTitle={columnBeforeTitle(c)} afterTitle={columnAfterTitle(c)}
      articleClassName={columnArticleClass}>
      <p>最初に、検索した人の疑問への答えを書く。</p>
      <Toc items={toc} />
      <section className="space-y-4">
        <ColumnH2 id="answer">答えそのもの（例：年末調整は1か所だけ）</ColumnH2>
        {/* 見出しのすぐ下に、答えを1行で置く。要点は Em（赤い太字）にし、赤だけを拾い読みしても要点と条件が分かるようにする */}
        <p className="font-bold text-foreground"><Em>答えの1行（条件まで入れる）</Em>。</p>
        <Terms items={[{ term: "正式な用語", desc: "ふつうの言葉での意味。" }]} />
      </section>
      <MidCta>
        <p>記事で扱った困りごとにつながる一文。</p>
      </MidCta>
      <section className="space-y-4">
        <ColumnH2 id="detail">読み手の問い（例：どっちで受ける？）</ColumnH2>
        <p className="font-bold text-foreground">答えの1行。</p>
        <Figure caption="図1　図が言いたいことを一文で">
          <FlowStep>最初の段階</FlowStep>
          <FlowArrow />
          <FlowStep tone="red">読み手に一番関係する結論</FlowStep>
          <FigureNote>条件と出典。</FigureNote>
        </Figure>
      </section>
      <section className="space-y-4">
        <ColumnH2 id="next">期間や場面を入れた手順（例：年末から3月までにやること）</ColumnH2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>読み手が次にやる手順。</li>
        </ol>
      </section>
      <EndCta />
    </LegalLayout>
  )
}
