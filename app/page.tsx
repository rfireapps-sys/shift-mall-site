import { SiteHeader } from "@/components/site-header"
import { SiteHero } from "@/components/site-hero"
import { PhilosophySection } from "@/components/philosophy-section"
import { WhatIsShiftMall } from "@/components/what-is-shift-mall"
import { WhySection } from "@/components/why-section"
import { ShindanBanner } from "@/components/shindan-banner"
import { RegipitaBanner } from "@/components/regipita-banner"
import { PreregisterSection } from "@/components/preregister-section"
import { ColumnSection } from "@/components/column-section"
import { NewsSection } from "@/components/news-section"
import { HowItWorks } from "@/components/how-it-works"
import { GetApp } from "@/components/get-app"
import { SiteFooter } from "@/components/site-footer"
import { DownloadFab } from "@/components/download-fab"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <SiteHero />
        <WhatIsShiftMall />
        <HowItWorks />
        <PhilosophySection />
        <WhySection />
        <ShindanBanner />
        <RegipitaBanner />
        <ColumnSection />
        <NewsSection />
        <PreregisterSection />
        <GetApp />
        <SiteFooter />
        <DownloadFab />
      </main>
    </>
  )
}
