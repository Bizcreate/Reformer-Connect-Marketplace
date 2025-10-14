import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export default async function DashboardEntry({ searchParams }: { searchParams: { type?: string } }) {
  const sb = createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  // explicit ?type= takes priority
  if (searchParams?.type === "studio") redirect("/studio/dashboard")
  if (searchParams?.type === "instructor") redirect("/instructor/dashboard")

  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle()
  if (profile?.role === "STUDIO") redirect("/studio/dashboard")
  if (profile?.role === "INSTRUCTOR") redirect("/instructor/dashboard")

  redirect("/register") // fallback if no role yet
}
