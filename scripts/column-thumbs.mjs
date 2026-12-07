// コラムのサムネの軽い版（JPEG）を、書き出しの後に作る。npm の postbuild から呼ばれる。
// 各記事の opengraph-image は PNG で書き出され、写真の型だと約1MBある。記事の頭と一覧はこの JPEG を読み、
// 読み込みを軽くするため。X などのカード（OGP）は PNG のまま使う。
// 使い方は sharp の公式の例（sharp(入力).jpeg({ quality }).toFile(出力)）の考え方による。
import { readdir, stat } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"

const columnDir = join(process.cwd(), "out", "column")
const QUALITY = 80 // 1本目で約190KB（PNGは約1MB）。70だと約160KBだが、帯の文字の縁が荒れやすいので80にした

const entries = await readdir(columnDir, { withFileTypes: true }).catch(() => [])
let made = 0
for (const e of entries) {
  if (!e.isDirectory()) continue
  const png = join(columnDir, e.name, "opengraph-image")
  const exists = await stat(png).then((s) => s.isFile()).catch(() => false)
  if (!exists) continue
  const jpg = join(columnDir, e.name, "thumb.jpg")
  await sharp(png).flatten({ background: "#ffffff" }).jpeg({ quality: QUALITY, mozjpeg: true }).toFile(jpg)
  const { size } = await stat(jpg)
  console.log(`column-thumbs: ${e.name}/thumb.jpg ${Math.round(size / 1024)}KB`)
  made++
}
console.log(`column-thumbs: ${made} 件`)
