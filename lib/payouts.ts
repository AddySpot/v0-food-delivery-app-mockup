export interface Payout {
  id: string
  courierId: string
  amount: number
  status: "pending" | "paid"
  iban: string
  note: string
  createdAt: string
}

export const payouts: Payout[] = [
  { id: "po_1001", courierId: "c_42", amount: 542, status: "paid", iban: "DE89370400440532013000", note: "Weekly payout", createdAt: "2026-12-07" },
  { id: "po_1002", courierId: "c_42", amount: 488, status: "pending", iban: "DE89370400440532013000", note: "Weekly payout", createdAt: "2026-12-14" },
  { id: "po_1003", courierId: "c_77", amount: 615, status: "paid", iban: "DE02120300000000202051", note: "Weekly payout + bonus", createdAt: "2026-12-14" },
]
