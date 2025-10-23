// lib/supabase/middleware.ts
import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

type CreateClientResult = {
  sb: ReturnType<typeof createServerClient>
  user: { id: string } | null
  response: NextResponse
}

/**
 * Edge-safe Supabase server client for Middleware.
 * It mirrors Supabase’s cookie changes back onto the response.
 */
export async function createClient(req: NextRequest): Promise<CreateClientResult> {
  const res = NextResponse.next()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Read cookies from the incoming request
        getAll() {
          return req.cookies.getAll()
        },
        // Write any cookie updates from Supabase back to the response
        setAll(cookies) {
          cookies.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const { data, error } = await supabase.auth.getUser()
  // If there’s no session or an auth error, user will be null (that’s fine)
  const user = error ? null : data.user

  return { sb: supabase, user, response: res }
}
