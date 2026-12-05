// 新しい記事の見本（2026/12/4）。フォルダ名が「_」で始まるので、ページとしては公開されない。
// 使い方: ①lib/columns.ts の columns に記事の情報を足す ②このファイルを app/column/<slug>/page.tsx に写し、SLUG と本文を書き換える
import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"
import {
  CategoryBadge,
  ColumnH2,
  EndCta,
  MidCta,
  PublishedAt,
  Toc,
  columnBreadcrumb,
} from "@/components/column-parts"
import { findColumn } from "@/lib/columns"
import { siteConfig } from "@/lib/site-config"

const SLUG = "example"

export function generateMetadata(): Metadata {
  const c = findColumn(SLUG)
  return { title: `${c.title} | ${siteConfig.appName}`, description: c.description }
}

export default function ColumnArticle() {
  const c = findColumn(SLUG)
  const toc = [
    { id: "answer", label: "先に答え" },
    { id: "detail", label: "くわしく" },
  ]
  return (
    <LegalLayout
      title={c.title}
      brandHeader
      beforeTitle={
        <>
          {columnBreadcrumb(c)}
          <CategoryBadge>{c.category}</CategoryBadge>
          <div className="h-3" />
        </>
      }
      afterTitle={<PublishedAt iso={c.publishedAt} />}
    >
      <p>最初に、検索した人の疑問への答えを書く。</p>
      <Toc items={toc} />
      <section className="space-y-4">
        <ColumnH2 id="answer">先に答え</ColumnH2>
        <p>本文</p>
      </section>
      <MidCta>
        <p>記事で扱った困りごとにつながる一文。</p>
      </MidCta>
      <section className="space-y-4">
        <ColumnH2 id="detail">くわしく</ColumnH2>
        <p>本文</p>
      </section>
      <EndCta />
    </LegalLayout>
  )
}
