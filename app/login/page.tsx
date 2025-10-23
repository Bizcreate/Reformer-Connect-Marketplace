// app/login/page.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

export default function LoginPage() {
  const router = useRouter()
  const sb = createClient()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [err, setErr] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    setLoading(true)
    try {
      const { error } = await sb.auth.signInWithPassword({ email, password })
      if (error) throw error
      router.replace("/onboarding") // Navbar will redirect appropriately once user exists
    } catch (e: any) {
      setErr(e?.message ?? "Failed to sign in.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-lg bg-white border rounded-2xl p-6 space-y-5">
        <h1 className="text-3xl font-bold">Sign in</h1>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded-md px-3 py-2" required />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border rounded-md px-3 py-2" required />
        </div>

        {err && <div className="text-red-600 text-sm">{err}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md px-4 py-2 font-medium text-white disabled:opacity-60"
          style={{ backgroundColor: "#343a36" }}
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <div className="text-sm text-gray-600">
          No account? <Link href="/register" className="underline">Create one</Link>
        </div>
      </form>
    </div>
  )
}
