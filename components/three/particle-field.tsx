"use client";

import { useRef, useMemo, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Points, BufferGeometry, Float32BufferAttribute, AdditiveBlending } from "three";

/* ──────────────────────────────────────────────────────────────
 * ParticleField — mouse-following particle system
 *
 * PRD FR-05.2:
 * - 1000 particles rendered as Points with BufferGeometry
 * - Reacts to mouse movement (particles drift toward cursor)
 * - Subtle ambient floating motion
 * ────────────────────────────────────────────────────────────── */

const PARTICLE_COUNT = 1000;

export function ParticleField() {
  const pointsRef = useRef<Points>(null);
  const { pointer } = useThree();

  /* Generate initial positions and velocities */
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
      vel[i * 3] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.005;
    }
    return { positions: pos, velocities: vel };
  }, []);

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] += velocities[i3] + (pointer.x * 2 - pos[i3]) * 0.0005;
      pos[i3 + 1] += velocities[i3 + 1] + (pointer.y * 2 - pos[i3 + 1]) * 0.0005;
      pos[i3 + 2] += velocities[i3 + 2];
      if (Math.abs(pos[i3]) > 8) velocities[i3] *= -1;
      if (Math.abs(pos[i3 + 1]) > 5) velocities[i3 + 1] *= -1;
      if (Math.abs(pos[i3 + 2]) > 8) velocities[i3 + 2] *= -1;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#60A5FA"
        transparent
        opacity={0.6}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
