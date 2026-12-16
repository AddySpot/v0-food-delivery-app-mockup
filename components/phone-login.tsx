"use client"

import { useState } from "react"
import { Phone } from "lucide-react"

interface PhoneLoginProps {
  onLogin: (phone: string) => void
  onSkip: () => void
}

export default function PhoneLogin({ onLogin, onSkip }: PhoneLoginProps) {
  const [phone, setPhone] = useState("")
  const cleaned = phone.replace(/\s/g, "")
  const valid = /^\+?[0-9]{8,15}$/.test(cleaned)

  return (
    <div className="h-screen bg-[#121212] text-white flex flex-col justify-center px-6 gap-6">
      <div>
        <h1 className="text-3xl font-bold text-[#D6FC48]">Welcome, courier</h1>
        <p className="text-[#8B8B8B] mt-2">Sign in with your phone number to start your shift.</p>
      </div>

      <label className="flex items-center gap-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-4">
        <Phone className="text-[#8B8B8B]" size={22} />
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+49 151 2345 6789"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="bg-transparent outline-none flex-1 text-lg"
          aria-label="Phone number"
        />
      </label>

      <button
        disabled={!valid}
        onClick={() => onLogin(cleaned)}
        className="bg-[#6729AB] text-[#D6FC48] py-4 rounded-xl font-bold text-lg disabled:opacity-40"
      >
        Continue
      </button>

      <button onClick={onSkip} className="text-[#8B8B8B] text-sm underline underline-offset-4">
        Skip for now
      </button>
    </div>
  )
}
