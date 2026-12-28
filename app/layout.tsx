import type { Metadata, Viewport } from 'next'
import { BIZ_UDPGothic } from 'next/font/google'
import { siteConfig, isReleased } from '@/lib/site-config'
import './globals.css'

const bizHeading = BIZ_UDPGothic({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-heading',
})

const bizBody = BIZ_UDPGothic({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-body',
})

const seoDescription = isReleased ? siteConfig.seoDescriptionReleased : siteConfig.seoDescription

export const metadata: Metadata = {
  metadataBase: new URL('https://shift-mall.com'),
  title: siteConfig.seoTitle,
  description: seoDescription,
  alternates: { canonical: './' },
  openGraph: {
    title: siteConfig.seoTitle,
    description: seoDescription,
    siteName: siteConfig.appName,
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seoTitle,
    description: seoDescription,
  },
  icons: {
    // 確定ロゴ（2026/11/18、ユーザー決定。元画像は ~/Documents/ロゴ関係/02_サイト）。
    // icon は透過、apple-icon は白背景。
    icon: [
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f5f7',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: siteConfig.appName,
      // 検索結果のサイト名がドメインになるため、別名を足す（末尾のドメインは予備）
      alternateName: ['Shift Mall', 'shift-mall.com'],
      url: 'https://shift-mall.com',
      inLanguage: 'ja',
    },
    {
      '@type': 'Organization',
      name: siteConfig.tradeName,
      url: 'https://shift-mall.com',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`light bg-background ${bizHeading.variable} ${bizBody.variable}`}>
      <body className="font-sans antialiased">
        {/* AdSense（2026/12/22）。async の script は React が <head> に移す。
            広告の出し方は AdSense の管理画面側で決まる。public/ads.txt と同じ発行者ID。 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3114705064801644"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
