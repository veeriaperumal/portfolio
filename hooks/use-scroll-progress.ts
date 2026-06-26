"use client";

import { useState, useEffect } from "react";

/* ──────────────────────────────────────────────────────────────
 * useScrollProgress — tracks page scroll as 0→1 progress
 *
 * PRD FR-05.3: 3D scene responds to scroll position.
 * Returns a value between 0 (top) and 1 (bottom of page).
 * ────────────────────────────────────────────────────────────── */

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}
