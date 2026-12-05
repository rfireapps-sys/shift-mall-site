import type { Metadata } from "next"
import Link from "next/link"
import { LegalLayout } from "@/components/legal-layout"
import { Breadcrumb, CategoryBadge } from "@/components/column-parts"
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
              <Link href={`/column/${c.slug}`} className="group block space-y-2 py-6">
                <div className="flex flex-wrap items-center gap-3">
                  <CategoryBadge>{c.category}</CategoryBadge>
                  <time dateTime={c.publishedAt} className="text-sm text-muted-foreground">
                    {formatDate(c.publishedAt)}
                  </time>
                </div>
                <p className="font-heading text-lg font-bold text-foreground group-hover:text-red md:text-xl">{c.title}</p>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </LegalLayout>
  )
}
