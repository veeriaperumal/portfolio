"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { KpiStat } from "@/types";

/* ──────────────────────────────────────────────────────────────
 * StatsSection — animated counter KPI bar
 * Animates from 0 to target value on scroll entry.
 * Usage: <StatsSection stats={kpiStats} />
 * ────────────────────────────────────────────────────────────── */

interface StatsSectionProps {
  stats: KpiStat[];
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    /* Parse numeric portion of the value string */
    const num = parseInt(value.replace(/,/g, ""), 10);
    if (isNaN(num)) {
      setDisplayed(value);
      return;
    }

    /* Animate from 0 to the target number */
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(num / 60);
    const interval = setInterval(() => {
      start += step;
      if (start >= num) {
        setDisplayed(value);
        clearInterval(interval);
      } else {
        setDisplayed(start.toLocaleString());
      }
    }, duration / 60);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="flex flex-col gap-1">
      <motion.span
        className="font-serif text-3xl font-semibold text-gray-50 leading-none"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {displayed}
      </motion.span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
        {label}
      </span>
    </div>
  );
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <div className="flex gap-10 md:gap-12 flex-wrap border-t border-gray-800 pt-7">
      {stats.map((stat) => (
        <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
      ))}
    </div>
  );
}
