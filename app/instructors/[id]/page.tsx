// app/instructors/[id]/page.tsx
import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, BadgeCheck, FileText, MessageSquare, Calendar } from "lucide-react"

export default async function InstructorPublicPage({
  params,
}: { params: { id: string } }) {
  const sb = createClient()

  const { data: instructor, error } = await sb
    .from("instructors")
    .select(`
      id, user_id, bio, experience_years, skills, equipment,
      pilates_level, state, is_active, cv_url, created_at,
      certifications, media_urls,
      user:profiles!inner(id, first_name, last_name)
    `)
    .eq("id", params.id)
    .maybeSingle()

  if (error || !instructor) return notFound()

  const fullName =
    `${instructor.user?.first_name ?? ""} ${instructor.user?.last_name ?? ""}`.trim() ||
    "Pilates Instructor"

  const media: string[] = (instructor.media_urls ?? []) as string[]
  const isVideo = (u: string) =>
    /youtube\.com|youtu\.be|vimeo\.com|\.mp4$|\.webm$/i.test(u)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header row */}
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
                <Badge key={e} variant="outline">
                  {e}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/messages/new?to=${instructor.user_id}`}
            className="inline-flex items-center gap-2 bg-[hsl(var(--pc-ink))] text-white px-4 py-2 rounded-md"
          >
            <MessageSquare className="h-4 w-4" />
            Message
          </Link>
          <Link
            href={`/interviews/new?instructor=${instructor.id}`}
            className="inline-flex items-center gap-2 border px-4 py-2 rounded-md"
          >
            <Calendar className="h-4 w-4" />
            Schedule Interview
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* About */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <p className="text-gray-800 whitespace-pre-wrap">
              {instructor.bio || "No bio yet."}
            </p>

            <div>
              <div className="text-sm font-semibold mb-1">Experience</div>
              <div className="text-gray-700">
                {instructor.experience_years ?? "–"}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-1">Skills</div>
              <div className="flex flex-wrap gap-2">
                {(instructor.skills ?? []).length ? (
                  (instructor.skills as string[]).map((s) => (
                    <Badge key={s} variant="outline">
                      {s}
                    </Badge>
                  ))
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-1">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {(instructor.certifications ?? []).length ? (
                  (instructor.certifications as string[]).map((c) => (
                    <Badge key={c} variant="outline">
                      {c}
                    </Badge>
                  ))
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </div>
            </div>

            {instructor.cv_url && (
              <a
                href={instructor.cv_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[hsl(var(--pc-ink))] underline"
              >
                <FileText className="h-4 w-4" /> View CV (PDF)
              </a>
            )}

            {media.length > 0 && (
              <div>
                <div className="text-sm font-semibold mb-2">Portfolio</div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {media.map((u) =>
                    isVideo(u) ? (
                      <div key={u} className="aspect-video">
                        <iframe className="w-full h-full" src={u} allowFullScreen />
                      </div>
                    ) : (
                      <img
                        key={u}
                        src={u}
                        alt=""
                        className="w-full h-36 object-cover rounded"
                      />
                    )
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verify card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-green-600" />
              Verified Pilates Instructor
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>• Certifications checked by studio or admin</div>
            <div>
              • Equipment experience:{" "}
              {(instructor.equipment ?? []).join(", ") || "—"}
            </div>
            <div>• Level: {instructor.pilates_level ?? "—"}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
