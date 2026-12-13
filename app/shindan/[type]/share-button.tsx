"use client"

// シェアのボタン（仕様：docs/SPEC-shindan.md の 3）。
// navigator.share が使えるとき（主にスマホ）は、OSのシェア画面を開く。使えないとき（主にPC）は、X・LINE・リンクのコピーを出す。
// 渡すのはタイプのページのURLだけ。休んだ曜日などの答えは入れない。
import { useState } from "react"

export function ShareButton({ slug, person }: { slug: string; person: string }) {
  const url = `https://shift-mall.com/shindan/${slug}`
  // シェアの文（2026/12/11、ユーザーの案をもとに）。Xとスマホのシェア画面に、最初から入る。URLは文のあとに付く。
  // 「#シフトモール」は、診断をした人の投稿から名前が広まり、あとでまとめて見られるように足した（2026/12/13、ユーザー判断）
  const text = `休み方でバレる？お金の使い方診断！\n私は${person}でした！\n\nあなたはお札の誰になる？\n#シフトモール`
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const share = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        // URLは文の中に入れて、text だけで渡す。text と url を分けて渡すと、iPhone の X のアプリは URL だけを受け取り、文が消える（2026/12/11、ユーザーの実機で確認）
        await navigator.share({ text: `${text}\n${url}` })
        return
      } catch (e) {
        // 閉じただけなら何もしない。それ以外の失敗は、下の3つを出す
        if (e instanceof DOMException && e.name === "AbortError") return
      }
    }
    setOpen(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  // シェアボタンは赤にする（2026/12/11、ユーザー指示）。カーソルの反応は、診断のほかのボタンとそろえる
  const link = "flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border-2 border-ink bg-white px-3 text-sm font-bold text-ink"

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={share}
        aria-expanded={open}
        className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-red text-[17px] font-bold text-white shadow-flat transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9e0101] hover:shadow-flat-lg"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15V3M7 8l5-5 5 5" />
          <path d="M5 12v8h14v-8" />
        </svg>
        シェアする
      </button>
      {open && (
        <div className="grid grid-cols-3 gap-2">
          <a className={link} href={`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            Xに投稿
          </a>
          <a className={link} href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            LINEで送る
          </a>
          <button type="button" className={link} onClick={copy}>
            {copied ? "コピーしました" : "リンクをコピー"}
          </button>
        </div>
      )}
    </div>
  )
}
