// components/instructors/InstructorCard.tsx
import Link from "next/link";
import { MapPin } from "lucide-react";

export type InstructorRow = {
  id: string;
  pilates_level: string | null;
  equipment: string[] | null;
  state: string | null;
  rate_min?: number | null;
  rate_max?: number | null;
  user?: { first_name?: string | null; last_name?: string | null } | null;
  verified?: boolean | null;
};

export default function InstructorCard({ row }: { row: InstructorRow }) {
  const fullName = `${row.user?.first_name ?? ""} ${row.user?.last_name ?? ""}`.trim() || "Pilates Instructor";
  return (
    <div className="rounded-xl border p-4 bg-white">
      <div className="flex items-center justify-between">
        <div className="font-semibold">{fullName}</div>
        <Link href={`/instructors/${row.id}`} className="rounded-md border px-3 py-1 text-sm">View Profile</Link>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
        <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4"/>{row.state ?? "—"}</span>
        {row.pilates_level ? <span className="rounded bg-gray-100 px-2 py-0.5">Level {row.pilates_level}</span> : null}
        {(row.equipment ?? []).slice(0,4).map((e) => (
          <span key={e} className="rounded border px-2 py-0.5">{e}</span>
        ))}
        {row.rate_min ? <span className="ml-auto text-gray-700">${row.rate_min}{row.rate_max ? `–${row.rate_max}` : ""}/class</span> : null}
      </div>
    </div>
  );
}
