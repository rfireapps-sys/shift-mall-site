import { handleRanking, type Env } from "../../../lib/regipita/server"

export const onRequestGet = (ctx: { request: Request; env: Env }) => handleRanking(ctx.request, ctx.env, Date.now())
