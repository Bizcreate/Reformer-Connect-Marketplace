// components/site/Navbar.tsx
import Link from "next/link"
import { getUserAndClient } from "@/lib/supabase/server"

export default async function Navbar() {
  const { sb, user } = await getUserAndClient()

  // default role is public
  let role: "INSTRUCTOR" | "STUDIO" | null = null
  if (user) {
    const { data: prof } = await sb.from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle()
    role = (prof?.role as any) ?? null
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="container mx-auto h-14 flex items-center justify-between px-4">
        <Link href="/" className="font-semibold">Pilates Connect</Link>

        {/* Nav (no "Switch role") */}
        <nav className="flex items-center gap-6">
          {!user && (
            <>
              <Link href="/jobs">Browse Jobs</Link>
              <Link href="/instructors">Instructors</Link>
            </>
          )}

          {role === "INSTRUCTOR" && (
            <>
              <Link href="/jobs">Browse Jobs</Link>
              <Link href="/availability/new">Post Availability</Link>
              <Link href="/dashboard">Dashboard</Link>
            </>
          )}

          {role === "STUDIO" && (
            <>
              <Link href="/instructors">Find Instructors</Link>
              <Link href="/post-job">Post Job</Link>
              <Link href="/dashboard">Dashboard</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <Link
              href="/login"
              className="rounded-full border px-4 py-1.5 hover:bg-gray-50"
            >
              Sign In
            </Link>
          ) : (
            <Link
              href="/auth/signout"
              className="rounded-full bg-neutral-900 text-white px-4 py-1.5 hover:opacity-90"
            >
              Sign out
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
