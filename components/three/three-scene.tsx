"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { ParticleField } from "@/components/three/particle-field";
import { AdaptiveDpr } from "@/components/three/adaptive-dpr";

/* ──────────────────────────────────────────────────────────────
 * ThreeScene — full R3F canvas with shapes, particles, lighting
 *
 * This is the component that gets dynamically imported with ssr:false
 * so the ~1MB three.js bundle only loads client-side.
 *
 * PRD FR-05.1, FR-05.2, FR-05.3, NFR-02.1, NFR-02.2
 * ────────────────────────────────────────────────────────────── */

import { Environment } from "@react-three/drei";

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -3, 2]} intensity={0.4} color="#6366F1" />
      <Environment preset="city" />
      <ParticleField />
      <AdaptiveDpr />
    </>
  );
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="size-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[0.75, 1.5]}
      gl={{ antialias: false, alpha: true }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
