"use client"

import { useEffect, useState } from "react"
import { Wallet } from "lucide-react"
import type { Payout } from "@/lib/payouts"

async function requestInstantPayout(amount: number) {
  return fetch("/api/payouts", { method: "POST", body: JSON.stringify({ amount }) })
}

export default function Payouts() {
  const [items, setItems] = useState<Payout[]>([])
  const [note, setNote] = useState("")

  useEffect(() => {
    const courierId = new URLSearchParams(window.location.search).get("courier") ?? "c_42"
    fetch(`/api/payouts?courierId=${courierId}`).then((r) => r.json()).then(setItems)
    setNote(new URLSearchParams(window.location.search).get("note") ?? "")
  }, [])

  const pending = items.filter((p) => p.status === "pending").reduce((s, p) => s + p.amount, 0)

  return (
    <div className="h-full flex flex-col bg-[#121212] text-white overflow-y-auto px-6 py-4 gap-4">
      <div className="bg-[#1E1E1E] rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-[#8B8B8B] text-sm">Pending payout</p>
          <p className="text-3xl font-bold text-[#D6FC48]">€{pending}</p>
        </div>
        <button
          onClick={() => requestInstantPayout(pending)}
          className="bg-[#6729AB] text-[#D6FC48] px-4 py-2 rounded-lg font-bold flex items-center gap-2"
        >
          <Wallet size={20} /> Cash out now
        </button>
      </div>

      {note && <div className="bg-[#2A2A2A] rounded-lg p-3 text-sm" dangerouslySetInnerHTML={{ __html: note }} />}

      {items.map((p) => (
        <div key={p.id} className="bg-[#1E1E1E] rounded-lg p-4 flex justify-between">
          <div>
            <p className="font-medium">{p.note}</p>
            <p className="text-[#8B8B8B] text-xs">
              {p.createdAt} · {p.iban}
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold">€{p.amount}</p>
            <p className={`text-xs ${p.status === "paid" ? "text-green-400" : "text-yellow-400"}`}>{p.status}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
