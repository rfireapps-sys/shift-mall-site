"use client"

// コラム一覧の棚（2026/12/23、ユーザーが「3段に並べる」を選んだ。イメージはYouTubeのチャンネルのホーム）。
// 段は「人気」「新着」「あなたにおすすめ」。どの段も横にスクロールする。
// カードを並べる型は、design-references の web-mihoncho-3 PART4-02（p.122-123「情報の価値の優劣がなく、探しやすい」）。
import { useMemo, useSyncExternalStore } from "react"
import Link from "next/link"
import { type Column, formatDate } from "@/lib/columns"
import { CategoryBadge, columnThumbnailSrc } from "@/components/column-card-parts"
import { readSlugsSnapshot, subscribeReadSlugs } from "@/lib/column-history"

export function ColumnShelves({ columns, popular }: { columns: Column[]; popular: Column[] | null }) {
  const read = useSyncExternalStore(subscribeReadSlugs, readSlugsSnapshot, () => "")
  const recommended = useMemo(() => recommend(columns, read.split(",").filter(Boolean)), [columns, read])

  return (
    <div className="space-y-12">
      {popular && <Shelf id="popular" heading="人気のコラム" columns={popular} />}
      <Shelf id="new" heading="新着コラム" columns={columns} />
      {recommended.length > 0 && <Shelf id="recommended" heading="あなたにおすすめ" columns={recommended} />}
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
  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 id={id} className="font-heading text-xl font-bold text-foreground md:text-2xl">
        {heading}
      </h2>
      {/* 次のカードが少し見える幅にして、横に続くことが分かるようにする。スマホは画面の端まで流す */}
      <ul className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-3">
        {columns.map((c) => (
          <li key={c.slug} className="w-[72%] shrink-0 snap-start sm:w-64">
            <Link href={`/column/${c.slug}`} className="group block space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={columnThumbnailSrc(c.slug)}
                width={1200}
                height={630}
                alt=""
                className="h-auto w-full rounded-md border border-ink"
              />
              <p className="line-clamp-3 font-heading text-base font-bold text-foreground group-hover:text-red">{c.title}</p>
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge>{c.category}</CategoryBadge>
                <time dateTime={c.publishedAt} className="text-sm text-muted-foreground">
                  {formatDate(c.publishedAt)}
                </time>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
