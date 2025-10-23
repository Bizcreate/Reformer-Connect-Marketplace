// app/api/instructors/route.ts
import { NextResponse } from "next/server";
import { getUserAndClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const sb = createClient();
    const { sb, user } = await getUserAndClient();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    const payload = {
      user_id: user.id,
      pilates_level: body.pilates_level ?? null,   // <— NOTE: pilates_level
      equipment: body.equipment ?? [],
      state: body.state ?? null,
      bio: body.bio ?? null,
      experience_years: body.experience_years ?? null,
      cv_url: body.cv_url ?? null,
      is_active: true,
    };

    const { error } = await sb
      .from("instructors")
      .upsert(payload, { onConflict: "user_id" });

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Unexpected error" }, { status: 500 });
  }
}
