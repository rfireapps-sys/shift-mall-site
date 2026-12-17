import { handleStart, type Env } from "../../../lib/regipita/server"

export const onRequestPost = (ctx: { request: Request; env: Env }) =>
  handleStart(ctx.request, ctx.env, Date.now(), ctx.request.headers.get("cf-connecting-ip") ?? "unknown")
