import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { Quiz } from "./quiz"

// 休み方でバレる お金の使い方診断（仕様：docs/SPEC-shindan.md）
const title = `休み方でバレる お金の使い方診断 | ${siteConfig.appName}`
const description = "たった3問に答えるだけで、お金の使い方がバレる？！ 結果はレシートで出てきます。金額は聞きません。答えはブラウザの中だけで使い、どこにも送りません。"

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/shindan" },
  twitter: { card: "summary_large_image", title, description },
}

export default function ShindanPage() {
  return <Quiz />
}
