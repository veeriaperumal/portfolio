import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/* ── Merge Tailwind classes with conflict resolution ── */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* ── Format a date string for display ── */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
}

/* ── Generate a unique ID (for component keys) ── */
export function uid(): string {
  return Math.random().toString(36).substring(2, 9);
}
