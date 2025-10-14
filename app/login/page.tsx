// app/login/page.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

type Role = "INSTRUCTOR" | "STUDIO"

export default function LoginPage() {
  const sb = useMemo(() => createClient(), [])
  const router = useRouter()
  const q = useSearchParams()
  const [mode, setMode] = useState<"login"|"signup">(q.get("mode")==="signup" ? "signup" : "login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<Role>("INSTRUCTOR") // only shown on signup
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMode(q.get("mode")==="signup" ? "signup" : "login")
  }, [q])

  async function afterAuthRedirect() {
    // fetch profile; if none, create it
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return router.replace("/login")
    const { data: prof } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle()
    if (!prof) {
      await sb.from("profiles").upsert({ id: user.id, role })
    }
    const finalRole = prof?.role ?? role
    if (finalRole === "STUDIO") router.replace("/dashboard?type=studio")
    else router.replace("/dashboard?type=instructor")
  }

  async function onLogin(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setError(null)
    try {
      const { error } = await sb.auth.signInWithPassword({ email, password })
      if (error) throw error
      await afterAuthRedirect()
    } catch (err: any) {
      setError(err?.message ?? "Login failed")
    } finally {
      setBusy(false)
    }
  }

  async function onSignup(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setError(null)
    try {
      const { data, error } = await sb.auth.signUp({ email, password })
      if (error) throw error
      if (!data.user) throw new Error("No user returned")
      // ensure profiles row & role
      await sb.from("profiles").upsert({ id: data.user.id, role })
      await afterAuthRedirect()
    } catch (err: any) {
      setError(err?.message ?? "Signup failed")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">{mode === "login" ? "Sign in" : "Create your account"}</h1>
          <p className="text-gray-600">
            {mode === "login" ? (
              <>No account? <Link className="text-orange-600 underline" href="/login?mode=signup">Sign up</Link></>
            ) : (
              <>Already have an account? <Link className="text-orange-600 underline" href="/login">Sign in</Link></>
            )}
          </p>
        </div>

        <form onSubmit={mode === "login" ? onLogin : onSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              className="w-full border rounded-md px-3 py-2"
              type="email"
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              className="w-full border rounded-md px-3 py-2"
              type="password"
              required
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
            {mode==="signup" && (
              <p className="text-xs text-gray-500 mt-1">8+ characters recommended.</p>
            )}
          </div>

          {mode === "signup" && (
            <div>
              <label className="block text-sm font-medium mb-1">I am a…</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={()=>setRole("INSTRUCTOR")}
                  className={`px-3 py-1.5 rounded-full border text-sm ${role==="INSTRUCTOR" ? "bg-orange-100 border-orange-300 text-orange-700" : ""}`}
                >
                  Instructor
                </button>
                <button
                  type="button"
                  onClick={()=>setRole("STUDIO")}
                  className={`px-3 py-1.5 rounded-full border text-sm ${role==="STUDIO" ? "bg-orange-100 border-orange-300 text-orange-700" : ""}`}
                >
                  Studio
                </button>
              </div>
            </div>
          )}

          {error && <div className="text-sm text-red-600">{error}</div>}

          <button
            type="submit"
            disabled={busy}
            className="w-full h-11 rounded-md bg-orange-600 text-white font-medium disabled:opacity-50"
          >
            {busy ? "Please wait…" : (mode==="login" ? "Sign in" : "Create account")}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-gray-500 hover:underline text-sm">Back to Home</Link>
        </div>
      </div>
    </div>
  )
}
