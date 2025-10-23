import { NextResponse } from "next/server"
import { getUserAndClient } from "@/lib/supabase/server"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const format = url.searchParams.get("format") ?? "xml" // xml | json

  const sb = await createClient()
  const { data: jobs } = await sb
    .from("jobs")
    .select("id,title,kind,location,rate_min,rate_max,rate_unit,description,created_at,studio:studios(name)")
    .order("created_at", { ascending: false })
    .limit(100)

  if (format === "json") {
    return NextResponse.json({ updated: new Date().toISOString(), items: jobs ?? [] })
  }

  // simple RSS-ish XML
  const items = (jobs ?? []).map(j => `
    <item>
      <id>${j.id}</id>
      <title><![CDATA[${j.title}]]></title>
      <company><![CDATA[${j.studio?.name ?? "Studio"}]]></company>
      <location><![CDATA[${j.location ?? ""}]]></location>
      <kind>${j.kind ?? ""}</kind>
      <rateMin>${j.rate_min ?? ""}</rateMin>
      <rateMax>${j.rate_max ?? ""}</rateMax>
      <rateUnit>${j.rate_unit ?? ""}</rateUnit>
      <description><![CDATA[${j.description ?? ""}]]></description>
      <url>${process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"}/jobs/${j.id}</url>
      <pubDate>${new Date(j.created_at).toUTCString()}</pubDate>
    </item>
  `).join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Pilates Connect — Jobs</title>
  <link>${process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"}</link>
  <description>Pilates jobs</description>
  ${items}
</channel></rss>`

  return new NextResponse(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
