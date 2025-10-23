// lib/supabase/client.ts
"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client for client components.
 * Implements getAll/setAll cookies to silence @supabase/ssr warnings.
 */
export function createClient() {
  function parseAll(): { name: string; value: string }[] {
    if (typeof document === "undefined") return [];
    return document.cookie
      .split(";")
      .map((c) => c.trim())
      .filter(Boolean)
      .map((c) => {
        const i = c.indexOf("=");
        return { name: decodeURIComponent(c.slice(0, i)), value: decodeURIComponent(c.slice(i + 1)) };
      });
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    {
      cookies: {
        // new API preferred by @supabase/ssr
        getAll() {
          return parseAll();
        },
        setAll(cookies) {
          if (typeof document === "undefined") return;
          cookies.forEach(({ name, value, options }) => {
            const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`, "path=/", "SameSite=Lax"];
            if (options?.maxAge) parts.push(`Max-Age=${options.maxAge}`);
            if (options?.expires) parts.push(`Expires=${new Date(options.expires).toUTCString()}`);
            if (options?.domain) parts.push(`Domain=${options.domain}`);
            if (options?.secure) parts.push("Secure");
            document.cookie = parts.join("; ");
          });
        },

        // legacy fallbacks (kept for compatibility)
        get(name: string) {
          return parseAll().find((c) => c.name === name)?.value;
        },
        set(name: string, value: string, options?: any) {
          this.setAll([{ name, value, options }]);
        },
        remove(name: string, options?: any) {
          this.setAll([{ name, value: "", options: { ...(options || {}), maxAge: 0 } }]);
        },
      },
    }
  );
}
