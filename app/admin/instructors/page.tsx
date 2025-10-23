import { getUserAndClient } from "@/lib/supabase/server"
import VerifyTable from "./parts/VerifyTable"

export default async function AdminVerifyInstructorsPage() {
  const sb = createClient()
  const { data: list } = await sb
    .from("instructors")
    .select("id, user_id, verified, Pilates Level, state, equipment, bio, created_at, user:profiles!inner(first_name,last_name,email)")
    .order("created_at", { ascending: false })
    .limit(100)

  return <VerifyTable rows={(list ?? []) as any} />
}
