// =======================================================
// file: app/page.tsx  (expanded homepage with links live)
// =======================================================
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, MapPin } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="py-16 md:py-20 px-4"
        style={{ background:"linear-gradient(180deg, hsl(var(--pc-cream)) 0%, hsl(var(--pc-cream-2)) 60%, hsl(var(--pc-cream)) 100%)" }}>
        <div className="container mx-auto text-center max-w-6xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge variant="secondary" className="pill">Pilates AU</Badge>
          </div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight mb-6">
            Australia’s marketplace for
            <span className="block text-[hsl(var(--pc-blush))]">Pilates Instructors & Studios</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Find certified Reformer/Cadillac/Mat instructors, manage class covers and hiring, and collaborate with a Pilates-specific talent pool.
          </p>

          {/* Search Bar (navigates to /jobs with query) */}
          <form action="/jobs" className="max-w-4xl mx-auto mb-12 shadow-soft border rounded-full p-2 bg-white/70 backdrop-blur">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input name="q" placeholder="Search by level, equipment, suburb…" className="pl-12 h-12 bg-transparent rounded-full border-none focus-visible:ring-0" />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input name="location" placeholder="Location" className="pl-12 h-12 bg-transparent rounded-full border-none focus-visible:ring-0 md:w-56" />
              </div>
              <Button size="lg" className="h-12 px-7" type="submit">Search</Button>
            </div>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Stat n="250+" label="Pilates Instructors" />
            <Stat n="90+" label="Pilates Studios" />
            <Stat n="600+" label="Successful Matches" />
          </div>

          {/* Primary CTAs */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <Button asChild size="lg"><Link href="/jobs">Browse Jobs</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/studio/jobs/new">Post a Job</Link></Button>
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="py-16 px-4 bg-card">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-center">Why Pilates Connect</h2>
          <p className="text-center text-muted-foreground mt-2">Purpose-built for classical + contemporary Pilates hiring.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <Feature title="Equipment-aware search" body="Filter by Reformer, Cadillac, Chair, Tower, Mat—plus certification level." />
            <Feature title="Real-time messaging" body="Studios and instructors chat in-app to confirm details fast." />
            <Feature title="Availability & scheduling" body="Recurring classes, one-off covers, privates—clear and simple." />
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="py-14 px-4">
        <div className="mx-auto max-w-5xl grid md:grid-cols-3 gap-6">
          <Faq q="How are rates handled?" a="Studios usually pay per class; you can show min/max and unit. Negotiation happens in chat." />
          <Faq q="Do I need comprehensive certification?" a="Studios can request specific levels; many roles welcome Mat/Reformer certifications." />
          <Faq q="Can I book trial classes?" a="Yes. Use 'Schedule Interview' or 'Book Class' on a listing to coordinate times." />
        </div>
      </section>
    </div>
  )
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl font-semibold mb-2">{n}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  )
}
function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border p-6 bg-white/60">
      <div className="text-lg font-medium">{title}</div>
      <p className="text-sm text-muted-foreground mt-2">{body}</p>
    </div>
  )
}
function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border p-6">
      <div className="font-medium">{q}</div>
      <div className="text-sm text-muted-foreground mt-2">{a}</div>
    </div>
  )
}