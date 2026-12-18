/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的サイトとして書き出す（out/）。Cloudflare Pagesにそのまま載せる。
  output: "export",
  images: {
    unoptimized: true,
  },
  // next dev が AGENTS.md を自動で作る機能と、更新を促す案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
