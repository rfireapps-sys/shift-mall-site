// ミニゲーム「レジピタ!!」のランキング API の中身。
// Cloudflare Pages Functions（functions/api/regipita/*.ts）から呼ぶ。
// 手元の確認用サーバーからも同じものを呼べるよう、Cloudflare の型には頼らず、
// D1 の使う部分だけを下の D1Like で書いている。外部のファイルは import しない
// （Node の型の取り除きでそのまま動かせるようにするため）。

// ---------- D1 の使う部分だけ ----------
export interface D1Stmt {
  bind(...values: unknown[]): D1Stmt
  first<T = Record<string, unknown>>(): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  run(): Promise<{ meta: { changes?: number } }>
}
export interface D1Like {
  prepare(sql: string): D1Stmt
}
export interface Env {
  DB?: D1Like
  /** IP をそのまま残さないよう、混ぜてからハッシュにする秘密の文字列。Pages の環境変数（Secret）に入れる */
  RANKING_PEPPER?: string
}

// ---------- ゲームの決まり（試作の HTML と合わせる） ----------
const GAME_SEC = 60
const PENALTY_SEC = 3
const MAX_OVERS = 20 // 3秒×20回で60秒を使い切る
/** お店ごとの点数の上限。試作の速さから見積もった、理論上の最大より少し上 */
const SHOPS = { hima: { maxScore: 60 }, busy: { maxScore: 120 } } as const
type Shop = keyof typeof SHOPS
/** 1回のぴったりには少なくとも2タップいる。速く見積もっても0.6秒より短くはできない */
const MIN_SEC_PER_PITTARI = 0.6
const MAX_RUN_MS = 30 * 60 * 1000
const STARTS_PER_MINUTE = 10
const RUN_TTL_MS = 2 * 24 * 60 * 60 * 1000
const TOP_N = 10

// ---------- 名前の検査 ----------
// 方針：NFKC でそろえたあと、使える文字（ひらがな・カタカナ・漢字・英数字）だけを許し、
// 読みをそろえた形（ひらがな・小書き文字なし・長音なし）で、NG の言葉が含まれていないかを部分一致で見る。
// 考え方は wordguard（MIT）の正規化を参考にした。言葉のリストは自前。
export const NAME_MAX = 6
export const DEFAULT_NAME = "ナナシ"

/** 読みをそろえた形で書く（ひらがな・長音なし・英字は小文字） */
export const NG_WORDS: readonly string[] = [
  // 死・暴力
  "しね", "4ね", "氏ね", "市ね", "ころす", "ころせ", "死ね", "死", "殺", "自殺", "じさつ", "てろ",
  // 悪口
  "ばか", "あほ", "かす", "くず", "ごみ", "きもい", "きしょい", "うざ", "ぶす", "ぶさいく", "でぶ", "はげ",
  "ぼけ", "くそ", "糞", "まぬけ", "のろま", "ざこ", "ぶた", "いんきゃ",
  // 差別
  "きちがい", "基地外", "気違い", "がいじ", "池沼", "ちしょう", "かたわ", "めくら", "つんぼ", "障害者",
  "ちょん", "支那", "しなじん", "土人", "どじん", "部落", "ぶらく", "えたひにん", "ざいにち", "在日", "ほも", "おかま",
  "にぐろ", "じっぷ",
  // 性的なこと
  "せっくす", "えっち", "えろ", "おっぱい", "ちくび", "乳首", "ちんこ", "ちんぽ", "ちんちん", "まんこ", "おめこ",
  "きんたま", "金玉", "ぺにす", "ふぇら", "くんに", "しゃせい", "射精", "おなに", "ぼっき", "勃起", "やりまん",
  "やりちん", "びっち", "いんらん", "淫", "姦", "せふれ", "あなる", "れいぷ", "ちかん", "痴漢", "ろりこん", "ぱいぱん",
  "ぬーど", "ぬど", "うんこ", "うんち", "しっこ", "おしっこ",
  // なりすまし
  "しふともる", "うんえい", "運営", "こうしき", "公式", "かんりしゃ", "管理者", "admin", "staff", "official",
  // 英語
  "fuck", "fuk", "shit", "sex", "porn", "dick", "cock", "pussy", "bitch", "cunt", "nigg", "fag", "rape", "kill",
  "nazi", "hitler", "penis", "anal", "boob", "slut", "whore",
]

/** NG の言葉に当たるけれど、名前として普通にあり得るもの（先に取り除いてから NG を見る）。読みをそろえた形（ひらがな・長音なし）で書く */
export const ALLOW_WORDS: readonly string[] = [
  "しなもん", "あほうどり", "はげたか", "ばかんす", "てろてろ", "かすみ", "かすが", "かすたど", "くずは", "くずもち",
]

const ALLOWED_CHARS = /^[\p{Script=Hiragana}\p{Script=Katakana}ー\p{Script=Han}々a-zA-Z0-9]+$/u
const SMALL_KANA: Record<string, string> = {
  ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お", っ: "つ", ゃ: "や", ゅ: "ゆ", ょ: "よ", ゎ: "わ", ゕ: "か", ゖ: "け",
}
const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b" }

/** 表示と保存に使う形（NFKC で全角英数・半角カナなどをそろえ、前後の空白を消す） */
export function canonicalName(raw: string): string {
  return raw.normalize("NFKC").trim()
}

/** NG の判定に使う、読みをそろえた形 */
function readingForm(name: string): string {
  let s = name.toLowerCase()
  // カタカナ → ひらがな
  s = s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
  s = s.replace(/[ぁぃぅぇぉっゃゅょゎゕゖ]/g, (c) => SMALL_KANA[c] ?? c)
  s = s.replace(/ー/g, "")
  for (const w of ALLOW_WORDS) s = s.split(w).join("　")
  return s
}

const ngNorm = NG_WORDS.map((w) => readingForm(w))

export type NameCheck = { ok: true; name: string } | { ok: false; reason: "empty" | "length" | "chars" | "ng" }

export function checkName(raw: string): NameCheck {
  const name = canonicalName(raw)
  if (name.length === 0) return { ok: false, reason: "empty" }
  if ([...name].length > NAME_MAX) return { ok: false, reason: "length" }
  if (!ALLOWED_CHARS.test(name)) return { ok: false, reason: "chars" }
  const r = readingForm(name)
  // 同じ文字の繰り返しを1文字にした形（「しねねね」「ばばか」）と、英字の数字の当て字を戻した形も見る
  const collapsed = r.replace(/(.)\1+/gu, "$1")
  const leet = r.replace(/[0-9]/g, (d) => LEET[d] ?? d)
  for (const form of [r, collapsed, leet]) {
    if (ngNorm.some((w) => w && form.includes(w))) return { ok: false, reason: "ng" }
  }
  return { ok: true, name }
}

// ---------- 小さな道具 ----------
function json(body: unknown, status = 200, cache = "no-store"): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  })
}

/** 日本時間の YYYYMMDD */
export function jstDay(nowMs: number): number {
  const d = new Date(nowMs + 9 * 60 * 60 * 1000)
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate()
}

async function sha256hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("")
}

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return null
  try {
    const v = await req.json()
    return v && typeof v === "object" ? (v as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const isShop = (v: unknown): v is Shop => typeof v === "string" && Object.hasOwn(SHOPS, v)
const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v)

// ---------- POST /api/regipita/start ----------
// 日替わりのプレイを始めたときに呼ぶ。返した runId を、スコアの送信に付けてもらう。
export async function handleStart(req: Request, env: Env, now: number, ip: string): Promise<Response> {
  const db = env.DB
  if (!db || !env.RANKING_PEPPER) return json({ error: "unavailable" }, 503)
  const body = await readJson(req)
  if (!body || !isShop(body.shop)) return json({ error: "bad_request" }, 400)

  const ipHash = (await sha256hex(`${env.RANKING_PEPPER}|${ip}`)).slice(0, 32)
  const recent = await db
    .prepare("SELECT COUNT(*) AS n FROM runs WHERE ip_hash = ? AND started_at > ?")
    .bind(ipHash, now - 60_000)
    .first<{ n: number }>()
  if ((recent?.n ?? 0) >= STARTS_PER_MINUTE) return json({ error: "too_many" }, 429)

  await db.prepare("DELETE FROM runs WHERE started_at < ?").bind(now - RUN_TTL_MS).run()
  const id = crypto.randomUUID()
  const day = jstDay(now)
  await db
    .prepare("INSERT INTO runs (id, shop, day, started_at, ip_hash) VALUES (?, ?, ?, ?, ?)")
    .bind(id, body.shop, day, now, ipHash)
    .run()
  return json({ runId: id, day })
}

// ---------- POST /api/regipita/score ----------
export async function handleScore(req: Request, env: Env, now: number): Promise<Response> {
  const db = env.DB
  if (!db) return json({ error: "unavailable" }, 503)
  const body = await readJson(req)
  if (!body || typeof body.runId !== "string" || typeof body.name !== "string" || !isInt(body.score) || !isInt(body.overs))
    return json({ error: "bad_request" }, 400)

  const nc = checkName(body.name.trim() === "" ? DEFAULT_NAME : body.name)
  if (!nc.ok) return json({ error: "name", reason: nc.reason }, 400)

  const run = await db
    .prepare("SELECT shop, day, started_at, submitted FROM runs WHERE id = ?")
    .bind(body.runId)
    .first<{ shop: string; day: number; started_at: number; submitted: number }>()
  if (!run || !isShop(run.shop)) return json({ error: "no_run" }, 404)
  if (run.submitted) return json({ error: "already" }, 409)

  const score = body.score
  const overs = body.overs
  const elapsedSec = (now - run.started_at) / 1000
  const plausible =
    score >= 0 &&
    score <= SHOPS[run.shop].maxScore &&
    overs >= 0 &&
    overs <= MAX_OVERS &&
    now - run.started_at <= MAX_RUN_MS &&
    // オーバーで減った分を引いても、ゲームの時間ぶんは経っているはず（通信の揺れで2秒ゆるめる）
    elapsedSec >= GAME_SEC - PENALTY_SEC * overs - 2 &&
    score <= elapsedSec / MIN_SEC_PER_PITTARI
  if (!plausible) return json({ error: "rejected" }, 422)

  // 同じプレイから2回送れないよう、先に印を付ける（同時に送られても1回だけ通る）
  const mark = await db.prepare("UPDATE runs SET submitted = 1 WHERE id = ? AND submitted = 0").bind(body.runId).run()
  if (!mark.meta.changes) return json({ error: "already" }, 409)

  await db
    .prepare("INSERT INTO scores (shop, day, name, score, overs, created_at, run_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(run.shop, run.day, nc.name, score, overs, now, body.runId)
    .run()
  const ahead = await db
    .prepare(
      "SELECT COUNT(*) AS n FROM scores WHERE shop = ? AND day = ? AND hidden = 0 AND (score > ? OR (score = ? AND created_at < ?))",
    )
    .bind(run.shop, run.day, score, score, now)
    .first<{ n: number }>()
  return json({ ok: true, name: nc.name, rank: (ahead?.n ?? 0) + 1, day: run.day })
}

// ---------- GET /api/regipita/ranking?shop=hima&period=day|all ----------
export async function handleRanking(req: Request, env: Env, now: number): Promise<Response> {
  const db = env.DB
  if (!db) return json({ error: "unavailable" }, 503)
  const url = new URL(req.url)
  const shop = url.searchParams.get("shop")
  const period = url.searchParams.get("period") === "all" ? "all" : "day"
  if (!isShop(shop)) return json({ error: "bad_request" }, 400)
  const day = jstDay(now)
  const rows =
    period === "day"
      ? await db
          .prepare(
            "SELECT id, name, score FROM scores WHERE shop = ? AND day = ? AND hidden = 0 ORDER BY score DESC, created_at ASC LIMIT ?",
          )
          .bind(shop, day, TOP_N)
          .all<{ id: number; name: string; score: number }>()
      : await db
          .prepare("SELECT id, name, score FROM scores WHERE shop = ? AND hidden = 0 ORDER BY score DESC, created_at ASC LIMIT ?")
          .bind(shop, TOP_N)
          .all<{ id: number; name: string; score: number }>()
  // 少しだけブラウザに覚えさせ、何度も開かれたときの読み取りを減らす
  return json({ shop, period, day, rows: rows.results }, 200, "public, max-age=10")
}
