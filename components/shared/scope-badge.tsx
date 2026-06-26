import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────
 * ScopeBadge — shows whether a feature was in or out of scope
 * Usage: <ScopeBadge included label="Backend API" />
 * ────────────────────────────────────────────────────────────── */

interface ScopeBadgeProps {
  label: string;
  included: boolean;
}

export function ScopeBadge({ label, included }: ScopeBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded border",
        included
          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
          : "bg-zinc-50 border-zinc-200 text-zinc-400"
      )}
    >
      <span className={included ? "text-emerald-500" : "text-gray-300"}>
        {included ? "✓" : "✗"}
      </span>
      {label}
    </span>
  );
}
