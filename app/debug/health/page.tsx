// ===================================================================
// File: app/debug/health/page.tsx
// Purpose: quick local smoke test for brand tokens + Supabase connection
// ===================================================================
import { getUserAndClient } from "@/lib/supabase/server"

function Mask({ value }: { value?: string }) {
  if (!value) return <span className="text-destructive">missing</span>
  if (value.length <= 8) return <span>{value}</span>
  return <span>{value.slice(0, 6)}…{value.slice(-4)}</span>
}

export default async function HealthPage() {
  const sb = createClient()

  // Supabase pings (safe: public tables with RLS allow select)
  const [{ count: jobsCount }, { count: instructorsCount }] = await Promise.all([
    sb.from("jobs").select("id", { count: "exact", head: true }),
    sb.from("instructors").select("id", { count: "exact", head: true }),
  ])

  const envUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const envAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const swatches = [
    ["pc-cream", "bg-[hsl(var(--pc-cream))]"],
    ["pc-blush", "bg-[hsl(var(--pc-blush))]"],
    ["pc-sage", "bg-[hsl(var(--pc-sage))]"],
    ["pc-moss", "bg-[hsl(var(--pc-moss))]"],
    ["pc-slate", "bg-[hsl(var(--pc-slate))] text-white"],
  ] as const

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 space-y-8">
      <h1 className="text-3xl font-semibold">Health Check</h1>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-medium mb-3">Environment</h2>
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <div className="flex justify-between border rounded-xl px-3 py-2">
            <span>SUPABASE_URL</span>
            <code className="text-muted-foreground"><Mask value={envUrl} /></code>
          </div>
          <div className="flex justify-between border rounded-xl px-3 py-2">
            <span>SUPABASE_ANON_KEY</span>
            <code className="text-muted-foreground"><Mask value={envAnon} /></code>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-medium mb-3">Database</h2>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl border p-4">
            <div className="text-muted-foreground text-xs">jobs</div>
            <div className="text-2xl font-semibold">{jobsCount ?? "—"}</div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-muted-foreground text-xs">instructors</div>
            <div className="text-2xl font-semibold">{instructorsCount ?? "—"}</div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-muted-foreground text-xs">status</div>
            <div className={`text-sm font-medium ${envUrl && envAnon ? "text-green-700" : "text-destructive"}`}>
              {envUrl && envAnon ? "OK" : "Missing envs"}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-medium mb-4">Brand Swatches</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {swatches.map(([name, cls]) => (
            <div key={name} className={`h-16 rounded-xl border flex items-end p-2 ${cls}`}>
              <span className="text-xs font-medium bg-white/70 rounded px-1">{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-medium mb-3">Logos</h2>
        <div className="flex items-center gap-6">
          <img src="/icon-pilates-connect.png" alt="icon" className="h-10 w-10 rounded-lg border" />
          <img src="/Pilates%20Connect%20Logo.png" alt="logo" className="h-10 w-auto" />
        </div>
      </section>
    </div>
  )
}