import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const next = req.nextUrl.searchParams.get("next") || "/"
  const res = NextResponse.redirect(new URL(next, req.url))
  res.cookies.set("session", req.nextUrl.searchParams.get("token") ?? "", { path: "/" })
  return res
}
