import { siteConfig } from "@/lib/constants";

/* ==============================================================
 * JSON-LD Schema — structured data for SEO & AEO
 * Generates machine-readable schema.org markup for search engines
 * and AI answer engines (Google AI Overview, Perplexity, ChatGPT).
 *
 * All schema is combined in a single @graph block per page,
 * matching the on-page visible content exactly.
 * ============================================================== */

/* ── Generates the Person schema for the homepage ── */
export function personSchema(
  overrides?: Partial<{
    name: string;
    description: string;
    url: string;
    sameAs: string[];
    knowsAbout: string[];
    jobTitle: string;
  }>
): Record<string, unknown> {
  return {
    "@type": "Person",
    name: overrides?.name || siteConfig.name,
    description:
      overrides?.description ||
      `${siteConfig.name} is a ${siteConfig.role} specializing in Django, Django Ninja, FastAPI, PostgreSQL, Redis, Celery, and AWS. Built 5 production systems with 3,000+ users.`,
    url: overrides?.url || siteConfig.siteUrl,
    jobTitle: overrides?.jobTitle || siteConfig.role,
    sameAs: overrides?.sameAs || [siteConfig.github, siteConfig.linkedin],
    knowsAbout: overrides?.knowsAbout || [
      "Django",
      "Django Ninja",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Celery",
      "AWS EC2",
      "AWS S3",
      "AWS CloudFront",
      "REST API Design",
      "Nginx",
    ],
  };
}

/* ── Generates the WebSite schema ── */
export function websiteSchema(
  overrides?: Partial<{ name: string; url: string; description: string }>
): Record<string, unknown> {
  return {
    "@type": "WebSite",
    name: overrides?.name || `${siteConfig.name} · Portfolio`,
    url: overrides?.url || siteConfig.siteUrl,
    description:
      overrides?.description ||
      `Personal portfolio of ${siteConfig.name}, a ${siteConfig.role} based in ${siteConfig.location}.`,
  };
}

/* ── Generates FAQPage schema for AEO ── */
export function faqSchema(
  questions: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

/* ── Generates Article schema for case study pages ── */
export function articleSchema(data: {
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  author: { name: string; url: string };
}): Record<string, unknown> {
  return {
    "@type": "Article",
    headline: data.headline,
    description: data.description,
    datePublished: data.datePublished,
    dateModified: data.dateModified,
    author: {
      "@type": "Person",
      name: data.author.name,
      url: data.author.url,
    },
  };
}

/* ── Combines multiple schema types into a single @graph block ── */
export function combineSchemas(
  schemas: Record<string, unknown>[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
