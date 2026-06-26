import type { Metadata } from "next";
import { CaseStudyShell, type Tab } from "@/components/layout/tab-nav";
import { caseStudies } from "@/lib/data/case-studies";
import * as motion from "framer-motion/client";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Production systems built by Veeriaperumal K — detailed case studies. GLOUP, Glorious Art Creations, CodingBoss, and client websites.",
  alternates: { canonical: "/case-studies" },
};

const tabs: Tab[] = caseStudies.map((s) => ({
  id: s.id,
  label:
    s.id === "gloup"
      ? "GLOUP · Salon Booking"
      : s.id === "aari"
        ? "Glorious Art · EdTech"
        : s.id === "coding"
          ? "CodingBoss · API"
          : "Frontend Projects (4)",
}));

export default function CaseStudiesPage() {
  return (
    <div className="w-full">
      <section className="w-full px-6 lg:px-16 xl:px-24 pt-20 md:pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-4">Case Studies</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Systems I Built <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">That Are Live.</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Every project here is in active production. Architecture decisions, engineering challenges,
            and measurable results — all fully documented.
          </p>
        </motion.div>
      </section>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <CaseStudyShell tabs={tabs} studies={caseStudies} />
      </motion.div>
    </div>
  );
}
