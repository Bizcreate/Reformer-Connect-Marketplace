// app/instructor/dashboard/page.tsx
import { redirect } from "next/navigation"
import { getUserAndClient } from "@/lib/supabase/server"
import InstructorDashboard from "./parts/InstructorDashboard"

export default async function InstructorDashboardPage() {
  const { sb, user } = await getUserAndClient()
  if (!user) redirect("/login")

  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle()

  // If not instructor, go back to the central router to decide properly
  if (!profile) redirect("/onboarding")
  if (profile.role !== "INSTRUCTOR") redirect("/dashboard")

  return <InstructorDashboard />
}
