"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

/* ──────────────────────────────────────────────────────────────
 * PageTransition — wraps page content with fade/slide animation
 *
 * PRD FR-05.5: Smooth route transitions, fade/slide patterns.
 * Uses AnimatePresence to animate between route changes.
 * ────────────────────────────────────────────────────────────── */

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
