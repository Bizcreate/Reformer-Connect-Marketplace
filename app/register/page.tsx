// app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const sb = createClient();
  const router = useRouter();

  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [role, setRole] = useState<"INSTRUCTOR" | "STUDIO">("INSTRUCTOR");
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null); setInfo(null); setLoading(true);

    const { data, error } = await sb.auth.signUp({
      email,
      password: pw,
      options: {
        // after clicking the email link, Supabase will send them here
        emailRedirectTo: `${location.origin}/onboarding?first=${encodeURIComponent(first)}&last=${encodeURIComponent(last)}&role=${role}`,
      },
    });

    setLoading(false);

    if (error) {
      setErr(error.message);
      return;
    }

    // With confirmations ON, there may be NO session immediately.
    if (!data.session) {
      setInfo("We’ve sent you a verification link. Please check your email.");
    } else {
      // (rare) if you disabled confirmation or provider returns a session
      router.replace(`/onboarding?first=${encodeURIComponent(first)}&last=${encodeURIComponent(last)}&role=${role}`);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white border rounded-2xl p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Create your account</h1>

        <div className="grid grid-cols-2 gap-3">
          <input className="border rounded-md px-3 py-2" placeholder="First name" value={first} onChange={e=>setFirst(e.target.value)} />
          <input className="border rounded-md px-3 py-2" placeholder="Last name"  value={last}  onChange={e=>setLast(e.target.value)} />
        </div>

        <input className="border rounded-md px-3 py-2 w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border rounded-md px-3 py-2 w-full" placeholder="Password" type="password" value={pw} onChange={e=>setPw(e.target.value)} />

        <div className="flex gap-2">
          <button type="button"
            onClick={()=>setRole("INSTRUCTOR")}
            className={`px-3 py-1.5 rounded-full border ${role==="INSTRUCTOR" ? "bg-[hsl(var(--pc-ink))] text-white" : "bg-white"}`}>
            Instructor
          </button>
          <button type="button"
            onClick={()=>setRole("STUDIO")}
            className={`px-3 py-1.5 rounded-full border ${role==="STUDIO" ? "bg-[hsl(var(--pc-ink))] text-white" : "bg-white"}`}>
            Studio
          </button>
        </div>

        {err && <div className="text-sm text-red-600">{err}</div>}
        {info && <div className="text-sm text-green-700">{info}</div>}

        <button disabled={loading} className="w-full rounded-md py-2 bg-[hsl(var(--pc-ink))] text-white disabled:opacity-50">
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>
    </div>
  );
}
