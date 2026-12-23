// 読んだコラムの記録（2026/12/23）。一覧の「あなたにおすすめ」に使う。
// ブラウザの中（localStorage）だけに置き、どこへも送らない。保存が使えない設定では、何もしない。
const KEY = "shiftmall:read-columns"

// 読んだ記事の slug をカンマ区切りで返す（useSyncExternalStore が比べられるよう、文字列にする）
export function readSlugsSnapshot(): string {
  try {
    return localStorage.getItem(KEY) ?? ""
  } catch {
    return ""
  }
}

export function subscribeReadSlugs(onChange: () => void) {
  window.addEventListener("storage", onChange)
  return () => window.removeEventListener("storage", onChange)
}

export function markColumnRead(slug: string) {
  try {
    const slugs = readSlugsSnapshot().split(",").filter(Boolean)
    if (!slugs.includes(slug)) localStorage.setItem(KEY, [...slugs, slug].join(","))
  } catch {}
}
