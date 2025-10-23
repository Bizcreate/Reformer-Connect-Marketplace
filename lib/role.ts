// lib/role.ts
import { getUserAndClient } from "@/lib/supabase/server"

export type AppRole = "STUDIO" | "INSTRUCTOR" | null

export async function getCurrentRole(): Promise<AppRole> {
  const sb = createClient()
  const { sb, user } = await getUserAndClient()
  if (!user) return null

  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle()

  return (profile?.role as AppRole) ?? null
}
