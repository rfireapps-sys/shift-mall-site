import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowDown, ChevronDown, ChevronRight } from "lucide-react"
import { CampaignButton } from "@/components/campaign-button"
import { siteConfig } from "@/lib/site-config"
import { type Column, formatDate } from "@/lib/columns"
import { CategoryBadge, columnThumbnailSrc } from "@/components/column-card-parts"
import { OtherColumns } from "@/components/other-columns"
import { ShindanBanner } from "@/components/shindan-banner"
import { MarkColumnRead } from "@/components/mark-column-read"

// 一覧ページなど、これまでどおり column-parts から読めるようにしておく
export { CategoryBadge, columnThumbnailSrc }

// コラムの記事の部品（2026/12/4）。並びは、参考にした記事ページ（ユーザーが見せた cordy.jp の記事）の考え方を借りた：
// パンくず → カテゴリ・タイトル・公開日 → 目次 → 本文 → 途中と最後にシフトモールへの案内。

export function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="パンくずリスト" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex min-w-0 max-w-full items-center gap-x-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            {item.href ? (
              // 押せる高さを44pxに近づけるため、上下に余白を持たせる（実装チェックリスト①）
              <Link href={item.href} className="inline-block py-2 underline decoration-border underline-offset-4 hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              // 記事名はスマホでは1行で切る。本文の前にタイトルが何度も並び、書き出しが下へ押し下げられるため（2026/12/5、ユーザー判断）。
              // 切れても読み上げでは全文を読む
              <span aria-current="page" className="min-w-0 truncate py-2 md:whitespace-normal">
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

// 記事の頭。並びは、パンくず → カテゴリ → タイトル → 公開日 → サムネ → 本文。
// タイトルを画像より先に文字で読ませる（2026/12/22、GPTのレビューを受けてユーザーが受け入れた。
// それまでは、サムネをタイトルの上に置いていた）
export function columnBeforeTitle(column: Column) {
  return (
    <>
      {columnBreadcrumb(column)}
      <CategoryBadge>{column.category}</CategoryBadge>
      <div className="h-3" />
    </>
  )
}

// 記事の構造化データ（Article）。著者と発行者は、app/layout.tsx の Organization と同じ屋号にそろえる。
// 更新日は記録していないので、dateModified は出さない
function columnJsonLd(column: Column) {
  const site = "https://shift-mall.com"
  const organization = { "@type": "Organization", name: siteConfig.tradeName, url: site }
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: column.title,
    description: column.description,
    // 日付だけだとリッチリザルトテストで指摘されるので、日本時間の0時にする
    datePublished: `${column.publishedAt}T00:00:00+09:00`,
    image: `${site}${columnThumbnailSrc(column.slug)}`,
    mainEntityOfPage: `${site}/column/${column.slug}`,
    inLanguage: "ja",
    author: organization,
    publisher: organization,
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

export function columnAfterTitle(column: Column) {
  return (
    <>
      {columnJsonLd(column)}
      <MarkColumnRead slug={column.slug} />
      <p className="text-sm text-muted-foreground">
        公開日: <time dateTime={column.publishedAt}>{formatDate(column.publishedAt)}</time>
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={columnThumbnailSrc(column.slug)}
        width={1200}
        height={630}
        alt=""
        className="mt-5 h-auto w-full rounded-lg border-2 border-ink"
      />
    </>
  )
}

// 記事の本文の文字組み（2026/12/22、GPTのレビューの推奨値。行間1.9、段落の間はスマホで読みやすい幅にする）
export const columnArticleClass = "leading-[1.9]"

// 目次は畳んで出す（2026/12/22。スマホで、導入から本文までが遠くなるため）
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="目次" className="rounded-lg border border-border bg-white px-5 py-1">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-heading text-sm font-bold text-foreground [&::-webkit-details-marker]:hidden">
          この記事の目次
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ol className="list-decimal space-y-1 pb-3 pl-5 text-foreground">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="inline-block py-1.5 underline decoration-border underline-offset-4 hover:text-red">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  )
}

// 赤い太字。赤い所だけを上から拾い読みしても、記事の要点と条件が分かるように付ける（2026/12/10、ユーザー指示）。
// 年収の壁のページ（app/income-walls/parts.tsx の Em）と同じ見た目。ルビーは背景の上で6.28:1
export function Em({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-red">{children}</strong>
}

export function ColumnH2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-6 border-l-4 border-red pl-3 font-heading text-[1.375rem] leading-snug font-bold text-balance text-foreground md:text-[1.625rem]">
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
    <>
    <section aria-labelledby="end-cta" className="space-y-4 border-t border-border pt-10">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-red md:text-sm">シフトモールについて</p>
      <h2 id="end-cta" className="font-heading text-2xl font-bold text-balance text-foreground md:text-3xl">
        複数の仕事の収入を、ひとつにまとめて見たい人へ
      </h2>
      <p className="max-w-3xl text-muted-foreground">
        {siteConfig.appName}は掛け持ちや副業の勤務時間を入力すると、複数の仕事を合わせた収入の見込みが分かるアプリです。{siteConfig.releaseTiming}にAndroid版の検証版を公開する予定です。公式LINEで、公開のお知らせを受け取れます。
      </p>
      <CampaignButton href={siteConfig.lineUrl}>公式LINEで知らせを受け取る</CampaignButton>
    </section>
    {/* アプリの案内のあとに、診断の案内（小さい版）→ ほかのコラム（閲覧数の順。少ないうちは新着順）→ 一覧へ戻る、の順に置く */}
    <ShindanBanner compact />
    <OtherColumns />
    <p>
      <Link href="/column" className="inline-block py-3 text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground">
        コラムの一覧へ戻る
      </Link>
    </p>
    </>
  )
}

// ── 記事の図の部品（2026/12/5に1本目の figures.tsx から移した。ユーザー判断）──
// 画像にせずHTMLで描くのは、読み上げで中身を読めて、文言を直しやすくするため。
// 図は飾りにせず、文章だけでは追いにくい「流れ」「金額の差」「判断の順番」を見せる所にだけ使う
// （書き方の方針、Buljan 2018。見本帖 web-mihoncho-3 PART5-09 インフォグラフィック）。
// 部品の形を記事どうしでそろえる（見本帖 web-mihoncho-3 PART4 COLUMN p.136「反復」）。

// 図の枠。caption は「図1　〜」の形で、図が言いたいことを一文で書く
export function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="rounded-lg border-2 border-ink bg-white p-4 shadow-flat md:p-6">
      <figcaption className="mb-4 font-heading text-sm font-bold text-foreground md:text-base">{caption}</figcaption>
      {children}
    </figure>
  )
}

// 図の下の注記（条件・出典）
export function FigureNote({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-xs text-muted-foreground md:text-sm">{children}</p>
}

// 流れ図：上から下へ箱を並べる。並べた列を FlowColumns で横に並べると、2つの流れを比べられる
export function FlowColumns({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 md:gap-6">{children}</div>
}

// tone: plain＝ふつうの段階、red＝読み手に一番関係する結論、muted＝起きない・対象外の段階
export function FlowStep({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "red" | "muted" }) {
  const toneClass =
    tone === "red"
      ? "border-red bg-red text-white"
      : tone === "muted"
        ? "border-border bg-background text-foreground"
        : "border-ink bg-white text-foreground"
  return <div className={`rounded-lg border-2 px-2 py-2 text-center text-sm font-bold leading-snug text-balance [word-break:auto-phrase] md:text-base ${toneClass}`}>{children}</div>
}

export function FlowArrow() {
  return <ArrowDown className="mx-auto my-1 h-5 w-5 text-foreground/70" aria-hidden="true" />
}

// 比較カード：金額などの差を2つ並べて見せる。highlight＝差が出る（読み手が気をつける）方。
// 値はカードの下端にそろえる（説明の行数が左右で違っても、値の高さがそろうように）
export function CompareCards({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 md:gap-6">{children}</div>
}

export function CompareCard({
  label,
  sub,
  value,
  highlight = false,
}: {
  label: string
  sub?: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className={`flex flex-col rounded-lg border-2 p-3 md:p-4 ${highlight ? "border-red" : "border-ink"}`}>
      <p className="text-sm font-bold text-foreground">{label}</p>
      {sub && <p className="text-xs text-muted-foreground md:text-sm">{sub}</p>}
      <p className={`mt-auto pt-3 whitespace-nowrap font-heading text-2xl font-bold md:text-4xl ${highlight ? "text-red" : "text-foreground"}`}>{value}</p>
    </div>
  )
}

// はい／いいえのチャート：ChartQuestion → ChartBranch（はい・いいえ）→ ChartResult か次の ChartQuestion
export function ChartQuestion({ children }: { children: ReactNode }) {
  return <div className="rounded-lg border-2 border-ink bg-white p-3 text-sm font-bold leading-relaxed text-foreground md:text-base">{children}</div>
}

export function ChartBranch({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1 inline-flex h-7 min-w-12 shrink-0 items-center justify-center rounded-md bg-yellow px-2 text-xs font-bold text-ink">
        {label}
      </span>
      <div className="flex-1">{children}</div>
    </div>
  )
}

// need＝読み手に手続きがいる結論（赤で目立たせる）
export function ChartResult({ children, need = false }: { children: ReactNode; need?: boolean }) {
  return (
    <div
      className={`rounded-lg border-2 p-3 text-sm leading-relaxed md:text-base ${need ? "border-red bg-red font-bold text-white" : "border-border bg-background text-foreground"}`}
    >
      {children}
    </div>
  )
}

// 用語の箱。正式名称を残し、すぐあとにふつうの言葉で意味を書く（文化庁「公用文作成の考え方」、2026/12/5の書き方の方針）
export function Terms({ items }: { items: { term: string; desc: ReactNode }[] }) {
  return (
    <dl className="space-y-3 rounded-lg bg-white p-4 md:p-5">
      {items.map((t) => (
        <div key={t.term}>
          <dt className="font-bold text-foreground">{t.term}</dt>
          <dd>{t.desc}</dd>
        </div>
      ))}
    </dl>
  )
}

// 当時の人の言葉（原文のまま）。地の文と分けて大きく見せ、下に出典を書く
export function Quote({ children, source }: { children: ReactNode; source: ReactNode }) {
  return (
    <figure className="border-l-4 border-red bg-white px-5 py-5 md:px-7">
      <blockquote className="font-heading text-xl font-bold leading-relaxed text-foreground md:text-2xl">{children}</blockquote>
      <figcaption className="mt-3 text-sm text-muted-foreground">{source}</figcaption>
    </figure>
  )
}

// 大きな数字のカードを縦に並べる（数字を大きく、比べ方を小さく）
export function StatCards({ items }: { items: { label: string; value: string; note: string; highlight?: boolean }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((s) => (
        <li key={s.label} className={`rounded-lg border-2 p-4 ${s.highlight ? "border-red" : "border-ink"}`}>
          <p className="text-sm font-bold text-foreground">{s.label}</p>
          <p className={`font-heading text-3xl leading-tight font-bold md:text-4xl ${s.highlight ? "text-red" : "text-foreground"}`}>{s.value}</p>
          <p className="mt-1 text-xs text-muted-foreground md:text-sm">{s.note}</p>
        </li>
      ))}
    </ul>
  )
}

// 年表：出来事を上から時間の順に並べる
export function Timeline({ items }: { items: { year: string; text: ReactNode }[] }) {
  return (
    <ol className="ml-1.5 space-y-6 border-l-2 border-ink pl-5">
      {items.map((t) => (
        <li key={t.year} className="relative">
          <span className="absolute top-2 -left-[1.6875rem] h-3 w-3 rounded-sm bg-red" aria-hidden="true" />
          <p className="font-heading text-2xl font-bold text-red">{t.year}</p>
          <p>{t.text}</p>
        </li>
      ))}
    </ol>
  )
}
