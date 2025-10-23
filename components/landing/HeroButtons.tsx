// components/landing/HeroButtons.tsx
import Link from "next/link";
export default function HeroButtons() {
  return (
    <div className="flex gap-3">
      <Link href="/jobs" className="btn-primary">Browse Jobs</Link>
      <Link href="/post-availability" className="btn-outline">Post Availability</Link>
      <Link href="/studio/jobs/new" className="btn-outline">Post a Job</Link>
      <Link href="/instructors" className="btn-outline">Find Instructors</Link>
    </div>
  );
}
