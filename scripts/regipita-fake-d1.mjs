// D1 の代わりに Node 内蔵の SQLite（node:sqlite）を使う、手元の確認用。
// lib/regipita/server.ts の D1Like と同じ形だけを持つ。本番では使わない。
import { DatabaseSync } from "node:sqlite"
import { readFileSync } from "node:fs"

class Stmt {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args }
  bind(...args) { return new Stmt(this.db, this.sql, args) }
  async first() { return this.db.prepare(this.sql).get(...this.args) ?? null }
  async all() { return { results: this.db.prepare(this.sql).all(...this.args) } }
  async run() { const r = this.db.prepare(this.sql).run(...this.args); return { meta: { changes: Number(r.changes) } } }
}

export function fakeD1(file = ":memory:") {
  const db = new DatabaseSync(file)
  db.exec(readFileSync(new URL("../db/regipita/0001_init.sql", import.meta.url), "utf8"))
  return { prepare: (sql) => new Stmt(db, sql), raw: db }
}
