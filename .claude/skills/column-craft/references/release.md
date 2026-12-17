# 描画の確認・stg・本番

本番を守るルールの要点。元の決まりは CLAUDE.md の「本番を守る作業ルール」で、食い違ったら CLAUDE.md に従う。

## 描画の確認

1. プレビューを開く：`preview_start` に `{name: "shift-mall-site-dev"}`（`.claude/launch.json`、ポート3000）。
2. 見るページ：`/column/<slug>`、`/column`（一覧の行）、`/column/<slug>/opengraph-image`（サムネの画像そのもの）。
3. 幅：スマホ（`resize_window` の `mobile`、375px）と、PC（`desktop`）。終わったら `desktop` に戻す。
4. 見る所：
   - 記事の頭：パンくずの記事名がスマホで1行に収まり「…」で切れるか（「トップ ＞ コラム」の下の行に回るのは、今の作り。2026-12-11に1本目・2本目で確かめた）、サムネの下段の文字が読めるか、タイトルの改行
   - 図：箱が横にはみ出さないか、`CompareCard` の金額が折り返さないか、題と本文の言葉がそろっているか
   - 一覧：小サムネと、右の文字の折り返し
   - 数字と単位の途中で改行されていないか（「2か／所以上」「20万／円」など）。スマホ幅は文節で折り返すので、数字と助数詞の間で切れることがある。切れていたら、その語を `<span className="whitespace-nowrap">` で囲む（2026-12-17、3本目で「2か所以上」が切れた）
   - 文字の大きさが12px未満になっていないか、タップできる所が約44px以上か
5. コンソールにエラーがないかを `read_console_messages` で見る。
6. スクリーンショットを撮ってからユーザーに見せる。ソースだけで「問題ない」と言わない。

## stg

確認なしで進めてよい（2026-10-11の決め）。

1. `git -C <リポジトリ> branch --show-current` が `stg` か、`git status --short` と `git diff` を見る。
2. コミットは、記事のファイルを1つずつ `git add` する（`-A` と `.` は使わない）。ふつう入れるのは `lib/columns.ts`、`app/column/<slug>/` の中のファイル。自分が作っていない変更は入れない。
3. コミットの文は日本語で、何を足したかを書く。末尾に、そのときの指示にある Co-Authored-By の行を付ける。
4. `git push origin stg`。
5. デプロイの完了を確かめる：`gh api repos/rfireapps-sys/shift-mall-site/commits/<SHA>/check-runs --jq '.check_runs[]|{name,status,conclusion}'` で、`Cloudflare Pages` が `completed`・`success` になるのを待つ。失敗したら、ログを見て直す。
6. stg（`https://stg.shift-mall-site.pages.dev`）は Cloudflare Access のログインが要る。見るときは、ユーザーにブラウザでログインしてもらう。ログインは代わりにしない。

## 本番

1. stg のデプロイが成功し、表示を確かめてから進める。
2. 出す前に、`git -C <リポジトリ> fetch origin` のあと `git -C <リポジトリ> log --oneline origin/main..origin/stg` で、本番に出るコミットを全部見る。同じフォルダでは別のセッションも動くので、コラム以外のコミット（ミニゲームの API など）が stg に入っていることがある（2026-12-17、3本目のときに、別セッションのミニゲームの API が混ざっていた）。
   - コラムのコミットだけなら、次の手順で stg からPRを作る。
   - コラム以外が混ざっていたら、マージせずにユーザーに見せ、「コラムだけ出す」か「stg ごと出す」かを聞く。コラムだけ出すときは、作業フォルダを汚さないよう、`git worktree add -b release/<slug> <スクラッチパッドのパス> origin/main` で main から別のフォルダにブランチを作り、コラムのコミットだけを古い順に `cherry-pick` する。`git diff --stat HEAD origin/stg` で、残った差がコラム以外のファイルだけかを確かめてから push し、そのブランチから main へのPRを作る。マージのあと worktree は消す（GitHub のブランチの削除は確認が要るので残す）。
3. `stg` から `main` へのPRを作る（`gh pr create --base main --head stg`）。本文の末尾に、そのときの指示にあるクレジットの行を付ける。PRの中身に、自分が入れていないコミットが混ざっていないかを `gh pr view <番号> --json commits` で見る。混ざっていたら、内容をユーザーに見せる。
4. ユーザーに確認を取る。示すもの：
   - 何をするか（PR番号と、入るコミット）
   - 公開先（`https://shift-mall.com/column/<slug>` と `/column`）
   - 戻し方（Cloudflare Pages のロールバック。Workers & Pages → `shift-mall-site` → デプロイ → 戻したい本番デプロイの「Details」→「デプロイを管理する」→「この展開にロールバックする」）
   - PRの先頭コミットのフルSHA（`gh pr view <番号> --json headRefOid`）
5. 了承をもらったら、直前にPRの先頭が確認したSHAと同じかを比べ、`gh pr merge <番号> --merge --match-head-commit <確認したSHA>` でマージする。直前に取り直した値は使わない。違っていたらマージせず、増えたコミットを見せて確認を取り直す。
6. 本番の確認：`curl -sI https://shift-mall.com/column/<slug>` と `/column` が200か、`/column/<slug>/opengraph-image` が `image/png` か。スマホ幅で記事の頭を見る。ブラウザのキャッシュで古い表示が出ることがあるので、強く再読み込みする。
7. 本番の表示がおかしいときは、直す前にまずロールバックで戻す。
