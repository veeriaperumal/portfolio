import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/constants";
import * as motion from "framer-motion/client";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: `Get in touch with ${siteConfig.name}, a ${siteConfig.role} based in ${siteConfig.location}. Available for freelance and full-time roles.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="w-full relative z-10">
      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <section className="mb-10">
              <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-3">Contact</p>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-5">
                Let&apos;s Build <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Something</span>
              </h1>
              <p className="text-zinc-400 max-w-lg leading-relaxed text-lg">
                Available for freelance Django/FastAPI projects and remote backend roles.
                Drop a message and I&apos;ll get back within 24 hours.
              </p>
            </section>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md">
              <ContactForm />
            </div>
          </motion.div>

          <motion.aside 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-4">Contact Info</h2>
              <a href={`mailto:${siteConfig.email}`} className="block text-lg text-white hover:text-blue-300 font-medium transition-colors">
                {siteConfig.email}
              </a>
              <p className="text-base text-blue-200 mt-4">{siteConfig.location}</p>
              <p className="text-xs font-mono uppercase tracking-widest text-blue-400/70 mt-2">Available for remote work</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6">Profiles</h2>
              <div className="space-y-4">
                {[
                  { label: "GitHub", href: siteConfig.github },
                  { label: "LinkedIn", href: siteConfig.linkedin },
                  { label: "Upwork", href: siteConfig.upwork },
                ].map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 text-base text-zinc-400 hover:text-white transition-colors group">
                    <span className="size-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:border-purple-500/30 transition-all font-mono text-zinc-500 group-hover:text-purple-400">
                      ↗
                    </span>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
