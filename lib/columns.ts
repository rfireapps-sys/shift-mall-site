// コラムの一覧（2026/12/4、ユーザー決定）。検索で調べられている言葉をもとに、週1本ほど足していく。
// 記事の本文は app/column/<slug>/page.tsx に書き、ここには一覧・サイトマップ・記事の頭に出す情報だけを置く。
// 新しい記事ほど上に足す。publishedAt は本番に出した日（YYYY-MM-DD）。

export type Column = {
  slug: string
  title: string
  description: string
  category: string
  publishedAt: string
}

export const columns: Column[] = []

export function findColumn(slug: string): Column {
  const column = columns.find((c) => c.slug === slug)
  if (!column) throw new Error(`lib/columns.ts に記事がない: ${slug}`)
  return column
}

// 2026-12-05 → 2026年12月5日
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  return `${y}年${m}月${d}日`
}
