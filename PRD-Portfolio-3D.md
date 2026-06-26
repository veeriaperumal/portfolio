# Product Requirements Document — Personal Portfolio Website

**Document Type:** PRD / BRD  
**Version:** 1.0  
**Author:** Veeriaperumal K  
**Status:** Draft  

---

## 1. Executive Summary

A personal portfolio website for Veeriaperumal K — Backend Engineer specializing in Django, FastAPI, and AWS — showcasing 5 production case studies (GLOUP, Glorious Art, OG Holidays, MGM Dry Fruits, Edvel International). The site will feature immersive 3D animated experiences powered by React Three Fiber, be performance-optimized for 100/100 Lighthouse scores, and engineered for both Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) to maximize discoverability across Google, AI overviews, Perplexity, and ChatGPT.

---

## 2. Business Context

### 2.1 Stakeholder Analysis

| Stakeholder | Role | Interest | Success Criteria |
|---|---|---|---|
| Veeriaperumal K | Owner / Developer | Career growth, client acquisition | Inbound inquiries from recruiters and freelance clients |
| Recruiters / Hiring Managers | Primary Audience | Technical skill validation | Easy navigation, clear case studies, fast load times |
| Freelance Clients (Upwork) | Secondary Audience | Trust in delivery capability | Production evidence, measurable outcomes, tech stack visibility |
| AI Search Engines (Google AI Overview, Perplexity, ChatGPT) | Discovery Channel | Extractable, citeable content | JSON-LD schema, answer-first structure, entity clarity |

### 2.2 User Profile — Veeriaperumal K

- **Role:** Backend Engineer
- **Expertise:** Django, Django Ninja, FastAPI, PostgreSQL, Redis, Celery, AWS (EC2, S3, CloudFront), Nginx, REST API design
- **Experience:** 5 production systems shipped, 2 years backend experience, 3,000+ production users impacted
- **Location:** Chennai, India
- **Target:** Full-time backend roles + Upwork freelance contracts
- **Differentiator:** Zero-downtime migration delivery, async architecture expertise, production-first engineering mindset

---

## 3. Project Objectives

1. **Establish Credibility** — Present 5 case studies with measurable outcomes (latency reduction, user growth, zero-downtime delivery)
2. **Drive Inbound Inquiries** — Convert visitors into recruiter reach-outs and Upwork proposal requests
3. **Achieve Topical Authority** — Rank for "backend engineer portfolio", "Django developer India", "FastAPI freelance", and related queries
4. **Maximize AI Discovery** — Get cited in AI Overviews and answer engine responses for backend engineering queries
5. **Delight with 3D** — Differentiate from standard portfolios via tasteful, performant 3D animations that enhance rather than hinder UX

---

## 4. Target Audience & User Personas

### Persona 1: Technical Recruiter (Primary)

| Attribute | Detail |
|---|---|
| **Name** | Priya |
| **Role** | Technical Recruiter at a product company |
| **Goal** | Find a backend engineer who can ship production systems |
| **Behavior** | Scans portfolio for tech stack match, clicks case studies, checks live links |
| **Friction** | Slow loading, hidden tech stack, vague project descriptions |
| **Success** | Finds clear evidence of production delivery, contacts via LinkedIn |

### Persona 2: Upwork Client (Secondary)

| Attribute | Detail |
|---|---|
| **Name** | Marcus |
| **Role** | Startup founder needing Django/FastAPI backend |
| **Goal** | Hire a freelancer with proven async architecture and AWS deployment skills |
| **Behavior** | Reads case studies thoroughly, looks for measurable results, checks live APIs |
| **Friction** | No production evidence, boilerplate descriptions, no measurable outcomes |
| **Success** | Confidently sends an Upwork proposal request after reviewing case studies |

### Persona 3: AI Answer Engine (System)

| Attribute | Detail |
|---|---|
| **Name** | AI Crawler (Google AI Overview, Perplexity, ChatGPT) |
| **Role** | Discovery and citation agent |
| **Goal** | Extract structured answers about Veeriaperumal's expertise and services |
| **Behavior** | Parses JSON-LD, reads sequential headings, evaluates freshness and author credibility |
| **Friction** | Missing schema, unstructured content, no clear answers, outdated information |
| **Success** | Cites the portfolio as a source for "backend engineer with Django and AWS experience" |

---

## 5. Functional Requirements

### FR-01: Home Page (Landing)

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-01.1 | Hero section with name, title, and tagline | P0 | Renders name, "Backend Engineer", and tagline above the fold |
| FR-01.2 | 3D floating geometric shapes in hero background | P0 | R3F scene with 3-5 orbiting low-poly shapes, wireframe aesthetic |
| FR-01.3 | Scroll-triggered 3D morphing animation | P1 | Shapes respond to scroll progress with smooth GSAP/useFrame interpolation |
| FR-01.4 | CTA buttons: "View Case Studies" and "Contact" | P0 | Two distinct buttons, anchored scroll to case studies section |
| FR-01.5 | Stats bar: 5 Live Systems, 3,000+ Users, ~30% Latency Reduction, 2 yrs Exp | P0 | Animated counter numbers on scroll entry |
| FR-01.6 | Social proof strip: GitHub, LinkedIn, Upwork profile links | P0 | Icon-based links with hover tooltips |

### FR-02: Case Studies Page

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-02.1 | Tabbed interface for 5 case studies (GLOUP, Glorious Art, OG Holidays, MGM, Edvel) | P0 | Sticky tab nav, smooth tab switching, scroll position reset |
| FR-02.2 | Each case study has: Problem, Architecture, Engineering Decisions, Outcomes | P0 | 4-section layout per case study |
| FR-02.3 | Architecture diagram rendered as styled component (not image) | P1 | Visual layer diagram with color-coded tech boxes |
| FR-02.4 | Challenge/Decision paired cards for each engineering decision | P0 | 2-column grid: left (challenge/amber), right (decision/green) |
| FR-02.5 | Measurable results displayed as a grid of stat cards | P0 | Number + description, highlight card for top metrics |
| FR-02.6 | Tech tags row (Django Ninja, PostgreSQL, Redis, etc.) | P0 | Colored tag badges per case study |
| FR-02.7 | "Live" indicator dot + link to production system | P0 | Green pulsing dot + external URL per case study |
| FR-02.8 | Upwork snippet / proof paragraph for copy-paste reuse | P1 | Styled callout box with italicized testimonial text |

### FR-03: About / Skills Page

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-03.1 | Professional bio with location (Chennai, India) | P0 | 150-200 word bio section |
| FR-03.2 | Tech stack visualization (categorized skills) | P0 | Grouped by: Backend, Database, Cloud, Async/Tools |
| FR-03.3 | Experience timeline (2 years, 5 projects) | P1 | Vertical timeline with project milestones |
| FR-03.4 | Resume download button | P1 | Links to veeriaperumal_resume.docx |
| FR-03.5 | AI-friendly answer block: "Who is Veeriaperumal K?" | P0 | 90-120 word summary at top for AEO extraction |

### FR-04: Contact / Engagement

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-04.1 | Contact form: Name, Email, Message | P1 | Form validation, send via API route |
| FR-04.2 | Direct links: GitHub, LinkedIn, Upwork, Email | P0 | Icon bar with recognizable icons |
| FR-04.3 | "Hire me on Upwork" CTA with referral snippet | P1 | Pre-written Upwork proposal proof paragraph in copyable format |

### FR-05: 3D Animations & Interactive Experiences

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-05.1 | Hero 3D scene with floating geometric shapes (octahedron, torus knot, icosahedron) | P0 | Low-poly wireframe shapes, slow orbit animation |
| FR-05.2 | Particle system responding to mouse movement | P1 | 500-1500 particles, mouse-follow behavior |
| FR-05.3 | Scroll-triggered 3D state changes (color, rotation, scale) | P1 | Shape properties change as user scrolls through sections |
| FR-05.4 | 3D scene gracefully degrades on low-end devices | P0 | WebGL support detection, fallback to static gradient |
| FR-05.5 | Page transitions with Framer Motion layout animations | P1 | Smooth route transitions, fade/slide patterns |
| FR-05.6 | Micro-interactions: button hover states, card lift effects | P1 | Subtle transform/opacity transitions on interactive elements |

### FR-06: Content Management

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| FR-06.1 | Case study content is maintainable (data-driven, not hardcoded in components) | P1 | Case study data extracted to typed data file or CMS |
| FR-06.2 | OG images generated dynamically per page | P1 | Server-generated OG images with page title, name, brand |

---

## 6. Non-Functional Requirements

### NFR-01: Performance (Core Web Vitals)

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-01.1 | Lighthouse Performance Score | ≥95 | Validated on mobile and desktop |
| NFR-01.2 | Largest Contentful Paint (LCP) | <1.5s | Hero image/scene preloaded with `priority` |
| NFR-01.3 | First Input Delay / Interaction to Next Paint (INP) | <100ms | No long tasks, deferred third-party scripts |
| NFR-01.4 | Cumulative Layout Shift (CLS) | <0.05 | Explicit dimensions on all images, aspect-ratio CSS |
| NFR-01.5 | First Contentful Paint (FCP) | <1.0s | Critical CSS inlined, render-blocking resources eliminated |
| NFR-01.6 | Time to Interactive (TTI) | <2.5s | Code splitting, lazy hydration for 3D components |

### NFR-02: Performance — Technical Implementation

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| NFR-02.1 | 3D Canvas loaded via dynamic import with SSR disabled | P0 | `next/dynamic` with `ssr: false` |
| NFR-02.2 | Adaptive DPR scaling (monitor FPS, reduce DPR if <45fps) | P1 | Custom hook: target 60fps, floor DPR at 0.75 |
| NFR-02.3 | 3D scene only mounts when visible (Intersection Observer) | P0 | Scene renders only when hero is in viewport |
| NFR-02.4 | Bundle splitting: vendor-three.js (1MB) loaded only on pages with 3D | P0 | Manual Rollup/vendor chunk for three.js |
| NFR-02.5 | All images use `next/image` with WebP/AVIF | P0 | Automatic format selection, lazy loading below fold |
| NFR-02.6 | Fonts loaded via `next/font/google` with `display: swap` | P0 | Self-hosted, no external font requests |
| NFR-02.7 | CSS bundle optimized — Tailwind JIT, critters for critical CSS inlining | P1 | No render-blocking stylesheet |
| NFR-02.8 | Analytics loaded via `requestIdleCallback` | P1 | Never competes with critical rendering |
| NFR-02.9 | 3D models use Draco compression, baked lighting, no real-time shadows | P1 | Minimal GPU overhead |

### NFR-03: Search Engine Optimization (SEO)

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-03.1 | Unique `title` + `description` metadata per page | All pages | `generateMetadata` in each route |
| NFR-03.2 | Open Graph tags with absolute URL OG image | All pages | `openGraph` and `twitter` metadata, 1200x630px |
| NFR-03.3 | JSON-LD `Person` schema on homepage | P0 | Full Person schema in `<script type="application/ld+json">` |
| NFR-03.4 | JSON-LD `WebSite` schema | P0 | WebSite schema with search capability |
| NFR-03.5 | JSON-LD `Article` schema on case study views | P0 | Article schema per case study with author reference |
| NFR-03.6 | Auto-generated sitemap (`sitemap.ts`) | P0 | All pages included, proper priorities |
| NFR-03.7 | `robots.ts` configured | P0 | Allow all, sitemap reference |
| NFR-03.8 | Canonical URLs on every page | P0 | Self-referencing canonical |
| NFR-03.9 | Semantic HTML: H1 > H2 > H3 hierarchy | P0 | One H1 per page, sequential heading structure |
| NFR-03.10 | Descriptive `alt` text on all images | P0 | Not filenames or empty strings |
| NFR-03.11 | Content words ≥800 per primary page | P0 | Home and case studies have sufficient body content |
| NFR-03.12 | SEO content in Server Components, not behind `'use client'` | P0 | Indexable copy rendered in initial HTML |
| NFR-03.13 | Submitted to Google Search Console | P1 | Sitemap submitted, coverage monitored |

### NFR-04: Answer Engine Optimization (AEO)

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-04.1 | Answer-first content structure on every page | P0 | 90-120 word summary at top answering "Who/What is this page?" |
| NFR-04.2 | JSON-LD `FAQPage` schema with 3-6 Q&A pairs | P0 | Visible FAQ section at bottom of relevant pages |
| NFR-04.3 | Sequential heading hierarchy (H2 > H3 > H4) matching question flow | P0 | Every H2 answers a potential query |
| NFR-04.4 | `Person` schema includes `knowsAbout`, `alumniOf`, `sameAs` | P0 | Machine-readable expertise signals |
| NFR-04.5 | `Organization` schema for professional affiliation | P1 | If applicable for freelance brand |
| NFR-04.6 | Author credibility signals: LinkedIn, GitHub, location | P0 | Visible bios and profile links |
| NFR-04.7 | Direct answer blocks (40-60 words) for common queries | P1 | Extractable standalone answers for AI systems |
| NFR-04.8 | Content freshness signals: `dateModified`, `datePublished` | P0 | Updated dates in Article schema |
| NFR-04.9 | Consistent entity naming across all pages | P0 | "Veeriaperumal K" used uniformly, not variations |
| NFR-04.10 | All schema in single `<script type="application/ld+json">` using `@graph` | P0 | Combined schema per page, validated with Rich Results Test |

### NFR-05: Accessibility

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-05.1 | Lighthouse Accessibility Score | ≥95 | Automated + manual audit |
| NFR-05.2 | Keyboard navigation for all interactive elements | P0 | Tab order, focus indicators, skip links |
| NFR-05.3 | ARIA labels on non-text elements (3D canvas, icons, buttons) | P0 | Descriptive aria-label attributes |
| NFR-05.4 | Color contrast ratio ≥4.5:1 for all text | P0 | WCAG AA compliance |
| NFR-05.5 | Reduced motion media query for 3D animations | P1 | `prefers-reduced-motion` disables auto-animations |

### NFR-06: Compatibility & Responsiveness

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-06.1 | Responsive design: mobile, tablet, desktop | P0 | Breakpoints at 640px, 1024px, 1280px |
| NFR-06.2 | 3D renders correctly on mobile browsers | P0 | Tested on iOS Safari, Chrome Android |
| NFR-06.3 | WebGL fallback for unsupported devices | P0 | Feature detection → static gradient/canvas 2D fallback |
| NFR-06.4 | Cross-browser: Chrome, Firefox, Safari, Edge | P0 | Consistent rendering and functionality |

### NFR-07: Security

| ID | Requirement | Target | Acceptance Criteria |
|---|---|---|---|
| NFR-07.1 | HTTPS enforced | P0 | TLS certificate, HSTS header |
| NFR-07.2 | Contact form: rate limiting, basic spam protection | P1 | Server-side validation, rate limiting |
| NFR-07.3 | No secrets or API keys in client bundle | P0 | Server-only env variables |

---

## 7. Technical Architecture

### 7.1 Recommended Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | SSR/SSG, streaming, built-in image/font optimization, metadata API |
| **3D Engine** | React Three Fiber + drei | Declarative Three.js for React, built-in helpers, Suspense support |
| **Scroll Animations** | Framer Motion | Route transitions, scroll-triggered, micro-interactions |
| **3D Scroll Sync** | GSAP ScrollTrigger (optional) | If complex scroll-3D coupling is needed beyond Framer Motion |
| **Styling** | Tailwind CSS v4 | Utility-first, JIT compilation, small bundle |
| **UI Components** | shadcn/ui (subset) | Accessible primitives, consistent design tokens |
| **Deployment** | Vercel | Edge network, zero-config, preview deployments |
| **Analytics** | Plausible / Vercel Analytics | Lightweight, privacy-focused, loaded via `requestIdleCallback` |

### 7.2 Architecture Diagram

```
┌──────────────────────────────────────────────┐
│                  Client                       │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  │
│  │ Next.js  │  │  3D      │  │ Framer     │  │
│  │ App      │  │ Canvas   │  │ Motion     │  │
│  │ Router   │  │ (R3F)    │  │ Animations │  │
│  └────┬─────┘  └────┬─────┘  └───────┬────┘  │
└───────┼──────────────┼────────────────┼───────┘
        │              │                │
        ▼              ▼                ▼
┌──────────────────────────────────────────────┐
│            Next.js Server Layer               │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  │
│  │ Metadata │  │ JSON-LD  │  │ API Routes │  │
│  │ API      │  │ Schema   │  │ (Contact)  │  │
│  └──────────┘  └──────────┘  └────────────┘  │
└──────────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────────┐
│            Vercel Edge / Serverless           │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  │
│  │ Static   │  │ ISR      │  │ Serverless │  │
│  │ Pages    │  │ Revalidation │ Functions │  │
│  └──────────┘  └──────────┘  └────────────┘  │
└──────────────────────────────────────────────┘
```

### 7.3 Bundle Strategy

| Bundle | Contents | Strategy |
|---|---|---|
| **vendor-react** | React, React DOM | Shared chunk, loaded eagerly |
| **vendor-three** | three.js, R3F, drei | Dynamic import, only on pages with 3D |
| **vendor-anim** | Framer Motion | Loaded on pages with scroll animations |
| **page-home** | Home page components | Preloaded (priority page) |
| **page-cases** | Case study components | Lazy-loaded on navigation |

### 7.4 Component Tree (Key)

```
Layout (Server)
├── Header / Nav
├── StructuredData (JSON-LD)

HomePage (Server)
├── HeroSection
│   ├── HeroContent (Server)
│   └── ThreeScene (Client, dynamic, ssr:false)
│       ├── FloatingShapes
│       ├── Particles
│       └── AdaptiveDPR
├── StatsCounter (Client — scroll animation)
├── CaseStudyPreview (Server)
└── FAQSection (Server + JSON-LD)

CaseStudiesPage (Server)
├── TabNav (Client — interactivity)
├── CaseStudyPanel (Server per tab)
│   ├── ArchitectureDiagram (Server)
│   ├── ChallengeDecision (Server)
│   ├── ResultCards (Server)
│   └── UpworkSnippet (Server)

AboutPage (Server)
└── SkillsTimeline (Client — animation)
```

---

## 8. User Stories

### US-01: Recruiters
> *As a technical recruiter, I want to quickly see the candidate's tech stack and production experience so that I can decide whether to shortlist them in under 30 seconds.*

**Acceptance Criteria:**
- Tech stack visible without scrolling past the hero
- Case study tabs show measurable outcomes per project
- Live links to production systems are clickable and verified

### US-02: Upwork Clients
> *As a freelance client, I want to read detailed case studies with architecture diagrams and measurable results so that I can trust the developer to deliver my project.*

**Acceptance Criteria:**
- Each case study has Challenge → Decision → Outcome flow
- Architecture diagrams are legible on mobile and desktop
- Upwork-proof paragraphs are copyable with one click

### US-03: AI Answer Engines
> *As an AI crawler, I want to extract structured, machine-readable information about the developer's expertise so that I can cite this page in AI Overviews and answer engine responses.*

**Acceptance Criteria:**
- Combined JSON-LD schema using `@graph` on every page
- FAQPage schema with 3-6 visible Q&A pairs
- Person schema includes `knowsAbout`, `sameAs`, `alumniOf`
- Content structured in H2 > H3 > H4 hierarchy answering explicit queries
- `dateModified` signals freshness

### US-04: General Visitors
> *As a visitor, I want a visually impressive and fast-loading experience that showcases the developer's skills before I read a single word.*

**Acceptance Criteria:**
- 3D hero scene loads within 2 seconds
- Smooth 60fps animations on mid-range devices
- No jarring layout shifts during page load
- Clear navigation to all sections

---

## 9. Success Metrics & KPIs

### 9.1 Performance Metrics

| Metric | Target | Measurement Tool |
|---|---|---|
| Lighthouse Performance | ≥95 | PageSpeed Insights |
| Lighthouse Accessibility | ≥95 | Lighthouse |
| Lighthouse SEO | 100 | Lighthouse |
| LCP | <1.5s | PageSpeed Insights / CrUX |
| CLS | <0.05 | PageSpeed Insights / CrUX |
| INP | <100ms | PageSpeed Insights / CrUX |
| 3D Scene FPS | ≥55 on mid-range, ≥30 on low-end | Stats.js / custom FPS monitor |

### 9.2 Business Metrics

| Metric | Baseline | 3-Month Target | 6-Month Target |
|---|---|---|---|
| Monthly unique visitors | 0 | 500 | 2,000 |
| LinkedIn profile views (attributed) | — | +50/month | +150/month |
| Upwork proposal response rate | — | 20% | 35% |
| Recruiter outreach/month | — | 5 | 15 |
| Average session duration | — | 2:30 min | 4:00 min |
| AI Overview citations | — | 1-2 | 5+ |
| Bounce rate | — | <50% | <35% |

### 9.3 SEO Monitoring

| Signal | Tool | Check Frequency |
|---|---|---|
| Indexed pages count | Google Search Console | Weekly |
| Average position for target keywords | Google Search Console | Weekly |
| Rich result status (schema) | Google Rich Results Test | Per deployment |
| Core Web Vitals field data | CrUX / Search Console | Monthly |
| Backlinks | Ahrefs / free tools | Monthly |
| AI citation audit | Perplexity / ChatGPT manual queries | Monthly |

---

## 10. Release Plan

### Phase 1: Foundation (Week 1)

| Task | Deliverable |
|---|---|
| Next.js project scaffolding, Tailwind, shadcn/ui setup | Working dev environment |
| Layout + navigation (header, footer, mobile nav) | Site shell |
| Home page server components (hero content, stats, social proof) | Home with static content |
| Basic 3D scene (R3F canvas, floating shapes) | R3F integrated, shapes rendering |
| Metadata + JSON-LD for homepage | SEO baseline established |
| sitemap.ts + robots.ts | Crawl-ready |

### Phase 2: Content & Cases (Week 2)

| Task | Deliverable |
|---|---|
| Case study data model + content migration from HTML | Data-driven case studies |
| Tab navigation component (client interactive) | Working case study tabs |
| Case study panels (architecture, challenges, results) | All 5 case studies rendered |
| About page with bio and skills | About page |
| Contact section with form and links | Contact functional |

### Phase 3: Polish & 3D (Week 3)

| Task | Deliverable |
|---|---|
| Enhanced 3D scene (particles, scroll response, adaptive DPR) | Production-quality 3D |
| Page transitions with Framer Motion | Smooth navigation |
| Micro-interactions (button hovers, card animations) | Polished UX |
| OG image generation (dynamic) | Social preview per page |
| FAQ section + FAQPage schema | AEO requirement met |
| Performance audit and optimization | Lighthouse ≥95 target |

### Phase 4: Launch (Week 4)

| Task | Deliverable |
|---|---|
| Cross-browser and mobile testing | QA complete |
| WebGL fallback testing | Graceful degradation verified |
| Google Search Console setup + sitemap submission | Search coverage |
| Lighthouse/PageSpeed Insights final validation | All targets met |
| Vercel deployment with custom domain | Live site |
| Perplexity/ChatGPT manual citation audit | AEO verification |

---

## 11. Appendices

### A. Glossary

| Term | Definition |
|---|---|
| AEO | Answer Engine Optimization — structuring content for AI answer engines (ChatGPT, Perplexity, Google AI Overview) |
| R3F | React Three Fiber — a React renderer for Three.js |
| DPR | Device Pixel Ratio — affects canvas rendering resolution |
| INP | Interaction to Next Paint — Core Web Vital measuring responsiveness |
| LCP | Largest Contentful Paint — Core Web Vital measuring loading performance |
| CLS | Cumulative Layout Shift — Core Web Vital measuring visual stability |
| JSON-LD | JavaScript Object Notation for Linked Data — format for structured data schema |
| SSG | Static Site Generation — pages built at build time |
| ISR | Incremental Static Regeneration — update static content without full rebuild |

### B. Reference Documents

- `veeri_portfolio_casestudies.html` — existing case studies content
- `veeriaperumal_resume.docx` — resume document
- `BA.txt` — business analysis skills taxonomy
- `frontend.txt` — frontend development skills taxonomy

### C. Competitor / Reference Portfolios

- Learn from: Nullplatform.dev (scroll-driven 3D), itomdev (adaptive device tiering), aniruddhatrey.com (islands architecture for 3D portfolios)
- Adapt: Case study depth from portfolio case studies, AEO structure from AEO-optimized blogs
