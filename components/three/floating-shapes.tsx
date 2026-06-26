"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Mesh } from "three";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/* ──────────────────────────────────────────────────────────────
 * TechShapes — Floating 3D models representing backend technology
 * - Database (stacked cylinders)
 * - Server Rack (box with led slots)
 * - Cloud (overlapping spheres)
 * - Microchip (flat box with pins)
 * - API Node (spheres connected by cylinder)
 * ────────────────────────────────────────────────────────────── */

const COLORS = ["#60A5FA", "#818CF8", "#34D399", "#F472B6", "#FBBF24"];

const shapes = [
  { type: "database" as const, scale: 0.6, speed: 0.3, orbitRadius: 2.5, phase: 0 },
  { type: "server" as const, scale: 0.7, speed: 0.2, orbitRadius: 3.0, phase: 1.2 },
  { type: "cloud" as const, scale: 0.5, speed: 0.35, orbitRadius: 2.0, phase: 2.5 },
  { type: "chip" as const, scale: 0.8, speed: 0.25, orbitRadius: 3.5, phase: 0.8 },
  { type: "node" as const, scale: 0.6, speed: 0.4, orbitRadius: 2.8, phase: 1.9 },
];

function SharedMaterial({ color, scrollProgress }: { color: string; scrollProgress: number }) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={0.4}
      roughness={0.15}
      transmission={0.8}
      thickness={1.5}
      ior={1.5}
      transparent
      opacity={0.85 + scrollProgress * 0.15}
    />
  );
}

// 1. Database (Stacked Cylinders)
function DatabaseShape({ color, scrollProgress }: any) {
  return (
    <group>
      {[-0.4, 0, 0.4].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.3, 32]} />
          <SharedMaterial color={color} scrollProgress={scrollProgress} />
        </mesh>
      ))}
    </group>
  );
}

// 2. Server (Box with slots)
function ServerShape({ color, scrollProgress }: any) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.7, 1.2, 0.7]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      {/* LED indicators */}
      {[-0.3, 0, 0.3].map((y, i) => (
        <mesh key={i} position={[0.36, y, 0.2]}>
          <boxGeometry args={[0.02, 0.05, 0.15]} />
          <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

// 3. Cloud
function CloudShape({ color, scrollProgress }: any) {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[-0.35, -0.1, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[0.35, -0.15, 0.1]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[0.15, -0.15, -0.2]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
    </group>
  );
}

// 4. Microchip
function ChipShape({ color, scrollProgress }: any) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.8, 0.1, 0.8]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.5, 0.05, 0.5]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
    </group>
  );
}

// 5. API Node
function NodeShape({ color, scrollProgress }: any) {
  return (
    <group>
      <mesh position={[-0.4, 0, 0]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[0.4, 0.3, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      <mesh position={[0.4, -0.3, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <SharedMaterial color={color} scrollProgress={scrollProgress} />
      </mesh>
      {/* Connections */}
      <mesh position={[0, 0.15, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.03, 0.03, 0.9]} />
        <meshStandardMaterial color={color} opacity={0.5} transparent />
      </mesh>
      <mesh position={[0, -0.15, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.03, 0.03, 0.9]} />
        <meshStandardMaterial color={color} opacity={0.5} transparent />
      </mesh>
    </group>
  );
}

function Shape({
  config,
  index,
  scrollProgress,
}: {
  config: (typeof shapes)[number];
  index: number;
  scrollProgress: number;
}) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const speed = config.speed * (1 + scrollProgress * 0.5);
    const angle = t * speed + config.phase;
    const x = Math.cos(angle) * config.orbitRadius;
    const z = Math.sin(angle) * config.orbitRadius;
    const y = Math.sin(angle * 0.7) * 1.2;
    groupRef.current.position.set(x, y, z);
    
    // Smooth natural rotation
    groupRef.current.rotation.x = t * speed * 0.5;
    groupRef.current.rotation.y = t * speed * 0.8;
    
    const scale = config.scale * (1 + scrollProgress * 0.6);
    groupRef.current.scale.setScalar(scale);
  });

  const color = COLORS[index % COLORS.length];
  const props = { color, scrollProgress };

  return (
    <group ref={groupRef}>
      {config.type === "database" && <DatabaseShape {...props} />}
      {config.type === "server" && <ServerShape {...props} />}
      {config.type === "cloud" && <CloudShape {...props} />}
      {config.type === "chip" && <ChipShape {...props} />}
      {config.type === "node" && <NodeShape {...props} />}
    </group>
  );
}

export function FloatingShapes() {
  const scrollProgress = useScrollProgress();

  return (
    <group>
      {shapes.map((config, i) => (
        <Shape
          key={config.type}
          config={config}
          index={i}
          scrollProgress={scrollProgress}
        />
      ))}
    </group>
  );
}
