// コラムの一覧（2026/12/4、ユーザー決定）。検索で調べられている言葉をもとに、週1本ほど足していく。
// 記事の本文は app/column/<slug>/page.tsx に書き、ここには一覧・サイトマップ・記事の頭に出す情報だけを置く。
// 新しい記事ほど上に足す。publishedAt は本番に出した日（YYYY-MM-DD）。

import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"

export type Column = {
  slug: string
  title: string
  description: string
  category: string
  publishedAt: string
}

export const columns: Column[] = [
  {
    slug: "hataraku-mae-kabe-2027",
    title: "2027年に働き始める前に確かめたい年収の壁 契約の時間から見る4つの順番",
    description:
      "2027年に働き始める人は、年収の壁を「勤め先の社会保険、家族の健康保険の扶養、家族の税金、自分の税金」の順に確かめます。最初に見るのは年収ではなく、契約で決まった週の労働時間です。日本年金機構や国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2027-01-08",
  },
  {
    slug: "gakusei-baito-kakutei-shinkoku",
    title: "学生のバイトで確定申告をすると戻ってくる？ 勤労学生控除と還付",
    description:
      "学生のバイトの所得税は、2026年の収入が給与だけで合計178万円以下なら、引かれた分が確定申告で全額戻ります。勤労学生控除が主に住民税で役立つ理由、申告できる期間、親の扶養への影響を、国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2027-01-01",
  },
  {
    slug: "ishikawa-takuboku-shakkin",
    title: "月給25円で借金1,372円。石川啄木が書き残した借金は、今ならいくら？",
    description:
      "石川啄木が自分で書いた「借金メモ」の合計は1,372円で、月給25円の約55か月分にあたります。誰から借りたのか、日記に残る前借や質屋の話、今の金額への換算を、講演録や日記の翻刻などからまとめました。",
    category: "お金の話",
    publishedAt: "2026-12-25",
  },
  {
    slug: "baito-gensen-choshuhyo",
    title: "バイトの源泉徴収票はいつもらえる？ 掛け持ち・辞めた後・もらえないとき",
    description:
      "バイトの源泉徴収票は翌年の1月31日までに勤め先からもらいます。年の途中で辞めた人は辞めた日から1か月以内です。掛け持ちの場合や、もらえないときの手続きを、国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2026-12-23",
  },
  {
    slug: "noguchi-hideyo-shakkin",
    title: "渡米費の大半を一夜で使った野口英世。恩人が借りた300円は、今ならいくら？",
    description:
      "野口英世は1900年の渡米直前、用意した渡米費を送別の宴で大半を使いました。恩人の血脇守之助が高利貸しから借りた300円が、今ならいくらにあたるかも、大学の資料などからまとめました。",
    category: "お金の話",
    publishedAt: "2026-12-23",
  },
  {
    slug: "fukugyo-kakutei-shinkoku-20man",
    title: "副業の確定申告は20万円以下ならいらない？ 住民税の申告は別にいる場合",
    description:
      "勤め先1か所から給与をもらう人は、副業などの所得が年20万円以下なら、所得税の確定申告は原則いりません。20万円の数え方、副業がバイトの場合、20万円以下でも住民税の申告がいることや、確定申告をするなら副業も書くことを、国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2026-12-18",
  },
  {
    slug: "baito-kakutei-shinkoku",
    title: "バイトやパートでも確定申告はいる？ 派遣の場合とやり方",
    description:
      "バイトやパート、派遣の確定申告は、1か所で年末調整を受けていれば原則いりません。掛け持ちで年末調整されなかった給与などが年20万円を超える場合の考え方、いらなくても税金が戻る場合、住民税の申告、スマホでのやり方を、国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2026-12-11",
  },
  {
    slug: "kakemochi-nenmatsu-chosei",
    title: "掛け持ちバイトの年末調整はどっちで受ける？ 少ない方の扱いと確定申告が必要になる場合",
    description:
      "掛け持ちで働く人の年末調整は、扶養控除等申告書を出した1か所だけで受けます。どちらに出すかの考え方、少ない方の勤め先での扱い、確定申告や住民税の申告が必要になる場合を、国税庁などの資料をもとにまとめました。",
    category: "税金",
    publishedAt: "2026-12-05",
  },
]

export function findColumn(slug: string): Column {
  const column = columns.find((c) => c.slug === slug)
  if (!column) throw new Error(`lib/columns.ts に記事がない: ${slug}`)
  return column
}

// 記事の <title> と、SNSで共有したときの題名・説明をそろえる（指定しないと、SNSにはサイト全体の題名が出る）。
// openGraph を書くと親の指定が丸ごと置き換わるので、locale も書く。画像は各記事の opengraph-image.tsx が使われる
export function columnMetadata(c: Column): Metadata {
  return {
    title: `${c.title} | ${siteConfig.appName}`,
    description: c.description,
    openGraph: { title: c.title, description: c.description, siteName: siteConfig.appName, locale: "ja_JP", type: "article" },
    twitter: { card: "summary_large_image", title: c.title, description: c.description },
  }
}

// 2026-12-05 → 2026年12月5日
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  return `${y}年${m}月${d}日`
}
