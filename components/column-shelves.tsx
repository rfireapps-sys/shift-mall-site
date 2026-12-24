"use client"

// コラム一覧の棚（2026/12/23、ユーザーが「3段に並べる」を選んだ。イメージはYouTubeのチャンネルのホーム）。
// 段は「人気」「新着」「あなたにおすすめ」。どの段も横にスクロールする。
// カードを並べる型は、design-references の web-mihoncho-3 PART4-02（p.122-123「情報の価値の優劣がなく、探しやすい」）。
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type FocusEvent } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { type Column } from "@/lib/columns"
import { ColumnCard } from "@/components/column-card-parts"
import { readSlugsSnapshot, subscribeReadSlugs } from "@/lib/column-history"

// 「あなたにおすすめ」を出し始める記事の数（Claudeの判断。根拠はない）
const RECOMMEND_MIN = 8

export function ColumnShelves({ columns, popular }: { columns: Column[]; popular: Column[] | null }) {
  const read = useSyncExternalStore(subscribeReadSlugs, readSlugsSnapshot, () => "")
  const recommended = useMemo(() => recommend(columns, read.split(",").filter(Boolean)), [columns, read])

  return (
    <div className="space-y-12">
      {popular && <Shelf id="popular" heading="人気のコラム" columns={popular} />}
      <Shelf id="new" heading="新着コラム" columns={columns} />
      {/* 記事が少ないうちは、新着と同じ記事が二度並ぶので出さない（2026/12/23） */}
      {columns.length >= RECOMMEND_MIN && recommended.length > 0 && <Shelf id="recommended" heading="あなたにおすすめ" columns={recommended} />}
    </div>
  )
}

// まだ読んでいない記事を、よく読んでいる分類の順に並べる。同じなら新しい順（columns は新しい順）。
// 何も読んでいない人には出さない（新着と同じ並びになるため）
function recommend(columns: Column[], read: string[]): Column[] {
  const counts = new Map<string, number>()
  for (const c of columns) if (read.includes(c.slug)) counts.set(c.category, (counts.get(c.category) ?? 0) + 1)
  if (counts.size === 0) return []
  return columns
    .filter((c) => !read.includes(c.slug))
    .sort((a, b) => (counts.get(b.category) ?? 0) - (counts.get(a.category) ?? 0))
}

function Shelf({ id, heading, columns }: { id: string; heading: string; columns: Column[] }) {
  const list = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ prev: false, next: false })
  // 左右にまだ続きがあるかを調べる。端の1px以下のずれは無視する
  const update = useCallback(() => {
    const el = list.current
    if (!el) return
    setEdge({ prev: el.scrollLeft > 1, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    const el = list.current
    if (!el) return
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [update, columns.length])

  // 1回でカード1枚ぶん（カードの幅＋間の余白）を送る
  const move = (direction: 1 | -1) => {
    const el = list.current
    const card = el?.firstElementChild as HTMLElement | null
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap)), behavior: "smooth" })
  }
  // キーボードで端の欠けたカードに移ったときは、そのカードを左端まで送る。
  // 欠けた分だけ送ると、snap で元の位置に戻る
  const showWholeCard = (e: FocusEvent<HTMLLIElement>) => {
    const card = e.currentTarget
    if (!e.target.matches(":focus-visible") || !list.current) return
    if (card.getBoundingClientRect().right > list.current.getBoundingClientRect().right)
      card.scrollIntoView({ block: "nearest", inline: "start" })
  }
  const button =
    "flex size-11 items-center justify-center rounded-md border border-ink bg-card text-ink hover:text-red disabled:opacity-30 disabled:hover:text-ink"

  return (
    <section aria-labelledby={id} className="space-y-4">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <h2 id={id} className="font-heading text-xl font-bold text-foreground md:text-2xl">
          {heading}
        </h2>
        {/* 矢印はPC幅で、はみ出しているときだけ出す。スマホは指で横に送れる */}
        {(edge.prev || edge.next) && (
          <div className="hidden gap-2 lg:flex">
            <button type="button" aria-label={`${heading}を左へ送る`} disabled={!edge.prev} onClick={() => move(-1)} className={button}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label={`${heading}を右へ送る`} disabled={!edge.next} onClick={() => move(1)} className={button}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </div>
      {/* 次のカードが少し見える幅にして、横に続くことが分かるようにする。スマホは画面の端まで流す */}
      <ul ref={list} onScroll={update} className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pt-1 pb-3">
        {columns.map((c) => (
          <li key={c.slug} className="w-[72%] shrink-0 snap-start sm:w-64" onFocus={showWholeCard}>
            <ColumnCard column={c} />
          </li>
        ))}
      </ul>
    </section>
  )
}
