import type { Metadata } from "next";
import { siteConfig, skillGroups, experiences, education, openSource } from "@/lib/constants";
import { PrintButton } from "@/components/shared/print-button";

export const metadata: Metadata = {
  title: `Resume — ${siteConfig.name}`,
  description: `Resume of ${siteConfig.name}, a ${siteConfig.role} based in ${siteConfig.location}. Django, FastAPI, PostgreSQL, Redis, Celery, AWS.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <div className="mb-6 flex justify-between items-start">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono">
          <a href={`mailto:${siteConfig.email}`} className="text-blue-600 hover:text-blue-700">{siteConfig.email}</a>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-500">{siteConfig.location}</span>
          <span className="text-zinc-300">·</span>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">GitHub</a>
          <span className="text-zinc-300">·</span>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">LinkedIn</a>
        </div>
        <PrintButton />
      </div>

      <section className="mb-8">
        <h1 className="font-serif text-4xl font-bold text-zinc-900 tracking-tight mb-2">{siteConfig.name}</h1>
        <p className="text-sm text-zinc-600 max-w-2xl leading-relaxed">
          {siteConfig.role} with 2+ years shipping production-grade backend systems. Django, FastAPI,
          PostgreSQL, AWS. 7 production systems, 3,000+ users.
        </p>
      </section>

      <hr className="border-zinc-200 mb-6" />

      <section className="mb-8">
        <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="text-sm">
              <span className="font-semibold text-zinc-900">{group.title}: </span>
              <span className="text-zinc-600">{group.skills.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-zinc-200 mb-6" />

      <section className="mb-8">
        <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-4">Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-zinc-900 text-sm">{exp.role} — {exp.company}</h3>
                  <span className="text-xs font-mono text-zinc-400">{exp.period} · {exp.location} · {exp.type === "freelance" ? "Freelance" : "Full-Time"}</span>
                </div>
              </div>
              <ul className="space-y-1">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="text-sm text-zinc-600 leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-2 text-zinc-300">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {exp.tech.map((t) => (
                  <span key={t} className="text-[11px] text-zinc-500 font-mono bg-zinc-100 px-2 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-zinc-200 mb-6" />

      <section className="mb-8">
        <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">Education</h2>
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.degree}>
              <h3 className="text-sm font-semibold text-zinc-900">{edu.degree}</h3>
              <p className="text-sm text-zinc-600">{edu.school} · <span className="text-zinc-400">{edu.period}</span></p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-zinc-200 mb-6" />

      <section>
        <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">Open Source</h2>
        {openSource.map((project) => (
          <div key={project.name}>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-zinc-900">{project.name}</h3>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{project.status}</span>
            </div>
            <p className="text-sm text-zinc-600 mt-1">{project.description}</p>
          </div>
        ))}
      </section>

      <style>{`
        @media print {
          @page { margin: 0.5in; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          header, footer { display: none !important; }
        }
      `}</style>
    </div>
  );
}
