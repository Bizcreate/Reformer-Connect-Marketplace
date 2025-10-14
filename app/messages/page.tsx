import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export default async function MessagesIndex() {
  const sb = createClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-2">Messages</h1>
      <p className="text-gray-600">No conversation selected yet.</p>
      <div className="mt-4">
        <Link href="/" className="underline">Back to home</Link>
      </div>
    </div>
  )
}
