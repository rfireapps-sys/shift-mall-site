import type { ReactNode } from "react"
import { BIZ_UDGothic } from "next/font/google"
import { BrandLink, LegalFooter } from "@/components/legal-layout"

// レシートの等幅の文字（BIZ UDGothic）。診断のページでだけ読む
const receiptFont = BIZ_UDGothic({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-receipt" })

// 診断のページの枠。ヘッダーとフッターは年収の壁のページと同じ（仕様 6）。幅はPCの「一つの幅・一つの左端」（69rem）
export default function ShindanLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${receiptFont.variable} min-h-screen bg-background`}>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-[69rem] items-center px-6 py-2">
          <BrandLink />
        </div>
      </header>
      <main className="mx-auto max-w-[69rem] px-6 pb-16 pt-8 md:pt-12">{children}</main>
      <LegalFooter className="max-w-[69rem]" />
    </div>
  )
}
