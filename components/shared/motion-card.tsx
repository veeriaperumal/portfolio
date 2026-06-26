"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* ──────────────────────────────────────────────────────────────
 * MotionCard — wrappable motion div with hover lift + tap
 *
 * PRD FR-05.6: Micro-interactions — card lift effects,
 * subtle transform/opacity transitions on interactive elements.
 * ────────────────────────────────────────────────────────────── */

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}

export function MotionCard({ children, className, as = "div" }: MotionCardProps) {
  const Component = motion.create(as);

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(0,0,0,0.08)" }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </Component>
  );
}
