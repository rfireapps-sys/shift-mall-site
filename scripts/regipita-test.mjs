// レジピタ!! のランキング API の確認。`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/regipita-test.mjs`
import assert from "node:assert/strict"
import { checkName, handleStart, handleScore, handleRanking, jstDay } from "../lib/regipita/server.ts"
import { fakeD1 } from "./regipita-fake-d1.mjs"

// --- 名前 ---
const ok = (n) => assert.equal(checkName(n).ok, true, `通るはず: ${n}`)
const ng = (n, reason) => { const r = checkName(n); assert.equal(r.ok, false, `落ちるはず: ${n}`); if (reason) assert.equal(r.reason, reason, n) }
for (const n of ["ナナシ", "たろう", "かすみ", "Kasumi", "レジ王", "ｱｲｳ", "ＡＢＣ１２", "くずもち", "シナモン"]) ok(n)
ng("", "empty"); ng("あいうえおかき", "length"); ng("a b", "chars"); ng("<b>", "chars"); ng("😀", "chars"); ng("・", "chars")
for (const n of ["しね", "シネ", "ｼﾈ", "４ね", "しねねね", "バカ", "ばーか", "チンコ", "FUCK", "sh1t", "うんえい", "シフトモール", "公式", "死神", "kill", "s3x"]) ng(n, "ng")
assert.equal(checkName("ｱｲｳ").name, "アイウ")

// --- API ---
const env = { DB: fakeD1(), RANKING_PEPPER: "test" }
const post = (path, body) => new Request("http://x/api/regipita/" + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
const T0 = Date.UTC(2026, 11, 17, 3, 0, 0) // 日本時間 12:00
const start = async (shop = "hima", ip = "1.1.1.1", now = T0) => (await handleStart(post("start", { shop }), env, now, ip)).json()

assert.equal((await handleStart(post("start", { shop: "x" }), env, T0, "a")).status, 400)
assert.equal((await handleStart(post("start", { shop: "hima" }), { DB: env.DB }, T0, "a")).status, 503)

const r1 = await start()
assert.equal(r1.day, 20261217)
// 早すぎる送信は断る
let res = await handleScore(post("score", { runId: r1.runId, name: "たろう", score: 10, overs: 0 }), env, T0 + 30_000)
assert.equal(res.status, 422)
// 60秒たてば通る
res = await handleScore(post("score", { runId: r1.runId, name: "たろう", score: 10, overs: 0 }), env, T0 + 61_000)
assert.equal(res.status, 200); assert.equal((await res.json()).rank, 1)
// 2回目は断る
res = await handleScore(post("score", { runId: r1.runId, name: "たろう", score: 10, overs: 0 }), env, T0 + 62_000)
assert.equal(res.status, 409)
// オーバー10回（30秒減）なら30秒ほどで終わってよい
const r2 = await start()
res = await handleScore(post("score", { runId: r2.runId, name: "はなこ", score: 12, overs: 10 }), env, T0 + 29_000)
assert.equal(res.status, 200); assert.equal((await res.json()).rank, 1)
// オーバーを盛っても、短い時間で大きい点は出せない
const r3 = await start()
res = await handleScore(post("score", { runId: r3.runId, name: "ずる", score: 50, overs: 20 }), env, T0 + 5_000)
assert.equal(res.status, 422)
// 上限より大きい点は断る
const r4 = await start()
assert.equal((await handleScore(post("score", { runId: r4.runId, name: "ずる", score: 61, overs: 0 }), env, T0 + 61_000)).status, 422)
// NG の名前は断る（プレイは使われない）
const r5 = await start()
res = await handleScore(post("score", { runId: r5.runId, name: "しね", score: 3, overs: 0 }), env, T0 + 61_000)
assert.equal(res.status, 400); assert.equal((await res.json()).reason, "ng")
// 空の名前はナナシ
res = await handleScore(post("score", { runId: r5.runId, name: " ", score: 3, overs: 0 }), env, T0 + 61_000)
assert.equal((await res.json()).name, "ナナシ")
// 知らない runId
assert.equal((await handleScore(post("score", { runId: "nope", name: "a", score: 1, overs: 0 }), env, T0 + 61_000)).status, 404)
// 同じ回線から1分に10回まで
for (let i = 0; i < 4; i++) await start("busy", "9.9.9.9")
const many = await Promise.all(Array.from({ length: 8 }, () => handleStart(post("start", { shop: "busy" }), env, T0, "9.9.9.9")))
assert.ok(many.some((r) => r.status === 429))
// IP はそのまま残さない
assert.equal(env.DB.raw.prepare("SELECT COUNT(*) n FROM runs WHERE ip_hash LIKE '%9.9.9.9%'").get().n, 0)

// ランキング
const rank = await (await handleRanking(new Request("http://x/api/regipita/ranking?shop=hima&period=day"), env, T0 + 70_000)).json()
assert.deepEqual(rank.rows.map((r) => [r.name, r.score]), [["はなこ", 12], ["たろう", 10], ["ナナシ", 3]])
// 隠した名前は出ない
env.DB.raw.exec("UPDATE scores SET hidden = 1 WHERE name = 'はなこ'")
const rank2 = await (await handleRanking(new Request("http://x/api/regipita/ranking?shop=hima&period=all"), env, T0 + 70_000)).json()
assert.deepEqual(rank2.rows.map((r) => r.name), ["たろう", "ナナシ"])
// 翌日の「今日」は空
const rank3 = await (await handleRanking(new Request("http://x/api/regipita/ranking?shop=hima"), env, T0 + 86_400_000)).json()
assert.equal(rank3.rows.length, 0)
// 日付は日本時間で切り替わる
assert.equal(jstDay(Date.UTC(2026, 11, 17, 14, 59)), 20261217)
assert.equal(jstDay(Date.UTC(2026, 11, 17, 15, 0)), 20261218)
// 古いプレイの記録は2日で消える
await start("hima", "2.2.2.2", T0 + 3 * 86_400_000)
assert.equal(env.DB.raw.prepare("SELECT COUNT(*) n FROM runs WHERE started_at < ?").get(T0 + 86_400_000).n, 0)

console.log("ok: すべて通りました")
