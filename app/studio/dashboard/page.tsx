// app/studio/dashboard/page.tsx
import { redirect } from "next/navigation"
import { getUserAndClient } from "@/lib/supabase/server"
import StudioDashboard from "./parts/StudioDashboard"

export default async function StudioDashboardPage() {
  const { sb, user } = await getUserAndClient()
  if (!user) redirect("/login")

  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle()

  // If not studio, go back to the central router to decide properly
  if (!profile) redirect("/onboarding")
  if (profile.role !== "STUDIO") redirect("/dashboard")

  return <StudioDashboard />
}
