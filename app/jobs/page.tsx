"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Search, MapPin, Clock, DollarSign, Building2, Filter, Heart
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"

type JobKind = "Full-time" | "Part-time" | "Casual" | "Contract" | "Cover"
type RateUnit = "class" | "hour" | "session" | "salary"

type JobRow = {
  id: number
  title: string
  kind: JobKind
  location: string | null
  rate_min: number | null
  rate_max: number | null
  rate_unit: RateUnit | null
  schedule_text: string | null
  description: string | null
  featured: boolean | null
  created_at: string
  studio: { name: string | null } | null
}

const PAGE_SIZE = 10
const JOB_TYPES: JobKind[] = ["Full-time", "Part-time", "Casual", "Contract", "Cover"]
const PAY_PRESETS = [
  { value: "any", label: "Any rate" },
  { value: "90+", label: "$90+" },
  { value: "100+", label: "$100+" },
] as const

export default function JobsPage() {
  const sb = useMemo(() => createClient(), [])
  const [role, setRole] = useState<"INSTRUCTOR" | "STUDIO" | null>(null)

  // UI
  const [q, setQ] = useState("")
  const [loc, setLoc] = useState("")
  const [pay, setPay] = useState<(typeof PAY_PRESETS)[number]["value"]>("any")
  const [kinds, setKinds] = useState<Set<JobKind>>(new Set())
  const [saved, setSaved] = useState<Set<number>>(new Set())

  // data
  const [rows, setRows] = useState<JobRow[]>([])
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [exhausted, setExhausted] = useState(false)

  useEffect(() => {
    (async () => {
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { setRole(null); return setLoading(false) }
      const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle()
      setRole((profile?.role as any) ?? null)
      setLoading(false)
    })()
  }, [sb])

  // fetch helper
  async function fetchPage(reset = false) {
    setLoading(true)
    try {
      const from = reset ? 0 : page * PAGE_SIZE
      const to = from + PAGE_SIZE - 1

      let qBuilder = sb
        .from("jobs")
        .select("id,title,kind,location,rate_min,rate_max,rate_unit,schedule_text,description,featured,created_at,studio:studios(name)")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false })
        .range(from, to)

      // text search — use ilike for simplicity
      if (q) qBuilder = qBuilder.ilike("title", `%${q}%`)
      if (loc) qBuilder = qBuilder.ilike("location", `%${loc}%`)

      if (kinds.size) qBuilder = qBuilder.in("kind", [...kinds])
      if (pay !== "any") {
        const min = pay === "90+" ? 90 : 100
        qBuilder = qBuilder.gte("rate_min", min)
      }

      const { data, error } = await qBuilder
      if (error) throw error

      if (reset) {
        setRows(data ?? [])
        setPage(1)
      } else {
        setRows(prev => [...prev, ...(data ?? [])])
        setPage(prev => prev + 1)
      }
      setExhausted(!data || data.length < PAGE_SIZE)
    } catch (e) {
      console.warn("jobs fetch error", e)
    } finally {
      setLoading(false)
    }
  }

  // refetch when filters change
  useEffect(() => {
    fetchPage(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, loc, pay, JSON.stringify([...kinds])])

  const toggleKind = (k: JobKind) => {
    setKinds(prev => {
      const next = new Set(prev)
      next.has(k) ? next.delete(k) : next.add(k)
      return next
    })
  }
  const clearAllFilters = () => { setPay("any"); setKinds(new Set()) }

  return (
    <div className="min-h-screen bg-[#F7F6F0]">
      {/* Top bar */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="font-semibold">Pilates Connect</Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/jobs" className="text-gray-900 font-medium">Browse Jobs</Link>
              {role === "STUDIO" ? (
                <>
                  <Link href="/browse-instructors" className="text-gray-600 hover:text-gray-900">Find Instructors</Link>
                  <Link href="/post-job" className="text-gray-600 hover:text-gray-900">Post Job</Link>
                </>
              ) : (
                <Link href="/post-availability" className="text-gray-600 hover:text-gray-900">Post Availability</Link>
              )}
              <Link href="/settings/role" className="text-gray-600">Switch role</Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link className="border rounded-full px-4 py-2" href="/login">Sign In</Link>
              {role === "STUDIO" && (
                <Link className="rounded-full bg-[#3E433C] text-white px-4 py-2" href="/post-job">Post a Job</Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">Manage & Browse Jobs</h1>
        <p className="text-gray-600 mb-6">View your postings and explore the market.</p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <aside className="lg:w-80">
            <div className="sticky top-24 rounded-xl border bg-white p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="font-semibold">Filters</div>
                <Filter className="h-4 w-4 text-gray-500" />
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  value={q}
                  onChange={e=>setQ(e.target.value)}
                  placeholder="Search jobs or keywords…"
                  className="w-full border rounded-xl pl-10 pr-3 py-2"
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  value={loc}
                  onChange={e=>setLoc(e.target.value)}
                  placeholder="Location"
                  className="w-full border rounded-xl pl-10 pr-3 py-2"
                />
              </div>

              <div>
                <div className="text-sm font-medium mb-2">Pay Range</div>
                <select
                  value={pay}
                  onChange={e=>setPay(e.target.value as any)}
                  className="w-full border rounded-xl px-3 py-2"
                >
                  {PAY_PRESETS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>

              <div>
                <div className="text-sm font-medium mb-2">Job Type</div>
                <div className="flex flex-wrap gap-2">
                  {JOB_TYPES.map(t => {
                    const active = kinds.has(t)
                    return (
                      <button
                        key={t}
                        onClick={()=>toggleKind(t)}
                        className={`rounded-full border px-3 py-1.5 text-sm ${active ? "bg-orange-100 border-orange-200 text-orange-700" : "bg-white border-gray-200"}`}
                      >
                        {t}
                      </button>
                    )
                  })}
                </div>
              </div>

              {(pay !== "any" || kinds.size > 0) && (
                <button onClick={clearAllFilters} className="text-sm underline">Clear all</button>
              )}
            </div>
          </aside>

          {/* Results */}
          <section className="flex-1">
            {rows.length === 0 && !loading ? (
              <div className="border-dashed border rounded-xl bg-white p-8 text-center">
                <div className="text-lg font-semibold mb-1">No jobs found</div>
                <div className="text-gray-600 mb-4">Try clearing filters or widening your location.</div>
                <button className="border rounded-full px-4 py-2" onClick={clearAllFilters}>Reset filters</button>
              </div>
            ) : (
              <div className="space-y-4">
                {rows.map(job => (
                  <article key={job.id} className={`rounded-xl border bg-white p-6 ${job.featured ? "ring-2 ring-orange-200" : ""}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold">{job.title}</h3>
                          {job.featured && <span className="text-xs rounded-full px-2 py-1 bg-orange-500 text-white">Featured</span>}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-2">
                          <div className="flex items-center"><Building2 className="h-4 w-4 mr-1" />{job.studio?.name ?? "Studio"}</div>
                          {job.location && <div className="flex items-center"><MapPin className="h-4 w-4 mr-1" />{job.location}</div>}
                          {job.kind && <span className="rounded-full border px-2 py-0.5 text-xs bg-white">{job.kind}</span>}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          {(job.rate_min || job.rate_max) && (
                            <div className="flex items-center"><DollarSign className="h-4 w-4 mr-1" />
                              {job.rate_min ? `$${job.rate_min}` : ""}{job.rate_max ? `–${job.rate_max}` : ""}{job.rate_unit ? `/${job.rate_unit}` : ""}
                            </div>
                          )}
                          {job.schedule_text && <div className="flex items-center"><Clock className="h-4 w-4 mr-1" />{job.schedule_text}</div>}
                          <span>Posted {new Date(job.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <button
                        className={`ml-3 text-gray-400 hover:text-red-500`}
                        onClick={() => setSaved(s => new Set(s.has(job.id) ? [...s].filter(x => x!==job.id) : [...s, job.id]))}
                        aria-label="Save job"
                        title="Save job"
                      >
                        <Heart className={`h-5 w-5 ${saved.has(job.id) ? "fill-red-500 text-red-500" : ""}`} />
                      </button>
                    </div>

                    {job.description && <p className="text-gray-700 mt-4 line-clamp-3">{job.description}</p>}

                    <div className="flex items-center justify-between mt-6">
                      <div className="flex gap-2">
                        <button className="border rounded-full px-3 py-1.5" onClick={() => setSaved(s => new Set(s.add(job.id)))}>{saved.has(job.id) ? "Saved ✓" : "Save Job"}</button>
                        <button
                          className="border rounded-full px-3 py-1.5"
                          onClick={async () => {
                            const url = `/jobs/${job.id}`
                            if (navigator.share) await navigator.share({ title: job.title, url })
                            else { await navigator.clipboard.writeText(`${location.origin}${url}`); alert("Link copied!") }
                          }}
                        >
                          Share
                        </button>
                      </div>
                      <Link className="rounded-full bg-[#3E433C] text-white px-4 py-2" href={`/jobs/${job.id}`}>Apply Now</Link>
                    </div>
                  </article>
                ))}
                {!exhausted && (
                  <div className="text-center pt-2">
                    <button className="border rounded-full px-5 py-2" onClick={()=>fetchPage(false)} disabled={loading}>
                      {loading ? "Loading…" : "Load more"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
