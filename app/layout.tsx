import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";
import { personSchema, websiteSchema, faqSchema, combineSchemas } from "@/lib/schema";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@/components/analytics";
import { PageTransition } from "@/components/layout/page-transition";
import "./globals.css";

/* ==============================================================
 * Root Layout — wraps all pages with header, footer, fonts, SEO
 *
 * SEO strategy (from PRD):
 * - Unique title/description per page via generateMetadata
 * - JSON-LD schema for Person + WebSite + FAQPage in one @graph
 * - Fonts via next/font/google with display:swap for zero CLS
 * - Server Component: all SEO-critical content in initial HTML
 *
 * Animations:
 * - FR-05.5: Page transitions via Framer Motion AnimatePresence
 *
 * Observability:
 * - NFR-02.8: Analytics loaded via requestIdleCallback
 * ============================================================== */

export const metadata: Metadata = {
  title: {
    default: `Portfolio — ${siteConfig.name} · ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: `${siteConfig.name} is a ${siteConfig.role} based in ${siteConfig.location}. Specializing in Django, Django Ninja, FastAPI, PostgreSQL, Redis, Celery, and AWS. Built 7 production systems with 3,000+ users.`,
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.role}`,
    description: `Production backend engineer — Django, FastAPI, AWS. 7 live systems, 3,000+ users.`,
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} · Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Backend Engineer Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.role}`,
    description: `Production backend engineer — Django, FastAPI, AWS. 5 live systems.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* ── FAQ data for AEO — visible on homepage, marked up in JSON-LD ── */
const faqQuestions = [
  {
    question: "What technologies does Veeriaperumal K specialize in?",
    answer:
      "Veeriaperumal specializes in Django, Django Ninja, FastAPI, PostgreSQL, Redis, Celery, and AWS (EC2, S3, CloudFront). He builds production backend systems with domain-driven design and async architecture.",
  },
  {
    question: "How many production systems has Veeriaperumal built?",
    answer:
      "He has built 7 production systems serving over 3,000 users, including a salon booking platform processing 300 bookings/day, a government-certified EdTech platform, and 4 client websites.",
  },
  {
    question: "Where has Veeriaperumal worked?",
    answer:
      "He worked as a Junior Backend Engineer at THIRAN360AI (Jun 2024 – Jan 2026) building a government-certified EdTech platform, and currently freelances as a Backend Engineer for GLOUP (Feb 2026 – Present), an online salon booking platform.",
  },
  {
    question: "Is Veeriaperumal available for freelance work?",
    answer:
      "Yes. He takes freelance backend engineering projects via Upwork, specializing in Django, FastAPI, and AWS infrastructure. His portfolio includes live production systems with measurable outcomes.",
  },
  {
    question: "Where is Veeriaperumal K based?",
    answer:
      "He is based in Chennai, India and works remotely with clients worldwide.",
  },
];

/* ── Combined JSON-LD for all schema types ── */
const jsonLd = combineSchemas([
  personSchema() as unknown as Record<string, unknown>,
  websiteSchema() as unknown as Record<string, unknown>,
  faqSchema(faqQuestions) as unknown as Record<string, unknown>,
]);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ── JSON-LD Structured Data (SEO + AEO) ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-surface text-gray-100 font-sans antialiased min-h-screen flex flex-col selection:bg-purple-600/30">
        {/* Global Dribbble-style subtle grid overlay */}
        <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0" />
        
        <div className="relative z-10 flex flex-col min-h-screen w-full">
          <Header />
          <main className="flex-1 w-full">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
