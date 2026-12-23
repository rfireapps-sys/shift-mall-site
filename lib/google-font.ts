// OGP画像やサムネに使う文字だけを Google Fonts から読む
// （Vercelの next/og の例 loadGoogleFont と同じ考え方）。
// ビルド中の接続が一度失敗するとデプロイ全体が止まる（2026/12/23に接続のタイムアウトで失敗した）ので、間を空けてやり直す。
const ATTEMPTS = 4

async function get(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res
}

async function load(family: string, weight: number, text: string) {
  const css = await (
    await get(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)
  ).text()
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
  if (!url) throw new Error(`${family} を読み込めなかった`)
  return (await get(url)).arrayBuffer()
}

export async function loadGoogleFont(family: string, weight: number, text: string) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await load(family, weight, text)
    } catch (e) {
      if (attempt >= ATTEMPTS) throw e
      console.warn(`[google-font] ${family} の読み込みに失敗したので、やり直します（${attempt}/${ATTEMPTS - 1}）:`, e)
      // 1秒、2秒、4秒と間を広げる
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** (attempt - 1)))
    }
  }
}
