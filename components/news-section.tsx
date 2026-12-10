import { siteConfig, isReleased } from "@/lib/site-config"
import { Reveal } from "@/components/reveal"

// 配信開始後は、「予定」の項目を外し、配信開始のお知らせを先頭に置く。
const newsItems = isReleased
  ? [siteConfig.releasedNewsItem, ...siteConfig.newsItems.filter((item) => item.tag !== "予定")]
  : siteConfig.newsItems

export function NewsSection() {
  return (
    <section id="news" className="scroll-mt-20 px-6 pb-12 pt-24 md:pb-18 md:pt-36">
      <div className="mx-auto max-w-2xl rounded-sm border border-border bg-card px-6 py-8 shadow-flat-lg md:px-10 md:py-10 lg:max-w-[69rem] lg:px-12 lg:py-12">
        <Reveal>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] lg:text-xl text-red">News</p>
        </Reveal>
        <Reveal delay={40} className="mt-2">
          <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">お知らせ</h2>
        </Reveal>

        <ul className="mt-8 flex flex-col divide-y divide-border border-t border-border">
          {newsItems.map((item, i) => (
            <Reveal key={item.date + item.body} delay={i * 60} as="li" className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6">
              <div className="flex shrink-0 items-baseline gap-3 sm:w-44">
                <span className="font-heading text-sm tabular-nums text-foreground/60">{item.date}</span>
                <span
                  className={`rounded-sm px-2 py-0.5 text-xs font-bold ${
                    item.tag === "予定" ? "bg-yellow text-yellow-foreground" : "bg-foreground/10 text-foreground"
                  }`}
                >
                  {item.tag}
                </span>
              </div>
              {"href" in item ? (
                // リンクのお知らせは、本文に下線と矢印を付けて、押せると分かるようにする
                <p className="leading-relaxed">
                  <a href={item.href} className="group text-foreground underline decoration-red decoration-2 underline-offset-4 hover:text-red">
                    {item.body}
                    <span aria-hidden="true" className="ml-1 inline-block font-bold text-red transition-transform group-hover:translate-x-0.5">→</span>
                  </a>
                </p>
              ) : (
                <p className="leading-relaxed text-foreground/80">{item.body}</p>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
