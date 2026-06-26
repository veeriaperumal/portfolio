"use client";

import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────
 * LivePill — a green pill badge with animated dot for live URLs
 * Usage: <LivePill href="https://..." />
 * ────────────────────────────────────────────────────────────── */

interface LivePillProps {
  href: string;
  label?: string;
  className?: string;
}

export function LivePill({ href, label, className }: LivePillProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs",
        "text-emerald-700 border border-emerald-200 bg-emerald-50",
        "px-3 py-1.5 rounded-full",
        "hover:bg-emerald-100 transition-colors",
        className
      )}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      {label || href.replace(/^https?:\/\//, "")}
    </a>
  );
}
