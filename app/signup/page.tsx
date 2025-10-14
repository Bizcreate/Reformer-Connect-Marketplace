"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export default function SignupPage() {
  const sb = createClient()
  const router = useRouter()
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [busy,setBusy] = useState(false)
  const [err,setErr] = useState<string|null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(null); setBusy(true)
    const { data, error } = await sb.auth.signUp({ email, password })
    setBusy(false)
    if (error) { setErr(error.message); return }
    // create empty profile row (optional convenience)
    if (data.user) {
      await sb.from("profiles").upsert({ id: data.user.id, role: null })
    }
    router.push("/profile/edit")
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md border rounded-2xl bg-white p-8">
        <h1 className="text-3xl font-semibold mb-6">Create account</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <input className="w-full border rounded-lg px-3 py-2" type="email" placeholder="you@email.com"
            value={email} onChange={e=>setEmail(e.target.value)} required/>
          <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="Password (min 6)"
            value={password} onChange={e=>setPassword(e.target.value)} required/>
          {err && <div className="text-red-600 text-sm">{err}</div>}
          <button disabled={busy} className="w-full rounded-full bg-gray-800 text-white py-3">
            {busy ? "Creating…" : "Create account"}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 mt-4">
          Already have an account? <Link className="text-gray-900 underline" href="/login">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
