// app/(auth)/register/actions.ts  (or where your sign-up lives)
const { data: signUp, error: signUpErr } = await sb.auth.signUp({ email, password })
if (signUpErr) throw signUpErr

const userId = signUp.user?.id
if (userId) {
  await sb.from("profiles").upsert(
    { id: userId, first_name, last_name, role }, // role: "INSTRUCTOR" | "STUDIO"
    { onConflict: "id" }
  )
}
