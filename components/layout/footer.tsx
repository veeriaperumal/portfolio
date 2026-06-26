import Link from "next/link";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 relative z-10">
      <div className="w-full px-6 lg:px-16 xl:px-24 py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-serif font-bold text-white tracking-tight">
              {siteConfig.name.split(" ")[0]}<span className="text-purple-500">.</span>
            </Link>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed max-w-sm">
              {siteConfig.role} building production-grade backend systems with Django, FastAPI, and AWS.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-600 mb-6">Pages</h3>
            <div className="space-y-4">
              {["Home", "About", "Work", "Projects", "Resume"].map((label) => {
                const href = label === "Home" ? "/" : label === "Projects" ? "/case-studies" : `/${label.toLowerCase()}`;
                return (
                  <Link key={label} href={href} className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-600 mb-6">Connect</h3>
            <div className="space-y-4">
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"
                className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                GitHub
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"
                className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                LinkedIn
              </a>
              <a href={siteConfig.upwork} target="_blank" rel="noopener noreferrer"
                className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Upwork
              </a>
              <Link href="/contact" className="block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-600 mb-6">Contact</h3>
            <div className="space-y-4 text-sm font-medium text-zinc-400">
              <a href={`mailto:${siteConfig.email}`} className="block hover:text-white transition-colors">
                {siteConfig.email}
              </a>
              <p>{siteConfig.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="font-mono tracking-widest uppercase">Built with Next.js · Three.js</p>
        </div>
      </div>
    </footer>
  );
}
