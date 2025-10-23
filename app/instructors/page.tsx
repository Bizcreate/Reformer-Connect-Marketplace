// app/instructors/page.tsx
import Link from "next/link";
import { getUserAndClient, getViewerRole } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, BadgeCheck, Eye, MessageSquare, Calendar } from "lucide-react";

export default async function InstructorsIndex() {
  const { sb, user } = await getUserAndClient();
  const role = await getViewerRole(sb, user?.id);
  const isStudio = role === "STUDIO";
  const canSeeFull = isStudio;

  const { data: list = [] } = await sb
    .from("instructors")
    .select("id,user_id,pilates_level,state,equipment,is_active");

  const userIds = Array.from(new Set(list.map(i => i.user_id).filter(Boolean))) as string[];
  let names = new Map<string, { first_name: string | null; last_name: string | null }>();
  if (userIds.length) {
    const { data: profs } = await sb
      .from("profiles")
      .select("id,first_name,last_name")
      .in("id", userIds);
    for (const p of profs ?? []) {
      names.set(p.id, { first_name: p.first_name, last_name: p.last_name });
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Find Pilates Instructors</h1>
        <p className="text-gray-600">
          {canSeeFull
            ? "Browse verified instructors. Message and schedule interviews."
            : "Limited preview. Sign in as a Studio to view full profiles and contact instructors."}
        </p>
      </div>

      <div className="space-y-4">
        {list.map((i) => {
          const name = names.get(i.user_id ?? "");
          const fullName = `${name?.first_name ?? ""} ${name?.last_name ?? ""}`.trim() || "Pilates Instructor";
          const teaserName = `${fullName.slice(0, 1)} • Instructor`;
          const equip = (i.equipment ?? []) as string[];

          return (
            <Card key={i.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="text-lg font-semibold">{canSeeFull ? fullName : teaserName}</div>
                      <Badge className="bg-green-100 text-green-700">
                        <BadgeCheck className="h-4 w-4 mr-1" /> Verified
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-gray-600 mt-1">
                      <span className="inline-flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {i.state ?? "Australia"}
                      </span>
                      {i.pilates_level && <Badge variant="secondary">Level {i.pilates_level}</Badge>}
                      <div className="flex flex-wrap gap-2">
                        {(canSeeFull ? equip : equip.slice(0, 2)).map((e) => (
                          <Badge key={`${i.id}-${e}`} variant="outline">{e}</Badge>
                        ))}
                        {!canSeeFull && equip.length > 2 && <Badge variant="outline">+ more</Badge>}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {canSeeFull ? (
                      <>
                        <Link href={`/messages/new?to=${i.user_id}`} className="btn border px-4 py-2 rounded-md">
                          <MessageSquare className="h-4 w-4 mr-2" /> Contact
                        </Link>
                        <Link
                          href={`/messages/new?to=${i.user_id}&prefill=${encodeURIComponent("Hi! Could we schedule a quick intro this week?")}`}
                          className="btn border px-4 py-2 rounded-md"
                        >
                          <Calendar className="h-4 w-4 mr-2" /> Schedule Interview
                        </Link>
                      </>
                    ) : (
                      <Link href="/login?as=studio" className="btn border px-4 py-2 rounded-md">
                        <Eye className="h-4 w-4 mr-2" /> Sign in as Studio
                      </Link>
                    )}

                    <Link
                      href={`/instructors/${i.id}`}
                      className="btn bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-center"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {list.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="p-8 text-center text-gray-600">
              No instructors yet.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
