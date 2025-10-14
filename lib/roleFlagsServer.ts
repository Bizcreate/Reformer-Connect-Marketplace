import { createClient } from "@/lib/supabase/server"

export async function getRoleFlagsServer() {
  const sb = createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { hasInstructor: false, hasStudio: false, canSwitch: false }

  const [{ data: inst }, { data: studs }] = await Promise.all([
    sb.from("instructors").select("id").eq("user_id", user.id).limit(1),
    sb.from("studios").select("id").eq("owner_id", user.id).limit(1),
  ])

  const hasInstructor = !!inst?.length
  const hasStudio = !!studs?.length
  return { hasInstructor, hasStudio, canSwitch: hasInstructor && hasStudio }
}
