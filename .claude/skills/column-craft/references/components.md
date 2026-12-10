# 実装：記事ページ・図・サムネ

体裁の型は2026-12-05にユーザーが決めた（本番反映済み）。型そのものは変えず、記事ごとに中身だけを入れる。型を変えたくなったら、手を動かす前にユーザーに相談する。

## ファイルの置き方

```
lib/columns.ts                         記事の一覧（slug・タイトル・説明・カテゴリ・公開日）
app/column/_template/                  見本。フォルダ名が「_」で始まるので公開されない
app/column/<slug>/page.tsx             記事の本文
app/column/<slug>/figures.tsx          記事の図（図があるとき）
app/column/<slug>/opengraph-image.tsx  サムネ（OGPはこのPNG。記事の頭・一覧の小サムネは、書き出しの後に scripts/column-thumbs.mjs が作る thumb.jpg を読む。PNGは写真の型だと約1MBあるため。npm run dev ではPNGを読む）
components/column-parts.tsx            記事と図の共通部品
lib/column-thumbnail.tsx               サムネの型
```

一覧ページ（`app/column/page.tsx`）とサイトマップ（`app/sitemap.ts`）は `lib/columns.ts` から作られるので、直接触らない。

## 手順

1. `lib/columns.ts` の `columns` の**先頭**に記事を足す（新しい記事ほど上）。`publishedAt` は本番に出す予定の日（YYYY-MM-DD）。マージが別の日になったら直す。
2. `app/column/_template/page.tsx` と `opengraph-image.tsx` を `app/column/<slug>/` に写し、`SLUG` と本文とサムネの文字を書き換える。
3. 図があれば `figures.tsx` に分けて書く（1本目の `app/column/kakemochi-nenmatsu-chosei/figures.tsx` が実例）。
4. 出典は `const sources = [{ label, href }, ...]` にまとめ、最後の手順の節の最後に `<SourceList items={sources} />` を置く（`@/app/income-walls/parts` から読み込む）。
5. ファイルの先頭のコメントに、基準の年（例：2026年分）と、見直すきっかけ（税制改正など）と、レビューを通したかを書く。
6. `npm run build` が通ることを確かめる。

slug は、検索の言葉をローマ字にした短い形（例：`kakemochi-nenmatsu-chosei`）。

## 記事の部品（`components/column-parts.tsx`）

| 部品 | 使い方 |
|---|---|
| `LegalLayout`（`@/components/legal-layout`） | 記事の枠。`brandHeader`・`beforeTitle={columnBeforeTitle(c)}`・`afterTitle={<PublishedAt iso={c.publishedAt} />}` を渡す |
| `Toc` | 目次。`items={[{ id, label }]}`。id は `ColumnH2` の id とそろえる |
| `ColumnH2` / `ColumnH3` | 見出し。`ColumnH2` には `id` を付ける |
| `Terms` | 用語の箱。`items={[{ term, desc }]}`。正式名称と、ふつうの言葉での意味 |
| `MidCta` | 途中の案内。中の文は記事ごとに書く。記事の困りごととシフトモールの機能をつなぐ一文にし、「見込みなので実際の金額は明細で確かめる」のような限界も書く |
| `EndCta` | 末尾の案内。引数なし |
| `Em` | 赤い太字。赤だけを拾い読みしても要点が分かるように付ける（付け方は `writing-rules.md` の「構成」）。答えの1行の `<p className="font-bold text-foreground">` の中でも使う |

## 図の部品

図は、流れ・金額の差・判断の順番を見せる所にだけ使う。

| 部品 | 見せるもの |
|---|---|
| `Figure`（`caption` 必須）・`FigureNote` | 図の枠と、図の下の注記（条件・出典） |
| `FlowColumns`・`FlowStep`（`tone`: `plain`/`red`/`muted`）・`FlowArrow` | 流れ。`red` は読み手に一番関係する結論、`muted` は「しない」側。2列で並べるときは `FlowColumns` |
| `CompareCards`・`CompareCard`（`label`・`sub`・`value`・`highlight`） | 金額の差。2枚を横に並べる。`value` は折り返さないので短くする |
| `ChartQuestion`・`ChartBranch`（`label`）・`ChartResult`（`need`） | はい／いいえの判断の順番。`need` は読み手に手続きがいる結論（赤い地に白い文字） |

新しい種類の図が要るときは、先に既存の部品の組み合わせで描けないかを考える。描けなければ、部品を足す案をユーザーに出す（スキル `design-references` を使い、要素ごとに根拠を付ける）。

## サムネ（`lib/column-thumbnail.tsx`）

2026-12-06から、写真の型を使う（ユーザー判断。サムネだけは手に取りたくなる見た目にするため）。

```tsx
columnThumbnail({
  category: "税金",
  titleLines: ["1行目（13文字まで）", "2行目（13文字まで）"],
  background: "images/column/<写真>.jpg",
})
```

- 写真を全面に自然な色のまま敷き、ロゴの行とタイトル2行を、文字に添う半透明の白い帯に乗せる。下段の要点の箱は出さない（ユーザーが「いらない」と判断）。
- 写真の選び方：
  - Unsplash（https://unsplash.com/ja）の無料の写真から選ぶ。検索で「無料」に絞り、有料の Unsplash+ は使わない。商用利用ができ、名前の記載も要らないことは、ユーザーが以前に確かめている
  - 記事の季節や読み手の場面が伝わる、物や景色の写真にする（1本目は年の瀬の夜の路地）。書類や電卓そのものの写真は、ありがちに見えやすい
  - 人物が写っている写真、他社の看板や商標が写っている写真、年や日付が写っている写真は避ける
  - 暗めの写真のほうが、白い帯が浮いて文字が読みやすい
  - 候補を2〜3枚、URLと選んだ理由を付けて見せ、ユーザーに選んでもらう。ダウンロードはユーザーがする（`~/Downloads` に入る）
- 置き方：`sips -s format jpeg -s formatOptions 78 --resampleWidth 1600 <元の写真> --out public/images/column/<名前>.jpg` で横1600pxに縮めて置く。`opengraph-image.tsx` の先頭のコメントに、写真の題・撮影者・Unsplash の写真のIDを書く。
- 書き出したサムネはPNGで、写真があると約1MBになる（白地の型より重い）。

白地の型（写真なし）を使うときは、`background` を書かずに `points` を書く：

```tsx
columnThumbnail({
  category: "税金",
  titleLines: ["1行目（13文字まで）", "2行目（13文字まで）"],
  points: [{ text: "要点", highlight: true }, { text: "もう1つ" }],
})
```

- 上段（ロゴ・「コラム」・カテゴリ）は型で決まっていて、変えない。
- `titleLines` は2行、各13文字まで。記事のタイトル全体ではなく、検索の言葉と問いが伝わる短い形にする。1行目は墨、2行目はルビーで出る。
- `points` は1〜2個。本文の図や答えと同じ言葉にそろえる。文字は44pxで、記事の頭ではスマホで約0.27倍に縮んで約12pxになる。箱が横幅に収まらないときは言葉を短くする。短くした文言は、ユーザーに見せて了承をもらう（1本目では了承を取らずに出してしまった）。
- `alt` には記事のタイトル（またはその短い形）を入れる。
- 書体は BIZ UDPGothic Bold を、使う文字だけ Google Fonts から読み込む。ビルドの時にネットにつながっている必要がある。

## 配色の決まり

ルビー `#B90101`・黄 `#FFD400`・ピンク `#FE6965`・墨 `#111418`。白い文字をピンクの上に置かない（2.83:1で足りない）。墨の文字をルビーの上に置かない（2.70:1で足りない）。グラデーションは使わない。影はぼかしなしのずらし影。
