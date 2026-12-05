import type { Metadata } from "next"
import Link from "next/link"
import { LegalLayout } from "@/components/legal-layout"
import { Breadcrumb, CategoryBadge, columnThumbnailSrc } from "@/components/column-parts"
import { columns, formatDate } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `コラム | ${siteConfig.appName}`,
  description: "掛け持ちや副業で働く人が、お金や働き方で迷ったときに読むコラムです。",
}

export default function ColumnListPage() {
  return (
    <LegalLayout
      title="コラム"
      brandHeader
      beforeTitle={<Breadcrumb items={[{ href: "/", label: "トップ" }, { label: "コラム" }]} />}
    >
      {columns.length === 0 ? (
        <p className="text-muted-foreground">記事は準備中です。</p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {columns.map((c) => (
            <li key={c.slug}>
              {/* 区切り線のリストのまま、左に小さいサムネを置く（2026/12/5、ユーザー判断。CLAUDE.mdの「細い区切り線の1カラム構成」） */}
              <Link href={`/column/${c.slug}`} className="group flex items-start gap-4 py-6 md:gap-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={columnThumbnailSrc(c.slug)}
                  width={1200}
                  height={630}
                  alt=""
                  className="mt-1 h-auto w-28 shrink-0 rounded-md border border-ink md:w-52"
                />
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <CategoryBadge>{c.category}</CategoryBadge>
                    <time dateTime={c.publishedAt} className="text-sm text-muted-foreground">
                      {formatDate(c.publishedAt)}
                    </time>
                  </div>
                  <p className="font-heading text-lg font-bold text-foreground group-hover:text-red md:text-xl">{c.title}</p>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </LegalLayout>
  )
}
