import { Wordmark } from "@/components/wordmark"
import { siteConfig, isReleased } from "@/lib/site-config"
import { CampaignButton } from "@/components/campaign-button"
import { PhoneMockup } from "@/components/phone-mockup"

export function SiteHero() {
  return (
    <section id="top" className="relative flex min-h-[80svh] w-full flex-col justify-end overflow-hidden px-6 pb-0 pt-24 md:min-h-[92svh] md:pb-20 md:pt-32">
      {/* スマホは縦長の写真、PC（md以上）は横長の写真を使う（縦長の写真を横長に引き伸ばすと荒くなるため） */}
      <picture>
        <source media="(min-width: 768px)" srcSet="/images/hero-crossing-wide.webp" />
        <img
          src="/images/hero-crossing.jpg"
          alt=""
          className="photo-tone absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-3xl lg:max-w-[69rem]">
        <div className="lg:max-w-2xl">
          <div
            className="hero-fade inline-flex items-center rounded-sm bg-white py-1 pl-2 pr-3 shadow-flat-sm sm:hidden"
            style={{ animationDelay: "0s" }}
          >
            {/* スマホはヘッダーにロゴを出さないので、ここでロゴを見せる。写真の上で墨の文字が読めるよう、白い箱に乗せる（私の判断、2026/11/20） */}
            <img src="/logo.png" alt="" width={600} height={396} className="h-8 w-auto" />
            <Wordmark className="ml-2 text-lg leading-none tracking-wide text-ink" />
          </div>

          <p
            className="hero-fade mt-8 text-base font-bold tracking-wide text-white"
            style={{ animationDelay: "0.1s" }}
          >
            {siteConfig.appName} {isReleased ? "Androidで配信中" : "事前登録受付中"}
          </p>

          {/* 文節（inline-block）単位で改行させ、「しあわせ」「決められる」が途中で割れないようにする。
              文言を変えたら、ここの区切りも合わせて直すこと。 */}
          <h1 className="font-heading mt-4 text-[calc((100vw-3rem)/9.2)] font-bold leading-[1.3] text-white sm:text-6xl lg:text-6xl">
            <span className="hero-fade block" style={{ animationDelay: "0.2s" }}>
              <span className="inline-block">じぶんの</span>
              <span className="inline-block">しあわせを、</span>
            </span>
            <span className="hero-fade block" style={{ animationDelay: "0.32s" }}>
              {/* 写真の上ではルビーの文字が読めない（コントラスト比 約1.7〜2.2:1）ので、ルビーの箱に白い文字にする（6.85:1）。
                  白い箱にルビーの文字は「事前登録する」ボタンと見分けにくいため採らなかった（傾けない。ユーザー判断、2026/11/11） */}
              <span className="inline-block rounded-sm bg-red px-[0.12em] text-white">自分で</span>
              <span className="inline-block">決められるように。</span>
            </span>
          </h1>

          <p
            className="hero-fade mt-8 max-w-xl whitespace-pre-line text-base leading-relaxed text-white/85 md:text-lg"
            style={{ animationDelay: "0.46s" }}
          >
            {siteConfig.subCopy}
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-5" style={{ animationDelay: "0.56s" }}>
            <CampaignButton href={isReleased ? "#get" : "#preregister"} className="min-h-12 px-8 text-base">
              {isReleased ? "アプリを入手する" : "事前登録する"}
            </CampaignButton>
            <p className="text-sm font-medium text-white">
              {siteConfig.releaseTiming}
              {isReleased ? "にAndroid版の検証版を公開" : "にAndroid版の検証版を公開予定"}
            </p>
          </div>
          <p
            className="hero-fade mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white"
            style={{ animationDelay: "0.66s" }}
          >
            <span>{siteConfig.freeNote}</span>
            <span>{siteConfig.noSignupNote}</span>
          </p>

          {/* スマホ：本文の下から、アプリ画面の上の部分をのぞかせる（Heroの下端で切れる） */}
          <div className="hero-fade mt-10 lg:hidden" style={{ animationDelay: "0.76s" }}>
            <p className="mb-2 text-xs text-white">※ 画面はイメージです。</p>
            <PhoneMockup visibleHeight={230} />
          </div>
        </div>
      </div>

      {/* PC：右側に、ホーム（手前）とカレンダー（奥）を傾けて重ね、Heroの下端で切る。
          読み込み時に1回だけ、下からせり上がりながら傾く（globals.css の .hero-phone）。 */}
      <div className="pointer-events-none absolute inset-x-6 bottom-0 hidden lg:block">
        <div className="mx-auto flex max-w-[69rem] flex-col items-end">
          <p className="hero-fade mb-4 mr-[6px] text-xs text-white" style={{ animationDelay: "0.76s" }}>
            ※ 画面はイメージです。
          </p>
          <div className="relative h-[440px] w-[400px]">
            <div
              className="hero-phone absolute right-0 top-0"
              style={{ animationDelay: "0.76s", "--tilt": "10deg" } as React.CSSProperties}
            >
              <PhoneMockup screen="calendar" visibleHeight={540} />
            </div>
            <div
              className="hero-phone absolute left-0 top-16 z-10"
              style={{ animationDelay: "0.9s", "--tilt": "6deg" } as React.CSSProperties}
            >
              <PhoneMockup visibleHeight={540} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
