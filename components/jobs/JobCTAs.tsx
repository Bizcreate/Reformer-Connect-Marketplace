// ================================
// File: components/jobs/JobCTAs.tsx  (new)
// ================================
"use client"

import { useRouter } from "next/navigation"

export function JobCTAs({ jobId }: { jobId: string }) {
  const router = useRouter()
  async function post(path: string) {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId }),
    })
    if (res.ok) router.push("/messages")
  }
  return (
    <div className="flex flex-wrap gap-2">
      <button className="px-4 py-2 rounded-2xl border" onClick={() => post("/api/messages/contact")}>
        Contact
      </button>
      <button className="px-4 py-2 rounded-2xl border" onClick={() => post("/api/messages/interview")}>
        Schedule Interview
      </button>
      <button className="px-4 py-2 rounded-2xl bg-primary text-primary-foreground" onClick={() => post("/api/messages/book")}>
        Book Class
      </button>
    </div>
  )
}
