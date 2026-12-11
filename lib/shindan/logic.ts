// 診断の判定と、答えの受け渡し（仕様：docs/SPEC-shindan.md）。
// 答えはURLに入れず、sessionStorage にだけ置く。注記「答えはブラウザの中だけで使い、どこにも送っていません」を守れるようにするため。
import { types, typeOrder, type ForWhom, type PickStyle, type UseStyle } from "./data"

export const STORAGE_KEY = "shift-mall-shindan"

export type ShindanAnswers = {
  slug: string
  restDays: number[] // 休んだ3日（0=月 … 6=日、小さい順）
  use: UseStyle
  pick: PickStyle
  forWhom: ForWhom
  date: string // 診断した日（YYYY/MM/DD）
}

export function restKey(days: number[]) {
  return [...days].sort((a, b) => a - b).join(",")
}

// 休み3日が全部続いているときだけ「連休」。日曜（6）と月曜（0）は続いているとみなす（2026/12/4、ユーザー判断）
export function isRenkyu(days: number[]) {
  if (days.length !== 3) return false
  const set = new Set(days)
  return [0, 1, 2, 3, 4, 5, 6].some((i) => [i, (i + 1) % 7, (i + 2) % 7].every((d) => set.has(d)))
}

export function findType(days: number[], use: UseStyle, pick: PickStyle, forWhom: ForWhom) {
  const rest = isRenkyu(days) ? "renkyu" : "komame"
  const slug = typeOrder.find((s) => {
    const t = types[s]
    return t.rest === rest && t.use === use && t.pick === pick && t.forWhom === forWhom
  })
  if (!slug) throw new Error("タイプが見つからない")
  return slug
}

export function todayLabel(d = new Date()) {
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`
}

export function saveAnswers(a: ShindanAnswers) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(a))
  } catch {
    // 保存できない設定のブラウザでは、結果のページが「訪れた人の表示」になるだけなので、何もしない
  }
}

export function loadAnswers(slug: string): ShindanAnswers | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const a = JSON.parse(raw) as ShindanAnswers
    return a.slug === slug && Array.isArray(a.restDays) && a.restDays.length === 3 ? a : null
  } catch {
    return null
  }
}

export const answerLabels = {
  use: { now: "すぐ使う", save: "取っておく" },
  pick: { quick: "パッと", careful: "じっくり" },
  forWhom: { self: "自分の物", others: "贈り物" },
  // 結果のレシートの「→」の行。単語で止めず「〜派」で終える（2026/12/11、ユーザー指示：体言止めが不自然だったため）
  axisUse: { now: "いますぐ使う派", save: "とっておく派" },
  axisRest: { renkyu: "連休でまとめて休む派", komame: "こまめに休む派" },
  axisPick: {
    self: { quick: "自分のものをパッと選ぶ派", careful: "自分のものをじっくり選ぶ派" },
    others: { quick: "誰かのためにパッと選ぶ派", careful: "誰かのためにじっくり選ぶ派" },
  },
} as const
