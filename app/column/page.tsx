import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import { Breadcrumb } from "@/components/column-parts"
import { ColumnShelves } from "@/components/column-shelves"
import { columns } from "@/lib/columns"
import { getColumnViews } from "@/lib/column-views"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `コラム | ${siteConfig.appName}`,
  description: "掛け持ちや副業で働く人が、お金や働き方で迷ったときに読むコラムです。",
}

export default async function ColumnListPage() {
  // 閲覧数はビルドのときに取る。取れないときは、公開が古い順で「人気」の段を出す（2026/12/25、ユーザー指示）
  const views = await getColumnViews()
  const popular = views?.size ? [...columns].sort((a, b) => (views.get(b.slug) ?? 0) - (views.get(a.slug) ?? 0)) : [...columns].reverse()

  return (
    <LegalLayout
      title="コラム"
      brandHeader
      beforeTitle={<Breadcrumb items={[{ href: "/", label: "トップ" }, { label: "コラム" }]} />}
    >
      {columns.length === 0 ? (
        <p className="text-muted-foreground">記事は準備中です。</p>
      ) : (
        <ColumnShelves columns={columns} popular={popular} />
      )}
    </LegalLayout>
  )
}
