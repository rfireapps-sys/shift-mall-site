import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { Quiz } from "./quiz"

// 休み方でバレる お金の使い方診断（仕様：docs/SPEC-shindan.md）
const title = `休み方でバレる お金の使い方診断 | ${siteConfig.appName}`
const description = "1週間の休み方と、空想のお金の使い方を選ぶ3問の診断です。金額は聞きません。答えはブラウザの中だけで使い、どこにも送りません。"

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/shindan" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ShindanPage() {
  return <Quiz />
}
