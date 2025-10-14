// components/ui/badge.tsx
import { cn } from "@/lib/utils"
export function Badge({ className, children, variant = "secondary" }: { className?: string; children: React.ReactNode; variant?: "secondary" | "default" }) {
  const base = variant === "secondary"
    ? "bg-muted text-foreground/80"
    : "bg-primary text-primary-foreground"
  return <span className={cn("inline-flex items-center px-3 py-1 text-xs rounded-full", base, className)}>{children}</span>
}
