// app/api/messages/route.ts
import { NextResponse } from "next/server";
import { getUserAndClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const { sb, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const peer = searchParams.get("peer");

  let query = sb.from("messages")
    .select("id,from_id,to_id,body,created_at")
    .or(`from_id.eq.${user.id},to_id.eq.${user.id}`)
    .order("created_at", { ascending: true })
    .limit(200);

  if (peer) {
    query = sb.from("messages")
      .select("id,from_id,to_id,body,created_at")
      .or(`and(from_id.eq.${user.id},to_id.eq.${peer}),and(from_id.eq.${peer},to_id.eq.${user.id})`)
      .order("created_at", { ascending: true })
      .limit(200);
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const { sb, user } = await getUserAndClient();
  if (!user) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = await req.json();
  const row = { from_id: user.id, to_id: body.to_id, body: body.body };
  const { error } = await sb.from("messages").insert(row);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
