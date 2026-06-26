import type { Metadata } from "next";
import { experiences } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Work Experience",
  description: "Professional experience of Veeriaperumal K — GLOUP freelance and THIRAN360AI junior backend engineer.",
  alternates: { canonical: "/work" },
};

const typeStyles = {
  freelance: { badge: "bg-emerald-100 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  fulltime: { badge: "bg-blue-100 text-blue-700 border-blue-200", dot: "bg-blue-500" },
};

const humanHighlights: Record<string, string[]> = {
  "GLOUP": [
    "Built the entire backend from scratch for a salon booking platform. Handles 300+ bookings/day now.",
    "Concurrent booking was the hardest part — two customers picking the same slot. Solved with PostgreSQL row-level locking. No double-bookings since launch.",
    "Celery pipelines handle push notifications, email confirmations, and PDF invoices. Request-response stays under 200ms.",
    "Multi-tenant system — each salon partner gets their own services, staff schedules, and booking config. All under one API.",
    "Deployed on AWS EC2 with Nginx + Gunicorn. S3 for media, CloudFront CDN. Prometheus + Grafana + Loki for monitoring.",
  ],
  "THIRAN360AI": [
    "Worked on a government-certified EdTech platform. Students across Tamil Nadu used this for courses and exams.",
    "Built REST APIs with Django Ninja — automatic OpenAPI docs, request validation, type-safe endpoints. Made frontend integration painless.",
    "Integrated Razorpay for course purchases and subscriptions. Webhook-based fulfillment so payments and access stay in sync.",
    "Designed the exam engine — timed tests, auto-grading, result computation, certificate generation. Handled thousands of concurrent submissions.",
    "Managed PostgreSQL schemas with millions of rows. Optimized queries that were taking seconds down to milliseconds.",
  ],
};

export default function WorkPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <section className="mb-10">
        <p className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-2">Experience</p>
        <h1 className="font-serif text-3xl font-bold text-zinc-900 leading-tight tracking-tight mb-3">
          Where I&apos;ve Built
        </h1>
        <p className="text-zinc-500 max-w-xl leading-relaxed">
          2+ years shipping production backend systems. Freelance and full-time.
        </p>
      </section>

      <div className="space-y-6">
        {experiences.map((exp, i) => {
          const styles = typeStyles[exp.type];
          const highlights = humanHighlights[exp.company] || exp.highlights;
          return (
            <div key={exp.company} className="bg-white border border-zinc-200 rounded-xl overflow-hidden card-hover">
              <div className={`h-1.5 bg-gradient-to-r ${exp.type === "freelance" ? "from-emerald-400 to-emerald-600" : "from-blue-400 to-blue-600"}`} />
              <div className="p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <span className={`inline-block text-xs font-mono px-2.5 py-0.5 rounded-md border ${styles.badge} mb-2`}>
                      {exp.type === "freelance" ? "Freelance" : "Full-Time"}
                    </span>
                    <h2 className="font-serif text-lg font-semibold text-zinc-900">
                      {exp.role}
                    </h2>
                    <p className="text-blue-600 font-medium text-sm mt-0.5">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-zinc-400">{exp.period}</div>
                    <div className="text-xs text-zinc-400">{exp.location}</div>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-4">
                  {highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm text-zinc-600 leading-relaxed">
                      <span className={`mt-1 size-1.5 rounded-full shrink-0 ${styles.dot}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-zinc-100">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-zinc-100 text-zinc-700 rounded-md text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
