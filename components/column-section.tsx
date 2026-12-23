// トップのコラム欄。新しい3本を出す（2026/12/23、ユーザーがホームからの行き方の案Aを選んだ）。
// カードを並べる型は design-references の web-mihoncho-3 PART4-02。枠と見出しは「お知らせ」と同じ形にする
import Link from "next/link"
import { ColumnCard } from "@/components/column-card-parts"
import { Reveal } from "@/components/reveal"
import { columns } from "@/lib/columns"

export function ColumnSection() {
  if (columns.length === 0) return null

  return (
    <section id="column" className="scroll-mt-20 px-6 pt-24 md:pt-36">
      <div className="mx-auto max-w-2xl rounded-sm border border-border bg-card px-6 py-8 shadow-flat-lg md:px-10 md:py-10 lg:max-w-[69rem] lg:px-12 lg:py-12">
        <Reveal>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] lg:text-xl text-red">Column</p>
        </Reveal>
        <Reveal delay={40} className="mt-2">
          <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">コラム</h2>
        </Reveal>

        {/* 縦に積むと長くなるので横に送る。lg以上は3列（タブレットで3列にすると、題名が切れて日付が折り返す。2026/12/23） */}
        <ul className="-mx-6 mt-8 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-3 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
          {columns.slice(0, 3).map((c) => (
            <li key={c.slug} className="w-[72%] shrink-0 snap-start sm:w-64 lg:w-auto">
              <ColumnCard column={c} />
            </li>
          ))}
        </ul>

        <Link href="/column" className="mt-6 inline-flex min-h-11 items-center font-bold text-foreground underline decoration-red decoration-2 underline-offset-4 hover:text-red">
          コラムをすべて見る
        </Link>
      </div>
    </section>
  )
}
