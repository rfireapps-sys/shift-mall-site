import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { CampaignButton } from "@/components/campaign-button"
import { siteConfig } from "@/lib/site-config"
import { type Column, formatDate } from "@/lib/columns"

// コラムの記事の部品（2026/12/4）。並びは、参考にした記事ページ（ユーザーが見せた cordy.jp の記事）の考え方を借りた：
// パンくず → カテゴリ・タイトル・公開日 → 目次 → 本文 → 途中と最後にシフトモールへの案内。

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="パンくずリスト" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-x-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {item.href ? (
              // 押せる高さを44pxに近づけるため、上下に余白を持たせる（実装チェックリスト①）
              <Link href={item.href} className="inline-block py-2 underline decoration-border underline-offset-4 hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="py-2">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function columnBreadcrumb(column: Column) {
  return (
    <Breadcrumb
      items={[
        { href: "/", label: "トップ" },
        { href: "/column", label: "コラム" },
        { label: column.title },
      ]}
    />
  )
}

export function CategoryBadge({ children }: { children: ReactNode }) {
  // 角丸スクエアのバッジ（デザイン方針）。黄の上は墨の文字
  return <span className="inline-block rounded-md bg-yellow px-2.5 py-1 text-xs font-bold text-ink">{children}</span>
}

export function PublishedAt({ iso }: { iso: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      公開日: <time dateTime={iso}>{formatDate(iso)}</time>
    </p>
  )
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-labelledby="toc-heading" className="rounded-lg border border-border bg-white p-6">
      <p id="toc-heading" className="font-heading text-sm font-bold text-foreground">
        目次
      </p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-foreground">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="inline-block py-1.5 underline decoration-border underline-offset-4 hover:text-red">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function ColumnH2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-6 border-l-4 border-red pl-3 font-heading text-xl font-bold text-balance text-foreground md:text-2xl">
      {children}
    </h2>
  )
}

export function ColumnH3({ children }: { children: ReactNode }) {
  return <h3 className="font-heading text-lg font-bold text-foreground">{children}</h3>
}

// 本文の途中に挟む案内。記事で扱った困りごとにつなげる一文を、記事ごとに children で渡す（売り込みの言い方は避ける）
export function MidCta({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-lg border-2 border-red bg-white p-6">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-red">Shift Mall</p>
      <div className="mt-2 text-foreground">{children}</div>
      <CampaignButton href={siteConfig.lineUrl} className="mt-4">
        公式LINEで知らせを受け取る
      </CampaignButton>
    </aside>
  )
}

// 記事の最後の案内。文面は、年収の壁のページの最後の案内（app/income-walls/line-cta.tsx、2026/11/22にユーザーが了承）と同じ。
// 配信開始後（isReleased）は「公開予定」の文を、ストアの案内に切り替えること。
export function EndCta() {
  return (
    <section aria-labelledby="end-cta" className="space-y-4 border-t border-border pt-10">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-red md:text-sm">About the app</p>
      <h2 id="end-cta" className="font-heading text-2xl font-bold text-balance text-foreground md:text-3xl">
        複数の仕事の収入を、ひとつにまとめて見たい人へ
      </h2>
      <p className="max-w-3xl text-muted-foreground">
        {siteConfig.appName}は掛け持ちや副業の勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。{siteConfig.releaseTiming}にAndroid版の検証版を公開する予定です。公式LINEで、公開のお知らせを受け取れます。
      </p>
      <CampaignButton href={siteConfig.lineUrl}>公式LINEで知らせを受け取る</CampaignButton>
      <p className="pt-4">
        <Link href="/column" className="inline-block py-3 text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground">
          コラムの一覧へ戻る
        </Link>
      </p>
    </section>
  )
}
