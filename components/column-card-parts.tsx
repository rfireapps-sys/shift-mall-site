// コラムのカードで使う小さい部品（2026/12/10に column-parts.tsx から分けた）。
// 「ほかのコラム」の一覧（クライアント側の部品）からも読むので、サーバー側だけの部品と切り離しておく。

import type { ReactNode } from "react"
import Link from "next/link"
import { type Column, formatDate } from "@/lib/columns"

// 記事のサムネの場所。各記事の opengraph-image.tsx が作る画像（lib/column-thumbnail.tsx の型で描く）。
// 書き出した後は、scripts/column-thumbs.mjs が作る軽い JPEG（thumb.jpg）を読む。PNG は写真の型だと約1MBあるため。
// npm run dev では JPEG が作られないので、PNG を読む。
export function columnThumbnailSrc(slug: string) {
  return process.env.NODE_ENV === "development" ? `/column/${slug}/opengraph-image` : `/column/${slug}/thumb.jpg`
}

export function CategoryBadge({ children }: { children: ReactNode }) {
  // 角丸スクエアのバッジ（デザイン方針）。黄の上は墨の文字
  return <span className="inline-block rounded-md bg-yellow px-2.5 py-1 text-xs font-bold text-ink">{children}</span>
}

// サムネ・題名・分類・日付のカード。一覧の棚と、トップのコラム欄で使う
export function ColumnCard({ column }: { column: Column }) {
  return (
    <Link href={`/column/${column.slug}`} className="group flex h-full flex-col gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={columnThumbnailSrc(column.slug)}
        width={1200}
        height={630}
        alt=""
        className="h-auto w-full rounded-md border border-ink"
      />
      <h3 className="line-clamp-3 font-heading text-base font-bold text-foreground group-hover:text-red">{column.title}</h3>
      <div className="mt-auto flex flex-wrap items-center gap-2">
        <CategoryBadge>{column.category}</CategoryBadge>
        <time dateTime={column.publishedAt} className="text-sm text-muted-foreground">
          {formatDate(column.publishedAt)}
        </time>
      </div>
    </Link>
  )
}
