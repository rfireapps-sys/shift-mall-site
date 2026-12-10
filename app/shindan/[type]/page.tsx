import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { types, typeOrder } from "@/lib/shindan/data"
import { Result } from "./result"

// タイプごとの結果のページ（16ページ）。仕様：docs/SPEC-shindan.md の 1・2
export const dynamicParams = false

export function generateStaticParams() {
  return typeOrder.map((type) => ({ type }))
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params
  const t = types[type]
  const title = `${t.group}${t.person}タイプ｜休み方でバレる お金の使い方診断 | ${siteConfig.appName}`
  const description = `休み方でバレる お金の使い方診断の「${t.group}${t.person}タイプ」の結果です。1週間の休み方と、空想のお金の使い方を選ぶ3問の診断です。`
  return { title, description, openGraph: { title, description, url: `/shindan/${type}` }, twitter: { card: "summary_large_image", title, description } }
}

export default async function ShindanResultPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params
  return <Result slug={type} />
}
