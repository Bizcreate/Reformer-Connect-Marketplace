import { cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  const cookieStore = cookies()

  return createServerClient(url, anon, {
    cookies: {
      get: (name) => cookieStore.get(name)?.value,
      set: (name, value, options) => {
        try { cookieStore.set(name, value, options as any) } catch {}
      },
      remove: (name, options) => {
        try { cookieStore.set(name, "", { ...(options as any), maxAge: 0 }) } catch {}
      },
    },
  })
}
