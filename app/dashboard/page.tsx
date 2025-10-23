// app/dashboard/page.tsx
import { redirect } from "next/navigation"
import { getUserAndClient } from "@/lib/supabase/server"

export default async function DashboardEntry({
  searchParams,
}: {
  searchParams?: { type?: "instructor" | "studio" }
}) {
  const { sb, user } = await getUserAndClient()
  if (!user) redirect("/login")

  // get profile role
  const { data: profile } = await sb
    .from("profiles")
    .select("id, role")
    .eq("id", user.id)
    .maybeSingle()

  // If no profile row or role -> onboarding
  if (!profile?.role) redirect("/onboarding")

  // If role is instructor, make sure an instructors row exists
  if (profile.role === "INSTRUCTOR") {
    const { data: inst } = await sb
      .from("instructors")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle()

    if (!inst) redirect("/onboarding?type=instructor")
    redirect("/instructor/dashboard")
  }

  // If role is studio, make sure a studios row exists
  if (profile.role === "STUDIO") {
    const { data: studio } = await sb
      .from("studios")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle()

    if (!studio) redirect("/onboarding?type=studio")
    redirect("/studio/dashboard")
  }

  // Fallback: onboarding
  redirect("/onboarding")
}
