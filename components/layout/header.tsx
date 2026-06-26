"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/case-studies", label: "Projects" },
  { href: "/resume", label: "Resume" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/50 backdrop-blur-md border-b border-white/5">
      <div className="w-full px-6 lg:px-16 xl:px-24 flex items-center justify-between h-20">
        <Link href="/" className="text-xl font-serif font-bold text-white tracking-tight">
          {siteConfig.name.split(" ")[0]}
          <span className="text-purple-500">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1.5 border border-white/10 backdrop-blur-md">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-5 py-2 text-sm rounded-full transition-all duration-300",
                  active
                    ? "bg-white/10 text-white font-medium shadow-sm"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-zinc-200 transition-colors"
          >
            Let's Talk
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden size-12 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors bg-white/5 border border-white/10"
          aria-label="Toggle menu"
        >
          <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-surface/95 px-6 pb-6 pt-4 space-y-2 backdrop-blur-xl absolute w-full">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-3.5 text-base rounded-xl transition-colors",
                  active ? "bg-white/10 text-white font-medium" : "text-zinc-400 hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block mt-4 px-4 py-3.5 text-base font-semibold text-black bg-white hover:bg-zinc-200 rounded-xl transition-colors text-center"
          >
            Let's Talk
          </Link>
        </div>
      )}
    </header>
  );
}
