"use client"

import { useEffect, useMemo, useState } from "react"
import { createClient } from "@/lib/supabase/client"

type Flags = {
  loading: boolean
  hasInstructor: boolean
  hasStudio: boolean
  canSwitch: boolean
}

export function useRoleFlags(): Flags {
  const sb = useMemo(() => createClient(), [])
  const [flags, setFlags] = useState<Flags>({
    loading: true,
    hasInstructor: false,
    hasStudio: false,
    canSwitch: false,
  })

  useEffect(() => {
    let alive = true
    ;(async () => {
      const { data: { user } } = await sb.auth.getUser()
      if (!user) {
        if (alive) setFlags({ loading: false, hasInstructor: false, hasStudio: false, canSwitch: false })
        return
      }

      const [{ data: inst, error: e1 }, { data: studs, error: e2 }] = await Promise.all([
        sb.from("instructors").select("id").eq("user_id", user.id).limit(1),
        sb.from("studios").select("id").eq("owner_id", user.id).limit(1),
      ])

      if (alive) {
        const hasInstructor = !!inst?.length
        const hasStudio = !!studs?.length
        setFlags({
          loading: false,
          hasInstructor,
          hasStudio,
          canSwitch: hasInstructor && hasStudio,
        })
      }
    })()
    return () => { alive = false }
  }, [sb])

  return flags
}
