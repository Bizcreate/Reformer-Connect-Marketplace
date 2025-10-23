// app/instructors/parts/BrowseInstructorsClient.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Dumbbell, Search, MapPin, Filter, MessageSquare, Calendar, Eye, BadgeCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { PILATES_LEVELS, PILATES_EQUIPMENT, PilatesLevel } from "@/app/(shared)/lists/pilates";
import { isStudio } from "@/lib/auth/roles";

type Equip = (typeof PILATES_EQUIPMENT)[number];

type PublicRow = {
  id: string;
  pilates_level: PilatesLevel | null;
  equipment: Equip[] | null;
  state: string | null;
  rate_min?: number | null;
  rate_max?: number | null;
  first_name?: string | null;
  last_name?: string | null;
  bio_short?: string | null;
};

type StudioRow = PublicRow & {
  email?: string | null;       // extra fields in the studio view
  user_id?: string | null;     // if you include it in the view
};

export default function BrowseInstructorsClient({
  initialRows,
  role,
}: {
  initialRows: (PublicRow | StudioRow)[];
  role: "STUDIO" | "INSTRUCTOR" | null;
}) {
  const [q, setQ]         = useState("");
  const [loc, setLoc]     = useState("");
  const [level, setLevel] = useState<"any" | PilatesLevel>("any");
  const [equip, setEquip] = useState<"any" | Equip>("any");
  const [showFilters, setShowFilters] = useState(false);

  const rows = useMemo(() => {
    const lowerQ   = q.toLowerCase();
    const lowerLoc = loc.toLowerCase();

    return (initialRows ?? []).filter((r) => {
      const name = `${r.first_name ?? ""} ${r.last_name ?? ""}`.trim();
      const bio  = r.bio_short ?? "";
      if (q && !(name + " " + bio).toLowerCase().includes(lowerQ)) return false;
      if (loc && !(r.state ?? "").toLowerCase().includes(lowerLoc)) return false;
      if (level !== "any" && r.pilates_level !== level) return false;
      if (equip !== "any" && !((r.equipment ?? []).includes(equip))) return false;
      return true;
    });
  }, [initialRows, q, loc, level, equip]);

  const resetFilters = () => { setQ(""); setLoc(""); setLevel("any"); setEquip("any") };

  // Only studios see contact/interview buttons; others see disabled prompts.
  const studioCanContact = isStudio(role);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Keep your global Navbar; no need to duplicate local header */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Pilates Instructors</h1>
          <p className="text-gray-600">Filter by level, equipment, and location. Message candidates or schedule an interview.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <aside className="lg:w-80">
            <Card className="sticky top-24">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Filters</CardTitle>
                  <Button
                    variant="ghost" size="sm"
                    onClick={() => setShowFilters(s => !s)}
                    className="lg:hidden"
                    aria-expanded={showFilters}
                    aria-controls="filters-content"
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent id="filters-content" className={`space-y-5 ${showFilters ? "block" : "hidden lg:block"}`}>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input placeholder="Search by name, bio…" className="pl-10" value={q} onChange={e=>setQ(e.target.value)} />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input placeholder="State / Region" className="pl-10" value={loc} onChange={e=>setLoc(e.target.value)} />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">Pilates Level</Label>
                  <Select value={level} onValueChange={(v:any)=>setLevel(v)}>
                    <SelectTrigger><SelectValue placeholder="Any level" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      {PILATES_LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">Equipment</Label>
                  <Select value={equip} onValueChange={(v:any)=>setEquip(v)}>
                    <SelectTrigger><SelectValue placeholder="Any equipment" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      {PILATES_EQUIPMENT.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                {(q || loc || level !== "any" || equip !== "any") && (
                  <Button variant="ghost" size="sm" className="bg-transparent" onClick={resetFilters}>
                    Clear all
                  </Button>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Results */}
          <section className="flex-1">
            {rows.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="p-8 text-center">
                  <h3 className="text-lg font-semibold mb-2">No instructors match your filters</h3>
                  <p className="text-gray-600 mb-4">Try clearing filters or widening your location.</p>
                  <Button variant="outline" onClick={resetFilters}>Reset filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {rows.map((i) => {
                  const name = `${i.first_name ?? ""} ${i.last_name ?? ""}`.trim() || "Pilates Instructor";
                  const level = i.pilates_level ?? "—";
                  const eq    = (i.equipment ?? []) as Equip[];
                  const location = i.state ?? "—";
                  const rateText = i.rate_min ? `$${i.rate_min}${i.rate_max ? `–${i.rate_max}`:""}/class` : "";

                  return (
                    <Card key={i.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src="/placeholder.svg?height=48&width=48" />
                              <AvatarFallback>{name.slice(0,2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <div className="text-lg font-semibold">{name}</div>
                                {/* You can show verified badge based on another flag in your view */}
                                {/* <Badge className="bg-green-100 text-green-700"><BadgeCheck className="h-4 w-4 mr-1" /> Verified</Badge> */}
                              </div>
                              <div className="flex flex-wrap items-center gap-3 text-gray-600 mt-1">
                                <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1" /> {location}</span>
                                <Badge variant="secondary">Level {level}</Badge>
                                <div className="flex flex-wrap gap-2">
                                  {eq.map((e) => <Badge key={`${i.id}-${e}`} variant="outline">{e}</Badge>)}
                                </div>
                                {rateText ? <span className="text-sm">{rateText}</span> : null}
                              </div>
                              {i.bio_short ? <p className="text-gray-700 mt-3">{i.bio_short}</p> : null}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            {studioCanContact ? (
                              <>
                                <Button asChild variant="outline">
                                  <Link href={`/messages/new?to=${i.id}`}>
                                    <MessageSquare className="h-4 w-4 mr-2" /> Contact
                                  </Link>
                                </Button>
                                <Button asChild variant="outline">
                                  <Link href={`/messages/new?to=${i.id}&prefill=${encodeURIComponent(`Hi ${name}! Could we schedule a quick intro this week?`)}`}>
                                    <Calendar className="h-4 w-4 mr-2" /> Schedule Interview
                                  </Link>
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button variant="outline" asChild>
                                  <Link href="/login"><MessageSquare className="h-4 w-4 mr-2" /> Sign in to contact</Link>
                                </Button>
                                <Button variant="outline" asChild>
                                  <Link href="/login"><Calendar className="h-4 w-4 mr-2" /> Sign in to schedule</Link>
                                </Button>
                              </>
                            )}

                            <Button asChild className="bg-orange-500 hover:bg-orange-600">
                              <Link href={`/instructors/${i.id}`}>
                                <Eye className="h-4 w-4 mr-2" /> View Profile
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
