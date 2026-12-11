import { columns } from "@/lib/columns"
import { getColumnViews } from "@/lib/column-views"
import { OtherColumnsList } from "@/components/other-columns-list"

// コラムの最後に並べる「ほかのコラム」（2026/12/10、ユーザー指示「閲覧数が多いコラムが一覧で並ぶ」）。
// 閲覧数はビルドのときに取る（lib/column-views.ts）。
// コラムが少ないうちは人気順にしても新着順とほぼ同じなので、POPULAR_MIN 本までは新着順にする（私の判断。本数はあとで変えてよい）。
const POPULAR_MIN = 5

export async function OtherColumns() {
  // 本数が足りないうちも取りに行くのは、クエリが通るか（ビルドのログ）を先に確かめられるようにするため
  const fetched = await getColumnViews()
  const views = columns.length >= POPULAR_MIN ? fetched : null
  const ordered = views
    ? // 閲覧数の多い順。同じ数なら新しい順（columns は新しい順に並んでいる）
      [...columns].sort((a, b) => (views.get(b.slug) ?? 0) - (views.get(a.slug) ?? 0))
    : columns
  // 開いている記事を除くのは、記事ごとに slug を渡さずに済むよう、ブラウザ側（パス）で行う
  return <OtherColumnsList columns={ordered} popular={views !== null} />
}
