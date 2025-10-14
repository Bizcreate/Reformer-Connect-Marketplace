"use client"

import { useEffect, useMemo, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function RoleSwitcherPage() {
  const sb = useMemo(() => createClient(), [])
  const router = useRouter()
  const [role, setRole] = useState<"INSTRUCTOR"|"STUDIO"|"">("")
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { router.push("/login"); return }
      const { data: p } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle()
      setRole((p?.role as any) ?? "")
      setLoading(false)
    })()
  }, [sb, router])

  async function save() {
    setMsg(null); setErr(null)
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return
    const { error } = await sb.from("profiles").upsert({ id: user.id, role })
    if (error) setErr(error.message)
    else {
      setMsg("Role updated.")
      router.replace(`/dashboard?type=${role === "STUDIO" ? "studio" : "instructor"}`)
    }
  }

  if (loading) return <div className="p-6">Loading…</div>

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Switch active role</h1>
      <p className="text-gray-600 mb-6">Use a single account and switch between acting as a Studio or Instructor.</p>

      <div className="flex gap-3">
        {(["INSTRUCTOR","STUDIO"] as const).map(r => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`px-4 py-2 rounded-full border ${role===r ? "bg-orange-100 border-orange-300 text-orange-700" : "bg-white border-gray-200"}`}
          >
            {r === "INSTRUCTOR" ? "Instructor" : "Studio"}
          </button>
        ))}
      </div>

      <button onClick={save} className="mt-6 rounded-full bg-[#3E433C] text-white px-5 py-2">Save</button>

      {msg && <div className="text-green-600 text-sm mt-3">{msg}</div>}
      {err && <div className="text-red-600 text-sm mt-3">{err}</div>}
    </div>
  )
}
