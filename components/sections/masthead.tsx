import { siteConfig, kpiStats } from "@/lib/constants";
import { StatsSection } from "@/components/sections/stats-section";

/* ──────────────────────────────────────────────────────────────
 * Masthead — hero section with name, tagline, and KPI stats
 *
 * The 3D animation canvas is loaded separately via Hero3D (below)
 * to keep this a Server Component for SEO.
 * ────────────────────────────────────────────────────────────── */

export function Masthead() {
  return (
    <header className="bg-gray-950 px-6 md:px-12 py-14 md:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Byline */}
        <div className="font-mono text-xs uppercase tracking-widest text-gray-600 mb-5 flex gap-6 flex-wrap">
          <span className="text-gray-500">
            {siteConfig.name} · {siteConfig.role}
          </span>
          <span className="text-gray-600">{siteConfig.location}</span>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-300 transition-colors"
          >
            {siteConfig.github.replace("https://", "")}
          </a>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gray-50 leading-[1.0] tracking-tight mb-4">
          Systems I Built<br />
          That Are <em className="italic font-light text-blue-300 not-italic">Live Today.</em>
        </h1>

        {/* Description */}
        <p className="text-base text-gray-400 max-w-lg leading-relaxed mb-9">
          Three backend systems in active production — serving real bookings, real students,
          and real users daily. Every number below is accurate and verifiable.
        </p>

        {/* KPI Stats with animated counters */}
        <StatsSection stats={kpiStats} />
      </div>
    </header>
  );
}
