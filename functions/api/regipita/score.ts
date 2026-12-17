import { handleScore, type Env } from "../../../lib/regipita/server"

export const onRequestPost = (ctx: { request: Request; env: Env }) => handleScore(ctx.request, ctx.env, Date.now())
