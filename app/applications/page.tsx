"use client"

import { useEffect, useMemo, useState } from "react"
import { createClient } from "@/lib/supabase/client"

type AppRow = {
  id: number
  candidate_name: string | null
  job_title: string | null
  status: "NEW"|"SHORTLIST"|"INTERVIEW"|"OFFER"|"HIRED"|"REJECTED"
  created_at: string
}

const COLUMNS = [
  { key: "NEW", label: "New" },
  { key: "SHORTLIST", label: "Shortlist" },
  { key: "INTERVIEW", label: "Interview" },
  { key: "OFFER", label: "Offer" },
  { key: "HIRED", label: "Hired" },
  { key: "REJECTED", label: "Rejected" },
] as const

export default function ApplicationsKanbanPage() {
  const sb = useMemo(() => createClient(), [])
  const [rows, setRows] = useState<AppRow[]>([])
  const [dragging, setDragging] = useState<AppRow | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      // You likely want to filter by studio-owned jobs (join on jobs.studio_id)
      const { data, error } = await sb
        .from("applications_view") // if you have a view; otherwise select from applications with subselects
        .select("id,candidate_name,job_title,status,created_at")
        .order("created_at", { ascending: false })
      if (!error) setRows((data as any) ?? [])
      setLoading(false)
    })()
  }, [sb])

  const cols = useMemo(() => {
    const map: Record<string, AppRow[]> = {}
    for (const c of COLUMNS) map[c.key] = []
    for (const r of rows) map[r.status].push(r)
    return map
  }, [rows])

  const moveTo = async (r: AppRow, status: AppRow["status"]) => {
    if (r.status === status) return
    setRows(prev => prev.map(x => x.id === r.id ? { ...x, status } : x))
    await fetch("/api/applications/status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: r.id, status }),
    })
  }

  if (loading) return <div className="p-6">Loading…</div>

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Applications</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {COLUMNS.map(col => (
          <div
            key={col.key}
            className="bg-white border rounded-lg min-h-[300px] flex flex-col"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { if (dragging) moveTo(dragging, col.key) }}
          >
            <div className="p-3 border-b font-medium">{col.label}</div>
            <div className="p-3 space-y-3">
              {cols[col.key].map(card => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDragging(card)}
                  className="rounded-md border p-3 bg-white hover:bg-gray-50 cursor-move"
                >
                  <div className="text-sm font-medium">{card.candidate_name ?? "Candidate"}</div>
                  <div className="text-xs text-gray-500">{card.job_title ?? "Job"}</div>
                  <div className="text-[11px] text-gray-400 mt-1">
                    {new Date(card.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
              {cols[col.key].length === 0 && (
                <div className="text-xs text-gray-400">No items</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
