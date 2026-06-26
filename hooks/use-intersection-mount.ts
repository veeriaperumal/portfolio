"use client";

import { useEffect, useRef, useState } from "react";

/* ──────────────────────────────────────────────────────────────
 * useIntersectionMount — only renders children when visible
 *
 * PRD NFR-02.3: 3D scene only mounts when the hero is in viewport.
 * Uses IntersectionObserver. The scene starts rendering only
 * after the element is scrolled into view.
 * ────────────────────────────────────────────────────────────── */

export function useIntersectionMount(options?: IntersectionObserverInit): {
  ref: React.RefObject<HTMLDivElement | null>;
  isVisible: boolean;
} {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, isVisible };
}
