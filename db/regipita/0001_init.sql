-- ミニゲーム「レジピタ!!」のランキング（Cloudflare D1）。
-- ダッシュボードの D1 → Console に貼って実行するか、
-- `npx wrangler d1 execute <DB名> --remote --file db/regipita/0001_init.sql` で流す。

-- プレイ開始の記録。スコアの送信が、本当に始めたプレイから来たかを確かめるため。
-- ip_hash は連続して始めるのを制限するためだけに使い、2日たつと消す（server.ts の handleStart）。
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  shop TEXT NOT NULL,
  day INTEGER NOT NULL,          -- 日本時間の YYYYMMDD
  started_at INTEGER NOT NULL,   -- ミリ秒
  ip_hash TEXT NOT NULL,
  submitted INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS runs_ip ON runs (ip_hash, started_at);
CREATE INDEX IF NOT EXISTS runs_started ON runs (started_at);

-- ランキングに載せるスコア。hidden=1 にすると、表から消える（変な名前を手で隠すため）。
CREATE TABLE IF NOT EXISTS scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  shop TEXT NOT NULL CHECK (shop IN ('hima', 'busy')),
  day INTEGER NOT NULL,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 6),
  score INTEGER NOT NULL CHECK (score BETWEEN 0 AND 200),
  overs INTEGER NOT NULL CHECK (overs BETWEEN 0 AND 20),
  created_at INTEGER NOT NULL,
  run_id TEXT NOT NULL UNIQUE,
  hidden INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS scores_day ON scores (shop, day, hidden, score DESC, created_at);
CREATE INDEX IF NOT EXISTS scores_all ON scores (shop, hidden, score DESC, created_at);

-- 変な名前を隠すとき（例）:
--   UPDATE scores SET hidden = 1 WHERE name = '〇〇';
