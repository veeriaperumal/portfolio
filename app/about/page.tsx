import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, skillGroups, education, openSource } from "@/lib/constants";
import { personSchema, combineSchemas } from "@/lib/schema";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description: `${siteConfig.name} — ${siteConfig.role} based in Chennai. 7 production systems with Django, FastAPI, PostgreSQL, AWS.`,
  alternates: { canonical: "/about" },
};

const aboutSchema = combineSchemas([
  personSchema({
    description: `${siteConfig.name} is a ${siteConfig.role} based in ${siteConfig.location}. Built 7 production systems with Django, FastAPI, PostgreSQL, Celery, and AWS.`,
  }) as unknown as Record<string, unknown>,
]);

const skillBgColors: Record<string, string> = {
  Backend: "from-blue-500 to-blue-600",
  Database: "from-emerald-500 to-emerald-600",
  "Cloud & Infra": "from-amber-500 to-orange-600",
  Architecture: "from-purple-500 to-purple-600",
  Tools: "from-zinc-500 to-zinc-600",
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12">
        <aside className="space-y-4">
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl p-6 text-white">
            <div className="font-serif text-xl font-bold tracking-tight mb-1">{siteConfig.name}</div>
            <div className="text-sm text-blue-100">{siteConfig.role}</div>
            <div className="mt-4 pt-4 border-t border-white/20 space-y-2 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <svg className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {siteConfig.location}
              </div>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">Find Me</h3>
            <div className="space-y-2">
              {[
                { label: "GitHub", href: siteConfig.github, color: "hover:text-zinc-900" },
                { label: "LinkedIn", href: siteConfig.linkedin, color: "hover:text-blue-600" },
                { label: "Upwork", href: siteConfig.upwork, color: "hover:text-green-600" },
              ].map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-sm text-zinc-500 ${link.color} transition-colors`}>
                  <span className="size-7 rounded-md bg-zinc-100 flex items-center justify-center text-xs">↗</span>
                  {link.label}
                </a>
              ))}
              <Link href="/contact"
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors mt-3 pt-3 border-t border-zinc-100">
                <span className="size-7 rounded-md bg-blue-100 flex items-center justify-center text-xs">✉</span>
                Send a message
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-amber-600 mb-2">Open Source</h3>
            <p className="text-sm text-amber-800 font-medium">Django Architect</p>
            <p className="text-xs text-amber-600 mt-1">Production scaffolding for Django projects. In development.</p>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-blue-600 hover:text-blue-700 font-mono">
              View on GitHub →
            </a>
          </div>
        </aside>

        <div>
          <section className="mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-2">About</p>
            <h1 className="font-serif text-3xl font-bold text-zinc-900 leading-tight tracking-tight mb-5">
              Backend Engineer · Chennai
            </h1>
            <div className="bg-white border border-zinc-200 rounded-xl p-6 border-l-4 border-l-blue-500">
              <div className="text-sm text-zinc-600 leading-relaxed space-y-3">
                <p>
                  I&apos;m a backend engineer based in Chennai, India. I&apos;ve been building
                  production systems for about 2 years now — Django, FastAPI, PostgreSQL, AWS.
                  The thing I do best is take a project from &quot;works on my machine&quot; to
                  &quot;running in production with real users.&quot;
                </p>
                <p>
                  At <strong className="text-zinc-900">GLOUP</strong> (freelance, current), I built the
                  entire backend for a salon booking platform — handles 300+ bookings a day.
                  The hard part was making sure two customers don&apos;t book the same slot.
                  Solved it with PostgreSQL row-level locking. Stack: Django, Celery, Redis, AWS.
                </p>
                <p>
                  Before that, <strong className="text-zinc-900">THIRAN360AI</strong> — a government-certified
                  EdTech platform. Django Ninja APIs, Razorpay integration, FCM push notifications,
                  an exam engine with auto-grading. Served thousands of students across Tamil Nadu.
                </p>
                <p>
                  I&apos;ve also built <strong className="text-zinc-900">4 frontend websites</strong> for
                  clients (OG Holidays, MGM Dry Fruits, Edvel International, Fruits &amp; Nuts) —
                  all live. And I&apos;m working on <strong className="text-zinc-900">Django Architect</strong>,
                  an open-source package that scaffolds production-ready Django projects.
                </p>
                <p>
                  Currently looking for remote backend roles and taking freelance Django/FastAPI
                  projects. Based in Chennai, available worldwide.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <div className="bg-white border border-zinc-200 rounded-xl p-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">Experience</h2>
              <ExperienceTimeline />
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-xl font-semibold text-zinc-900 mb-4">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillGroups.map((group) => (
                <div key={group.title} className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
                  <div className={`h-1.5 bg-gradient-to-r ${skillBgColors[group.title] || "from-zinc-400 to-zinc-500"}`} />
                  <div className="p-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">{group.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span key={skill} className="px-2 py-1 bg-zinc-100 text-zinc-700 rounded-md text-xs font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-xl font-semibold text-zinc-900 mb-4">Education</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {education.map((edu) => (
                <div key={edu.degree} className="bg-white border border-zinc-200 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-zinc-900">{edu.degree}</h3>
                  <p className="text-sm text-zinc-500 mt-0.5">{edu.school}</p>
                  <span className="inline-block mt-2 text-xs font-mono text-zinc-400">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-zinc-900 mb-4">Open Source</h2>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">Django Architect</h3>
                  <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                    A Django package that sets up production-ready project structure — DDD patterns,
                    Celery config, Docker setup, CI/CD templates. The kind of boilerplate I wish
                    I had when starting GLOUP.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-mono px-2 py-1 bg-amber-200 text-amber-800 rounded-md">
                  In Development
                </span>
              </div>
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-blue-600 hover:text-blue-700 font-mono">
                View on GitHub →
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
