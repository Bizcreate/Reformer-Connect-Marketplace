"use server"

import { createClient } from "@/lib/supabase/server"

export async function registerUser(formData: FormData) {
  const first_name = String(formData.get("first_name") || "").trim()
  const last_name  = String(formData.get("last_name")  || "").trim()
  const email      = String(formData.get("email")      || "").trim().toLowerCase()
  const password   = String(formData.get("password")   || "")
  const role       = (String(formData.get("role") || "INSTRUCTOR").toUpperCase() === "STUDIO")
    ? "STUDIO"
    : "INSTRUCTOR"

  const sb = await createClient()

  // 1) create auth user
  const { data: signUp, error: signUpErr } = await sb.auth.signUp({
    email,
    password,
    options: { data: { first_name, last_name } },
  })
  if (signUpErr) throw new Error(signUpErr.message)
  const userId = signUp?.user?.id
  if (!userId) throw new Error("No user id returned from sign up")

  // 2) upsert profile with role
  const { error: upErr } = await sb
    .from("profiles")
    .upsert(
      { id: userId, role, first_name, last_name },
      { onConflict: "id" }
    )
  if (upErr) throw new Error(upErr.message)

  // You can email-verify here if you like, or just return
  return { ok: true }
}
