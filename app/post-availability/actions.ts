// app/post-availability/actions.ts
"use server";
import { requireAuthedWithLanding } from "@/lib/auth/redirects";

export async function saveAvailability(payload: any) {
  const { sb, user } = await requireAuthedWithLanding();
  // expect payload = { start_date, end_date, days: string[], start_time, end_time, location, level, apparatus: string[], rate_min, rate_unit, type }
  const row = { ...payload, user_id: user.id };
  const { error } = await sb.from("availability").insert(row);
  if (error) throw error;
}
