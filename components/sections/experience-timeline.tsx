"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/constants";

const typeColors: Record<string, { dot: string; line: string; badge: string; grad: string }> = {
  fulltime: { dot: "bg-blue-500", line: "bg-blue-200", badge: "bg-blue-100 text-blue-700", grad: "from-blue-400 to-blue-600" },
  freelance: { dot: "bg-emerald-500", line: "bg-emerald-200", badge: "bg-emerald-100 text-emerald-700", grad: "from-emerald-400 to-emerald-600" },
};

export function ExperienceTimeline() {
  return (
    <div className="relative">
      <div className="absolute left-[23px] top-2 bottom-2 w-0.5 bg-zinc-200" aria-hidden="true" />
      <div className="space-y-6">
        {experiences.map((item, i) => {
          const colors = typeColors[item.type] || typeColors.fulltime;
          return (
            <motion.div
              key={item.company}
              className="relative pl-14"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
            >
              <div className={`absolute left-2.5 top-1 size-[42px] rounded-xl bg-gradient-to-br ${colors.grad} flex items-center justify-center text-white text-sm font-bold z-10 shadow-md`}>
                {item.company.charAt(0)}
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-0.5 block">
                {item.period}
              </span>
              <h3 className="font-serif text-base font-semibold text-zinc-900">
                {item.role}
              </h3>
              <p className="text-sm text-zinc-500">{item.company} · {item.location}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
