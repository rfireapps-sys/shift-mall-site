// コラムのカードで使う小さい部品（2026/12/10に column-parts.tsx から分けた）。
// 「ほかのコラム」の一覧（クライアント側の部品）からも読むので、サーバー側だけの部品と切り離しておく。

import type { ReactNode } from "react"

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
