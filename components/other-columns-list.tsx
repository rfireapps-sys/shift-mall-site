"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { type Column, formatDate } from "@/lib/columns"
import { CategoryBadge, columnThumbnailSrc } from "@/components/column-card-parts"

const MAX = 3

export function OtherColumnsList({ columns, popular }: { columns: Column[]; popular: boolean }) {
  const pathname = usePathname()
  const current = pathname.replace(/\/$/, "").split("/").pop()
  const items = columns.filter((c) => c.slug !== current).slice(0, MAX)
  if (items.length === 0) return null

  return (
    <section aria-labelledby="other-columns" className="space-y-4 border-t border-border pt-10">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-red md:text-sm">
        {popular ? "Popular" : "Latest"}
      </p>
      <h2 id="other-columns" className="font-heading text-2xl font-bold text-balance text-foreground md:text-3xl">
        {popular ? "よく読まれているコラム" : "新しいコラム"}
      </h2>
      {/* 一覧ページ（app/column/page.tsx）と同じ、区切り線のリスト＋左の小さいサムネ（反復） */}
      <ul className="divide-y divide-border border-y border-border">
        {items.map((c) => (
          <li key={c.slug}>
            <Link href={`/column/${c.slug}`} className="group flex items-start gap-4 py-5 md:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={columnThumbnailSrc(c.slug)}
                width={1200}
                height={630}
                alt=""
                className="mt-1 h-auto w-28 shrink-0 rounded-md border border-ink md:w-40"
              />
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <CategoryBadge>{c.category}</CategoryBadge>
                  <time dateTime={c.publishedAt} className="text-sm text-muted-foreground">
                    {formatDate(c.publishedAt)}
                  </time>
                </div>
                <p className="font-heading text-base font-bold text-foreground group-hover:text-red md:text-lg">{c.title}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
