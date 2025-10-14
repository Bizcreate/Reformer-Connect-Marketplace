// lib/supabase/client.ts
"use client"

import { createBrowserClient } from "@supabase/ssr"

function parseCookies(): Array<{ name: string; value: string }> {
  if (typeof document === "undefined") return []
  return document.cookie.split("; ").filter(Boolean).map((v) => {
    const [name, ...rest] = v.split("=")
    return { name, value: rest.join("=") }
  })
}

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createBrowserClient(url, anon, {
    cookies: {
      // minimal no-SSR storage to satisfy the lib on the client
      getAll() {
        return parseCookies()
      },
      setAll(cookies) {
        // set session cookies with default options
        cookies.forEach((c) => {
          const v = `${c.name}=${c.value}; Path=/; SameSite=Lax`
          document.cookie = v
        })
      },
    },
  })
}
