"use client";

import dynamic from "next/dynamic";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { useIntersectionMount } from "@/hooks/use-intersection-mount";
import { useEffect, useRef } from "react";

/* ──────────────────────────────────────────────────────────────
 * Hero3D — orchestrates 3D scene loading with progressive enhancement
 *
 * PRD Requirements:
 * - FR-05.1: 3D floating geometric shapes in hero background
 * - FR-05.2: Particle system responding to mouse movement
 * - FR-05.3: Scroll-triggered 3D state changes
 * - FR-05.4: Graceful degradation on low-end devices
 * - NFR-02.1: Dynamic import with SSR disabled
 * - NFR-02.3: 3D scene only mounts when visible
 * - NFR-02.4: Bundle splitting (three.js loaded only on this page)
 * ────────────────────────────────────────────────────────────── */

/* Dynamic import — three.js (~1MB) only loads client-side, only on this page */
const ThreeScene = dynamic(
  () => import("@/components/three/three-scene").then((mod) => mod.ThreeScene),
  {
    ssr: false,
    loading: () => null,
  }
);

export function Hero3D() {
  const webglSupported = useWebGLSupport();
  const { ref, isVisible } = useIntersectionMount({ threshold: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Draw 2D gradient fallback when WebGL unsupported or scene not yet visible */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const draw = () => {
      canvas.width = canvas.clientWidth * 2;
      canvas.height = canvas.clientHeight * 2;
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.7
      );
      gradient.addColorStop(0, "rgba(139, 92, 246, 0.25)");
      gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.15)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  const show3D = webglSupported && isVisible;

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
      {/* 2D gradient fallback (always visible, as base layer) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* 3D scene — only mounts when WebGL is supported AND viewport is visible */}
      {show3D && (
        <div className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <ThreeScene />
        </div>
      )}
    </div>
  );
}
