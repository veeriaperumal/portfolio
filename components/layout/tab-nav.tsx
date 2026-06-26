"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types";
import { CaseStudyPanel } from "@/components/case-studies/case-study-panel";
import * as motion from "framer-motion/client";

export interface Tab {
  id: string;
  label: string;
}

interface CaseStudyShellProps {
  tabs: Tab[];
  studies: CaseStudy[];
}

export function CaseStudyShell({ tabs, studies }: CaseStudyShellProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "");

  const handleTabClick = useCallback((id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const activeStudy = studies.find((s) => s.id === activeTab);

  return (
    <div className="w-full">
      <nav
        className="sticky top-16 z-40 bg-surface/80 backdrop-blur-md border-y border-white/10"
        role="tablist"
        aria-label="Case studies"
      >
        <div className="w-full px-6 lg:px-16 xl:px-24 flex overflow-x-auto scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => handleTabClick(tab.id)}
              className={cn(
                "px-6 py-4 text-xs font-mono uppercase tracking-widest whitespace-nowrap",
                "border-b-2 transition-all cursor-pointer bg-transparent",
                activeTab === tab.id
                  ? "text-purple-400 border-purple-500 font-semibold"
                  : "text-zinc-500 border-transparent hover:text-zinc-300 hover:border-white/20"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="w-full relative">
        {activeStudy && (
          <motion.div
            key={activeStudy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CaseStudyPanel study={activeStudy} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
