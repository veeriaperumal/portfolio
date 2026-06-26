"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

/* ──────────────────────────────────────────────────────────────
 * AdaptiveDpr — monitors FPS and adjusts DPR to maintain 60fps
 *
 * PRD NFR-02.2:
 * - Monitors frames per second
 * - If FPS drops below 45, reduce DPR (floor 0.75)
 * - If FPS recovers above 55, raise DPR back up (max 1.5)
 * - Attaches to the R3F canvas via useThree
 * ────────────────────────────────────────────────────────────── */

export function AdaptiveDpr() {
  const { gl } = useThree();

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let currentDpr = gl.getPixelRatio();
    let animationId: number;

    const check = () => {
      frameCount++;
      const now = performance.now();
      const elapsed = now - lastTime;
      if (elapsed >= 1000) {
        const fps = (frameCount * 1000) / elapsed;
        if (fps < 45 && currentDpr > 0.75) {
          currentDpr = Math.max(0.75, currentDpr - 0.25);
          gl.setPixelRatio(currentDpr);
        } else if (fps > 55 && currentDpr < 1.5) {
          currentDpr = Math.min(1.5, currentDpr + 0.25);
          gl.setPixelRatio(currentDpr);
        }
        frameCount = 0;
        lastTime = now;
      }
      animationId = requestAnimationFrame(check);
    };
    animationId = requestAnimationFrame(check);
    return () => cancelAnimationFrame(animationId);
  }, [gl]);

  return null;
}
