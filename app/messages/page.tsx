// app/messages/page.tsx
import { redirect } from "next/navigation"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getUserAndClient } from "@/lib/supabase/server"

export default async function MessagesIndex() {
  // Single source of truth: server helper returns { sb, user }
  const { sb, user } = await getUserAndClient()
  if (!user) redirect("/login")

  // Example: load a few recent conversations (adjust table/columns to your schema)
  const { data: threads } = await sb
    .from("dm_threads")
    .select("id, last_message_at, other_user:profiles!dm_threads_other_user_id_fkey(id, first_name, last_name)")
    .or(`owner_id.eq.${user.id},other_user_id.eq.${user.id}`)
    .order("last_message_at", { ascending: false })
    .limit(10)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <Button asChild className="bg-[hsl(var(--pc-ink))] hover:opacity-90">
          <Link href="/messages/new">New Message</Link>
        </Button>
      </div>

      {!threads?.length ? (
        <Card className="border-dashed">
          <CardContent className="p-8 text-center text-gray-600">
            No conversations yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {threads.map((t) => {
            const name = `${t.other_user?.first_name ?? ""} ${t.other_user?.last_name ?? ""}`.trim() || "Conversation"
            return (
              <Card key={t.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{name}</div>
                    <div className="text-sm text-gray-500">Updated {new Date(t.last_message_at).toLocaleString()}</div>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={`/messages/${t.id}`}>Open</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
