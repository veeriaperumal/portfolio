import Link from "next/link";
import { siteConfig, kpiStats } from "@/lib/constants";
import { caseStudies } from "@/lib/data/case-studies";
import { Hero3D } from "@/components/sections/hero-3d";
import * as motion from "framer-motion/client";

export default function HomePage() {
  const featured = caseStudies.slice(0, 3);

  return (
    <>
      <div className="relative min-h-[85vh] flex items-center overflow-hidden">
        <Hero3D />
        
        <div className="relative z-10 w-full">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 md:py-20">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-300 text-xs font-mono mb-6 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-purple-400 animate-pulse" />
                Veeriaperumal K — Backend Engineer
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
                Backend Engineer specializing in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Python, Django & FastAPI.</span>
              </h1>
              <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10">
                Backend engineer with two-plus years of hands-on experience designing and shipping production systems for e-learning, marketplace, and business platforms. Comfortable owning the full backend lifecycle — from API design and database modelling through payment integration, async task pipelines, and cloud deployment. Particularly drawn to clean architecture, practical scalability, and keeping production systems reliable under real load.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/case-studies"
                  className="px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
                >
                  View Case Studies →
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-white/5 border border-white/10 text-white text-sm font-semibold rounded-xl hover:bg-white/10 transition-all hover:-translate-y-0.5 backdrop-blur-sm"
                >
                  Contact Me
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/5 pt-8"
            >
              {kpiStats.map((stat, idx) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                >
                  <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-serif text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 leading-relaxed">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Case Studies Section - Integrated background instead of disjointed block */}
      <section className="relative z-10 border-t border-white/5 bg-surface/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <p className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-3">Case Studies</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight">
                Production Systems
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Link
                href="/case-studies"
                className="hidden md:inline-flex text-sm text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                View all case studies →
              </Link>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((study, i) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex"
              >
                <Link
                  href="/case-studies"
                  className="group flex flex-col w-full bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-50 group-hover:opacity-100 transition-opacity" />
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-3">
                      {study.client}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-6 flex-grow">
                      {study.lead}
                    </p>
                    <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 mt-auto">
                      {study.tags.slice(0, 3).map((tag) => (
                        <span key={tag.label} className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-white/5 px-2 py-1 rounded">
                          {tag.label}
                        </span>
                      ))}
                      {study.tags.length > 3 && (
                        <span className="text-[10px] font-mono text-zinc-500 px-1 py-1">+{study.tags.length - 3}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <Link
            href="/case-studies"
            className="mt-8 md:hidden inline-flex text-sm text-purple-400 font-medium"
          >
            View all projects →
          </Link>
        </div>
      </section>

      {/* CTA Section - Seamlessly integrated */}
      <section className="relative z-10 border-t border-white/5 bg-surface pb-16 pt-16 md:pb-24 md:pt-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Available for new opportunities.
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-8 text-base md:text-lg">
              Currently seeking full-time Backend Engineer roles and taking on select freelance Django/FastAPI projects via Upwork. Based in Chennai, India.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-6 py-3 bg-white text-black text-sm font-semibold rounded-xl hover:bg-zinc-200 transition-all hover:-translate-y-0.5"
              >
                Hire Me on Upwork
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/5 border border-white/10 text-white text-sm font-semibold rounded-xl hover:bg-white/10 transition-all hover:-translate-y-0.5 backdrop-blur-sm"
              >
                GitHub Profile
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
