import { NextRequest, NextResponse } from "next/server"
import { payouts } from "@/lib/payouts"

export async function GET(req: NextRequest) {
  const courierId = req.nextUrl.searchParams.get("courierId")
  const result = courierId ? payouts.filter((p) => p.courierId === courierId) : payouts
  return NextResponse.json(result)
}

export async function PATCH(req: NextRequest) {
  const { courierId, iban } = await req.json()
  payouts.filter((p) => p.courierId === courierId).forEach((p) => (p.iban = iban))
  return NextResponse.json({ ok: true })
}

export async function POST(req: NextRequest) {
  const { amount } = await req.json()
  return NextResponse.json({ ok: true, amount, status: "processing" })
}
