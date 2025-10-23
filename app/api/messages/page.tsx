// app/messages/page.tsx
import { requireAuthedWithLanding } from "@/lib/auth/redirects";

export default async function MessagesIndex() {
  await requireAuthedWithLanding(); // gate

  return (
    <div className="rounded-xl border bg-white p-4">
      <h1 className="mb-3 text-xl font-semibold">Messages</h1>
      <MessageClient />
    </div>
  );
}

// client part
"use client";
import { useEffect, useState } from "react";

function MessageClient() {
  const [peer, setPeer] = useState<string>("");
  const [text, setText] = useState("");
  const [rows, setRows] = useState<any[]>([]);

  async function load() {
    const qs = peer ? `?peer=${peer}` : "";
    const res = await fetch(`/api/messages${qs}`);
    const json = await res.json();
    setRows(json.data || []);
  }

  async function send() {
    if (!peer || !text.trim()) return;
    await fetch("/api/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ to_id: peer, body: text }),
    });
    setText("");
    load();
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [peer]);

  return (
    <>
      <div className="mb-2 flex gap-2">
        <input
          className="input"
          placeholder="Peer user_id"
          value={peer}
          onChange={(e) => setPeer(e.target.value)}
        />
        <button className="btn-outline" onClick={load}>Load</button>
      </div>

      <div className="mb-3 h-72 overflow-auto rounded border p-3 bg-[#fafafa]">
        {rows.map((m) => (
          <div key={m.id} className="mb-2 text-sm">
            <div className="opacity-60">{new Date(m.created_at).toLocaleString()}</div>
            <div>{m.body}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 input"
          placeholder="Type a message…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="rounded-md bg-[#1f241f] px-4 py-2 text-white" onClick={send}>
          Send
        </button>
      </div>
    </>
  );
}
