// コラムの閲覧数を、ビルドのときに Cloudflare Web Analytics から取る（2026/12/10、ユーザーが案P1を選んだ）。
// サイトは静的に書き出すので、並び順はビルドのたびに決まる（毎週金曜にコラムを出すので、少なくとも週1回は更新される）。
// 新しいデータは集めない。すでに使っている Web Analytics の数を読むだけ。
//
// 環境変数（Cloudflare Pages の Settings → Variables and Secrets に置く。リポジトリには書かない）：
//   CF_ANALYTICS_API_TOKEN     … 読み取り専用のAPIトークン（Account Analytics: Read）
//   CF_ACCOUNT_ID              … CloudflareのアカウントID
//   CF_WEB_ANALYTICS_SITE_TAG  … Web Analytics のサイトのタグ（shift-mall.com）
// どれかがない、APIが失敗した、項目の名前が違った、のどれでも null を返し、呼ぶ側は公開が古い順にする（ビルドは止めない）。
//
// クエリの形（rumPageloadEventsAdaptiveGroups・siteTag・requestPath）は、公式ドキュメントでは確かめられず、
// 第三者の例（2023年）をもとにしている。トークンを置いた後のビルドのログで、警告が出ていないかを確かめる。

const ENDPOINT = "https://api.cloudflare.com/client/v4/graphql"
// 取る期間。Adaptive のデータセットは少なくとも31日分残る（公式の limits のページ。RUM の名前は出ていない）ので、30日にする
const DAYS = 30

const QUERY = `
query ColumnViews($accountTag: string!, $siteTag: string!, $since: Date!) {
  viewer {
    accounts(filter: { accountTag: $accountTag }) {
      rumPageloadEventsAdaptiveGroups(
        limit: 1000
        filter: { siteTag: $siteTag, date_geq: $since, requestPath_like: "/column/%" }
        orderBy: [count_DESC]
      ) {
        count
        dimensions { requestPath }
      }
    }
  }
}`

type Row = { count: number; dimensions: { requestPath: string } }

let cache: Promise<Map<string, number> | null> | undefined

// slug → 直近30日の閲覧数（ページの読み込み数）
export function getColumnViews(): Promise<Map<string, number> | null> {
  cache ??= fetchColumnViews()
  return cache
}

async function fetchColumnViews(): Promise<Map<string, number> | null> {
  const token = process.env.CF_ANALYTICS_API_TOKEN
  const accountTag = process.env.CF_ACCOUNT_ID
  const siteTag = process.env.CF_WEB_ANALYTICS_SITE_TAG
  if (!token || !accountTag || !siteTag) return null

  const since = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { accountTag, siteTag, since } }),
      signal: AbortSignal.timeout(10_000),
    })
    const json = await res.json()
    if (!res.ok || json.errors?.length) {
      console.warn("[column-views] 閲覧数を取れなかったので、古い順にします:", res.status, JSON.stringify(json.errors ?? json))
      return null
    }
    const rows: Row[] = json.data?.viewer?.accounts?.[0]?.rumPageloadEventsAdaptiveGroups ?? []
    const views = new Map<string, number>()
    for (const row of rows) {
      // "/column/<slug>" と "/column/<slug>/" をまとめる。一覧（/column）や画像のパスは数えない
      const m = /^\/column\/([^/?#]+)\/?$/.exec(row.dimensions.requestPath)
      if (!m) continue
      views.set(m[1], (views.get(m[1]) ?? 0) + row.count)
    }
    console.log(`[column-views] ${views.size}本の閲覧数を取りました（直近${DAYS}日）`)
    return views
  } catch (e) {
    console.warn("[column-views] 閲覧数を取れなかったので、古い順にします:", e)
    return null
  }
}
