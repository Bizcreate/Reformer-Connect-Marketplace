import { notFound } from "next/navigation"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, BadgeCheck, FileText } from "lucide-react"
import { getUserAndClient } from "@/lib/supabase/server"

export default async function InstructorPublicPage({ params }: { params: { id: string } }) {
  const { sb, user } = await getUserAndClient()

  let role: "INSTRUCTOR" | "STUDIO" | null = null
  if (user) {
    const { data: prof } = await sb.from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle()
    role = (prof?.role as any) ?? null
  }

  const { data: instructor, error } = await sb
    .from("instructors")
    .select(`
      id, user_id, bio, experience_years, skills, equipment, pilates_level, state, is_active, cv_url, created_at,
      profiles!instructors_user_id_fkey ( id, first_name, last_name )
    `)
    .eq("id", params.id)
    .maybeSingle()

  if (error || !instructor) return notFound()

  const prof = (instructor as any).profiles
  const fullName = `${prof?.first_name ?? ""} ${prof?.last_name ?? ""}`.trim() || "Pilates Instructor"
  const canContact = role === "STUDIO"

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{fullName}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-gray-600">
            <span className="inline-flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {instructor.state ?? "Australia"}
            </span>
            {instructor.pilates_level && (
              <Badge variant="secondary">Level {instructor.pilates_level}</Badge>
            )}
            <div className="flex flex-wrap gap-2">
              {(instructor.equipment ?? []).map((e: string) => (
                <Badge key={e} variant="outline">{e}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {canContact ? (
            <>
              <Link
                href={`/messages/new?to=${instructor.user_id}`}
                className="btn bg-[hsl(var(--pc-ink))] text-white px-4 py-2 rounded-md"
              >
                Message
              </Link>
              <Link
                href={`/messages/new?to=${instructor.user_id}&prefill=${encodeURIComponent("Hi! Can we schedule a quick interview?")}`}
                className="btn border px-4 py-2 rounded-md"
              >
                Schedule Interview
              </Link>
            </>
          ) : (
            <Link href="/login" className="btn border px-4 py-2 rounded-md">
              Sign in as Studio to contact
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>About</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-800 whitespace-pre-wrap">
              {instructor.bio || "No bio yet."}
            </p>

            {/* Public-safe details */}
            <div>
              <div className="text-sm font-semibold mb-1">Experience</div>
              <div className="text-gray-700">{instructor.experience_years ?? "–"}</div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-1">Skills</div>
              <div className="flex flex-wrap gap-2">
                {(instructor.skills ?? []).length
                  ? (instructor.skills as string[]).map((s) => (
                      <Badge key={s} variant="outline">{s}</Badge>
                    ))
                  : <span className="text-gray-500">No skills listed</span>}
              </div>
            </div>

            {/* Only studios can see / click CV */}
            {canContact && instructor.cv_url && (
              <a
                href={instructor.cv_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[hsl(var(--pc-ink))] underline"
              >
                <FileText className="h-4 w-4" /> View CV (PDF)
              </a>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-green-600" />
              Verified Pilates Instructor
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>• Certifications checked by studio or admin</div>
            <div>• Equipment: {(instructor.equipment ?? []).join(", ") || "—"}</div>
            <div>• Level: {instructor.pilates_level ?? "—"}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
