// middleware.ts
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/middleware"

export async function middleware(req: NextRequest) {
  // Create SB client bound to this request/response cycle
  const { sb, user, response } = await createClient(req)

  // Allow these paths through unconditionally
  const pathname = req.nextUrl.pathname
  const bypass = [
    "/login",
    "/register",
    "/onboarding",
    "/api",
    "/_next",
    "/favicon.ico",
    "/robots.txt",
    "/sitemap.xml",
  ]
  if (bypass.some((p) => pathname.startsWith(p))) {
    return response
  }

  // If not signed in, just continue — your page routes can render anon state
  if (!user) return response

  // Check if they already have a profile row
  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle()

  // If no profile yet, send them to onboarding (but don’t double-redirect)
  if (!profile && !pathname.startsWith("/onboarding")) {
    const url = new URL("/onboarding", req.url)
    return NextResponse.redirect(url)
  }

  // Otherwise continue with the same response (it already contains any cookie updates)
  return response
}

// Only run on app pages (skip static & assets)
export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - /_next/ (Next.js internals)
     * - /static/ (static files)
     * - /images/ (public assets)
     * - /api/ (your API routes can manage auth themselves)
     */
    "/((?!_next/|static/|images/|api/|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
}
