"use client"

// レシートを画像で保存するボタン（2026/12/11、ユーザー指示：長押しで保存は伝わらないため、ボタンを置く）。
// 画面のレシートを modern-screenshot（MIT）で画像にする。本人の答え（休んだ曜日など）も、見たとおりに入る。
// 画像はブラウザの中で作るだけで、どこにも送らない。
// スマホでファイルを渡せるシェア画面があれば、そこから「画像を保存」を選べる。ないとき（主にPC）は、そのままダウンロードする。
import { useState } from "react"

export const RECEIPT_ID = "shindan-receipt"

// レシートのまわりに付ける余白（画面の背景と同じ色）
const PAD = 32
const BG = "#f4f5f7"

export function SaveButton({ slug }: { slug: string }) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const save = async () => {
    const node = document.getElementById(RECEIPT_ID)
    if (!node || busy) return
    setBusy(true)
    setFailed(false)
    try {
      const { domToCanvas } = await import("modern-screenshot")
      const scale = 3
      const inner = await domToCanvas(node, { scale, backgroundColor: BG })
      const canvas = document.createElement("canvas")
      canvas.width = inner.width + PAD * 2 * scale
      canvas.height = inner.height + PAD * 2 * scale
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("no canvas")
      ctx.fillStyle = BG
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(inner, PAD * scale, PAD * scale)
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"))
      if (!blob) throw new Error("no blob")
      const name = `shift-mall-shindan-${slug}.png`
      const file = new File([blob], name, { type: "image/png" })
      if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file] })
          return
        } catch (e) {
          if (e instanceof DOMException && e.name === "AbortError") return
        }
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = name
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        type="button"
        onClick={save}
        disabled={busy}
        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border-2 border-ink bg-white text-[15px] font-bold text-ink transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-flat-sm disabled:cursor-wait"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5" />
          <path d="M5 19h14" />
        </svg>
        {busy ? "画像を作っています…" : "レシートを画像で保存"}
      </button>
      <p role="status" className="text-xs">
        {failed ? "保存できませんでした。画面を撮って保存してください。" : ""}
      </p>
    </div>
  )
}
