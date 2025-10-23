// lib/supabase/server.ts
import { cookies as nextCookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export type ViewerRole = "STUDIO" | "INSTRUCTOR" | null;

export async function createClient() {
  // Next 15 dynamic APIs need awaiting cookies()
  const ck = await nextCookies();

  const sb = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return ck.getAll().map(({ name, value }) => ({ name, value }));
        },
        setAll(cookiesToSet) {
          // Only legal in Server Components / Route Handlers (we are in one)
          cookiesToSet.forEach(({ name, value, options }) => {
            ck.set(name, value, options);
          });
        },
      },
    }
  );

  return sb;
}

export async function getUserAndClient() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  return { sb, user };
}

export async function getViewerRole(sb: any, userId?: string): Promise<ViewerRole> {
  if (!userId) return null;
  const { data } = await sb
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  return (data?.role as ViewerRole) ?? null;
}
