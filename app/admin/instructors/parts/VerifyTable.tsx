"use client"

export default function VerifyTable({ rows }: { rows: any[] }) {
  async function toggle(id: string, verified: boolean) {
    await fetch("/api/instructors/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, verified }),
    })
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Verify Instructors</h1>
      <div className="rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Level</th>
              <th className="text-left p-2">Equipment</th>
              <th className="text-left p-2">State</th>
              <th className="text-left p-2">Verified</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const name = `${r.user?.first_name ?? ""} ${r.user?.last_name ?? ""}`.trim() || r.user?.email
              return (
                <tr key={r.id} className="border-t">
                  <td className="p-2">{name}</td>
                  <td className="p-2">{r.pilates_level ?? "—"}</td>
                  <td className="p-2">{(r.equipment ?? []).join(", ")}</td>
                  <td className="p-2">{r.state ?? "—"}</td>
                  <td className="p-2">{r.verified ? "Yes" : "No"}</td>
                  <td className="p-2">
                    <button
                      className="px-3 py-1 rounded border bg-white hover:bg-gray-50"
                      onClick={() => toggle(r.id, !r.verified)}
                    >
                      {r.verified ? "Unverify" : "Verify"}
                    </button>
                  </td>
                </tr>
              )
            })}
            {rows.length === 0 && (
              <tr><td className="p-3 text-gray-500">No instructors found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
