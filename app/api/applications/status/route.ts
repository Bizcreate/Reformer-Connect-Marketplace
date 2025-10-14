import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function PATCH(req: Request) {
  const sb = createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id, status } = await req.json() as { id: number; status: string }
  const allowed = ["NEW","SHORTLIST","INTERVIEW","OFFER","HIRED","REJECTED"]
  if (!allowed.includes(status)) {
    return NextResponse.json({ error: "Bad status" }, { status: 400 })
  }

  // RLS tip: ensure applications table links to a job owned by this studio (or the applicant themself)
  const { error } = await sb.from("applications").update({ status }).eq("id", id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  return NextResponse.json({ ok: true })
}
