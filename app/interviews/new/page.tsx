"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

export default function NewInterviewPage() {
  const sb = useMemo(()=>createClient(),[])
  const router = useRouter()
  const sp = useSearchParams()
  const instructorId = sp.get("instructor") || ""
  const [when, setWhen] = useState("")
  const [location, setLocation] = useState("")
  const [notes, setNotes] = useState("")
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string|null>(null)
  const [ok, setOk] = useState<string|null>(null)

  async function save() {
    setErr(null); setOk(null)
    if (!instructorId || !when) { setErr("Select date/time."); return }
    setBusy(true)
    try {
      // store as a conversation message or a simple interviews table (if you have one)
      const { error } = await sb.from("messages").insert({
        to_id: instructorId,
        body: `Interview request\nWhen: ${when}\nLocation: ${location}\nNotes: ${notes}`,
      })
      if (error) throw error
      setOk("Sent interview request via message.")
      setTimeout(()=>router.push("/messages"), 600)
    } catch (e:any) {
      setErr(e?.message ?? "Failed to send.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Schedule Interview</h1>
      <div className="space-y-4">
        <div>
          <div className="text-sm font-medium mb-1">Instructor ID</div>
          <input className="w-full border rounded px-3 py-2" value={instructorId} disabled />
        </div>
        <div>
          <div className="text-sm font-medium mb-1">Date & time</div>
          <input className="w-full border rounded px-3 py-2" type="datetime-local" value={when} onChange={e=>setWhen(e.target.value)} />
        </div>
        <div>
          <div className="text-sm font-medium mb-1">Location / Video link</div>
          <input className="w-full border rounded px-3 py-2" placeholder="Studio address or Zoom/Meet link"
                 value={location} onChange={e=>setLocation(e.target.value)} />
        </div>
        <div>
          <div className="text-sm font-medium mb-1">Notes</div>
          <textarea className="w-full border rounded px-3 py-2" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} />
        </div>

        {err && <div className="text-red-600 text-sm">{err}</div>}
        {ok && <div className="text-green-600 text-sm">{ok}</div>}

        <div className="flex gap-2">
          <button onClick={save} disabled={busy} className="bg-gray-800 text-white px-4 py-2 rounded">
            {busy ? "Sending…" : "Send invite"}
          </button>
          <Link href="/messages" className="border px-4 py-2 rounded">Cancel</Link>
        </div>
      </div>
    </div>
  )
}
