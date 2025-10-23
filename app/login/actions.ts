// app/login/actions.ts
"use server"

import { redirect } from "next/navigation"
import { createServerClientAction } from "@/lib/supabase/server"

export async function signInWithPasswordAction(formData: FormData) {
  const email = String(formData.get("email") || "")
  const password = String(formData.get("password") || "")
  const sb = await createServerClientAction()
  const { error } = await sb.auth.signInWithPassword({ email, password })
  if (error) return { ok: false, message: error.message }
  redirect("/dashboard") // or wherever
}

export async function signOutAction() {
  const sb = await createServerClientAction()
  await sb.auth.signOut()
  redirect("/")
}
