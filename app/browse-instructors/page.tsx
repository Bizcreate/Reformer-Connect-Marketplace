"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Dumbbell, Search, MapPin, Filter, MessageSquare, Calendar, Eye, BadgeCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { PILATES_LEVELS, PILATES_EQUIPMENT, PilatesLevel } from "@/app/(shared)/lists/pilates"

type Equip = typeof PILATES_EQUIPMENT[number]

type Instructor = {
  id: string
  userId?: string
  name: string
  location: string
  level: PilatesLevel
  equipment: Equip[]
  rate: string
  bio: string
  verified?: boolean
}

const INSTRUCTORS: Instructor[] = [
  {
    id: "i1",
    userId: "demo-user-1",
    name: "Jessica D.",
    location: "Melbourne CBD, VIC",
    level: "COMPREHENSIVE",
    equipment: ["REFORMER", "CADILLAC", "CHAIR"],
    rate: "$95–120/class",
    bio: "Senior Pilates instructor; advanced programming, AM covers + Sundays.",
    verified: true,
  },
  {
    id: "i2",
    userId: "demo-user-2",
    name: "Kai P.",
    location: "Bondi, NSW",
    level: "MAT",
    equipment: ["REFORMER", "MAT"],
    rate: "$80–100/class",
    bio: "Mat & Reformer. Evenings / weekends.",
  },
  {
    id: "i3",
    name: "Sienna R.",
    location: "South Yarra, VIC",
    level: "ADVANCED",
    equipment: ["REFORMER", "TOWER"],
    rate: "$110–140/class",
    bio: "Comprehensive certification, mentoring experience, rapid cover response.",
    verified: true,
  },
]

export default function BrowseInstructorsPage() {
  const [q, setQ] = useState("")
  const [loc, setLoc] = useState("")
  const [level, setLevel] = useState<"any" | PilatesLevel>("any")
  const [equip, setEquip] = useState<"any" | Equip>("any")
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    return INSTRUCTORS.filter((i) => {
      if (q && !(i.name + i.bio).toLowerCase().includes(q.toLowerCase())) return false
      if (loc && !i.location.toLowerCase().includes(loc.toLowerCase())) return false
      if (level !== "any" && i.level !== level) return false
      if (equip !== "any" && !i.equipment.includes(equip)) return false
      return true
    })
  }, [q, loc, level, equip])

  const resetFilters = () => { setQ(""); setLoc(""); setLevel("any"); setEquip("any") }

  const contactHref = (userId?: string) => (userId ? `/messages/new?to=${userId}` : undefined)
  const interviewHref = (userId?: string, name?: string) =>
    userId ? `/messages/new?to=${userId}&prefill=${encodeURIComponent(`Hi ${name ?? ""}! Could we schedule a quick intro this week?`)}` : undefined

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Dumbbell className="h-6 w-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">Pilates Connect</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/post-job" className="text-gray-600 hover:text-orange-500">Post Job</Link>
              <Link href="/browse-instructors" className="text-orange-500 font-medium">Find Instructors</Link>
              <Link href="/dashboard?type=studio" className="text-gray-600 hover:text-orange-500">Dashboard</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Button asChild variant="outline"><Link href="/login">Sign In</Link></Button>
              <Button asChild className="bg-orange-500 hover:bg-orange-600">
                <Link href="/post-job">Post a Job</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Pilates Instructors</h1>
          <p className="text-gray-600">Filter by level, equipment, and location. Message candidates or schedule an interview.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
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
                  <Input placeholder="Location" className="pl-10" value={loc} onChange={e=>setLoc(e.target.value)} />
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

          <section className="flex-1">
            {filtered.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="p-8 text-center">
                  <h3 className="text-lg font-semibold mb-2">No instructors match your filters</h3>
                  <p className="text-gray-600 mb-4">Try clearing filters or widening your location.</p>
                  <Button variant="outline" onClick={resetFilters}>Reset filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filtered.map((i) => (
                  <Card key={i.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src="/placeholder.svg?height=48&width=48" />
                            <AvatarFallback>{i.name.slice(0,2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <div className="text-lg font-semibold">{i.name}</div>
                              {i.verified && (
                                <Badge className="bg-green-100 text-green-700">
                                  <BadgeCheck className="h-4 w-4 mr-1" /> Verified
                                </Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-gray-600 mt-1">
                              <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1" /> {i.location}</span>
                              <Badge variant="secondary">Level {i.level}</Badge>
                              <div className="flex flex-wrap gap-2">
                                {i.equipment.map((e) => <Badge key={`${i.id}-${e}`} variant="outline">{e}</Badge>)}
                              </div>
                              <span className="text-sm">{i.rate}</span>
                            </div>
                            <p className="text-gray-700 mt-3">{i.bio}</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          {contactHref(i.userId) ? (
                            <Button asChild variant="outline"><Link href={contactHref(i.userId)!}><MessageSquare className="h-4 w-4 mr-2" /> Contact</Link></Button>
                          ) : (
                            <Button variant="outline" onClick={() => alert("Demo data — connect real userId to enable DMs.")}>
                              <MessageSquare className="h-4 w-4 mr-2" /> Contact
                            </Button>
                          )}
                          {interviewHref(i.userId, i.name) ? (
                            <Button asChild variant="outline"><Link href={interviewHref(i.userId, i.name)!}><Calendar className="h-4 w-4 mr-2" /> Schedule Interview</Link></Button>
                          ) : (
                            <Button variant="outline" onClick={() => alert("Demo data — connect real userId to enable interview messages.")}>
                              <Calendar className="h-4 w-4 mr-2" /> Schedule Interview
                            </Button>
                          )}
                          <Button asChild className="bg-orange-500 hover:bg-orange-600">
                            <Link href={`/instructors/${i.id}`}><Eye className="h-4 w-4 mr-2" /> View Profile</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
