"use client"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { createClient as createSbClient } from "@/lib/supabase/client"

export function Navbar() {
  const sb = useMemo(() => createSbClient(), [])
  const [role, setRole] = useState<"STUDIO" | "INSTRUCTOR" | null>(null)
  const [signedIn, setSignedIn] = useState(false)

  useEffect(() => {
    let on = true
    ;(async () => {
      const { data: { user } } = await sb.auth.getUser()
      setSignedIn(!!user)
      if (!user) return
      const { data: p } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle()
      if (on) setRole((p?.role as any) ?? null)
    })()
    return () => { on = false }
  }, [sb])

  const dashboardHref =
    role === "STUDIO" ? "/studio/dashboard" :
    role === "INSTRUCTOR" ? "/instructor/dashboard" :
    "/dashboard"

  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
      <div className="container mx-auto h-16 px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/icon-pilates-connect.png" alt="Pilates Connect" width={22} height={22} />
          <span className="text-xl font-semibold">Pilates Connect</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/jobs">Jobs</Link>
          <Link href="/browse-instructors">Instructors</Link>
          <Link href={signedIn ? "/messages" : "/login"}>Messages</Link>
        </nav>
        <div className="flex items-center gap-3">
          {!signedIn ? (
            <Button variant="outline" asChild><Link href="/login">Sign In</Link></Button>
          ) : (
            <Button variant="outline" asChild><Link href={dashboardHref}>Dashboard</Link></Button>
          )}
          <Button asChild className="bg-[hsl(var(--pc-ink))] hover:opacity-90">
            <Link href="/post-job">Post a Job</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
