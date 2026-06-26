"use client";

import { useState, useEffect } from "react";

/* ──────────────────────────────────────────────────────────────
 * useWebGLSupport — detects whether the browser supports WebGL
 *
 * PRD FR-05.4: Graceful degradation — if WebGL is unavailable,
 * render a static gradient fallback instead of the 3D scene.
 * ────────────────────────────────────────────────────────────── */

export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") ||
        (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
