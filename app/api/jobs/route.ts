import { NextResponse } from "next/server"
import Stripe from "stripe"
import { createClient } from "@/lib/supabase/server"

const stripeKey = process.env.STRIPE_SECRET_KEY || ""
const stripe = stripeKey ? new Stripe(stripeKey, { apiVersion: "2024-06-20" }) : null

export async function POST(req: Request) {
  try {
    const sb = createClient()
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    // Confirm studio role
    const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).maybeSingle()
    if (profile?.role !== "STUDIO") {
      return NextResponse.json({ error: "Studio role required" }, { status: 403 })
    }

    const body = await req.json()

    // Minimal required fields; the rest you’ve already got on the Post Job form
    const jobRow = {
      studio_id: body.studio_id ?? null, // if you store studios; else set from owner
      title: body.title,
      kind: body.jobType,                // "full-time"/"part-time"/"casual"/"contract"
      location: body.location ?? null,
      description: body.description ?? null,
      schedule: body.schedule ?? null,
      rate_min: body.payMin ?? null,
      rate_max: body.payMax ?? null,
      rate_unit: (body.payType ?? "class").replace("per-",""), // "class" | "session" | "hour" | "salary"
      required_level: (body.levels && body.levels[0]) ?? null, // first pick; expand later
      required_equipment: body.machines ?? null,               // text[]
      featured: !!body.featured,
    }

    const { data: inserted, error } = await sb.from("jobs").insert(jobRow).select("id,featured").single()
    if (error) throw error

    // Optional billing: create a checkout session when posting featured jobs (or if client asks)
    const wantsPayment = !!body.processPayment || !!inserted.featured
    if (wantsPayment && stripe) {
      const priceId =
        (inserted.featured && process.env.STRIPE_PRICE_FEATURED) ||
        process.env.STRIPE_PRICE_STANDARD

      let sessionUrl: string | null = null
      if (priceId) {
        const session = await stripe.checkout.sessions.create({
          mode: "payment",
          line_items: [{ price: priceId, quantity: 1 }],
          metadata: { job_id: String(inserted.id), studio_user_id: user.id },
          success_url: `${process.env.PUBLIC_APP_URL}/jobs?posted=1`,
          cancel_url: `${process.env.PUBLIC_APP_URL}/post-job?canceled=1`,
        })
        sessionUrl = session.url ?? null

        // Store session id on job
        await sb.from("jobs").update({ billing_id: session.id }).eq("id", inserted.id)
      }

      return NextResponse.json({ id: inserted.id, checkoutUrl: sessionUrl }, { status: 201 })
    }

    return NextResponse.json({ id: inserted.id }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Failed to create job" }, { status: 500 })
  }
}
