// lib/auth/redirects.ts (add these if you don’t already)
import { getUserAndClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { Role } from "./roles";

export async function getSessionAndRole() {
  const { sb, user } = await getUserAndClient();
  if (!user) return { sb, user: null, role: null as Role | null };

  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  return { sb, user, role: (profile?.role as Role | null) ?? null };
}

export async function requireRole(required: Role) {
  const { sb, user, role } = await getSessionAndRole();
  if (!user || role !== required) redirect("/login");
  return { sb, user, role };
}
