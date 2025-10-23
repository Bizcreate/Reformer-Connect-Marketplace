import { NextResponse } from "next/server"
import { getUserAndClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const sb = createClient()
  const { sb, user } = await getUserAndClient()
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 })

  const { bio, pilates_level, equipment } = await req.json()

  // Upsert instructor row (user_id must match auth.uid())
  const { error } = await sb.from("instructors").upsert({
    user_id: user.id,
    bio: bio ?? null,
    pilates_level: pilates_level ?? "L1",
    equipment: equipment ?? ["M3K"]
  }, { onConflict: "user_id" })

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ ok: true })
}
