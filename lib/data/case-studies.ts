import type { CaseStudy } from "@/types";

/* ==============================================================
 * Case Studies Data — all portfolio content lives here
 *
 * Edit this file to add/update case studies.
 * Each case study maps 1:1 to a tab panel on the homepage.
 * ============================================================== */

export const caseStudies: CaseStudy[] = [
  /* ───────────────────────────────────────────────────────────
   * GLOUP — Online Salon Booking Platform
   * ─────────────────────────────────────────────────────────── */
  {
    id: "gloup",
    client: "GLOUP · api.v1.gloup.in · Feb 2026 – Present · Freelance",
    title: "Online Salon Booking Platform —",
    titleHtml:
      "Online Salon Booking Platform —<br>Modular Monolith, Domain-Driven Design",
    lead: "I built the entire backend for a salon booking platform — 3,000 users, 300 bookings/day. Django monolith with clear domain boundaries, PostgreSQL locking for concurrency, Celery for async work. All on AWS.",
    liveUrl: "https://api.v1.gloup.in",
    meta: {
      Architecture: "Modular Monolith + DDD",
      "Daily Load": "~300 bookings/day",
      Users: "3,000 total",
      "Play Store": "3,000 downloads",
      Team: "2 engineers",
    },
    problem: {
      kicker: "The Problem",
      heading: "A Salon Booking System That Had to Handle Real Volume",
      paragraphs: [
        "Salon booking sounds simple until two customers try to book the same 3pm slot with the same stylist. Now you've got a race condition. Add in service availability windows, real-time confirmations, push notifications, and a mobile app with 3,000 users — and what looked simple is actually a concurrency problem with a booking system wrapped around it.",
        "I went with a <strong>modular monolith with domain-driven boundaries</strong> — not microservices. We were a 2-person team. Microservices would've meant managing service discovery, inter-service auth, and deployment orchestration for zero benefit at 3,000 users. DDD boundaries inside one deployable gave us clean separation where it mattered without the overhead.",
      ],
    },
    architecture: {
      kicker: "Architecture",
      heading: "Modular Monolith — Domain Boundaries Inside One Deployable",
      layers: [
        {
          label: "Client",
          items: ["Android App (Play Store)", "Web Frontend", "Salon Admin Panel"],
          color: "gray",
        },
        {
          label: "Gateway",
          items: ["Nginx", "Gunicorn", "API Versioning (v1)", "JWT Auth + RBAC"],
          color: "blue",
        },
        {
          label: "Domains",
          items: [
            "Booking Domain",
            "Salon Domain",
            "User Domain",
            "Schedule Domain",
            "Payment Domain",
          ],
          color: "green",
        },
        {
          label: "Async Layer",
          items: [
            "Redis Broker",
            "Celery Workers",
            "Notification Pipeline",
            "Cron Jobs",
          ],
          color: "amber",
        },
        {
          label: "Data",
          items: ["PostgreSQL", "Redis Cache", "AWS S3"],
          color: "gray",
        },
      ],
    },
    decisions: {
      kicker: "Engineering Decisions",
      heading: "Hard Problems in a Live Booking System",
      pairs: [
        {
          challenge:
            "Concurrent booking on the same time slot — two users booking the same stylist at 3pm simultaneously creates a double-booking race condition.",
          decision:
            "PostgreSQL SELECT FOR UPDATE with optimistic locking on the schedule slot row. The first transaction wins and commits; the second sees the locked row, retries, and presents 'slot unavailable' — zero double bookings in production.",
        },
        {
          challenge:
            "Why not microservices? The team is 2 engineers. Distributed services would mean managing service discovery, inter-service auth, network latency, and deployment orchestration — all overhead with no benefit at 3,000 users.",
          decision:
            "Modular monolith with strict DDD boundaries. Each domain has its own models, services, and API namespace. They share one DB and one deployment. Fast to develop, easy to debug, and can be extracted to services later if scale demands it.",
        },
        {
          challenge:
            "Booking confirmation notifications had to be near-instant for good UX, but sending push notifications synchronously inside request handlers caused 300–500ms added latency per booking request.",
          decision:
            "Notification dispatch moved entirely to Celery tasks with Redis broker. The booking API returns in <100ms; notification fires async within 1–2 seconds. Users perceive instant confirmation, no request blocking.",
        },
        {
          challenge:
            "Daily slot generation for 300+ bookings across multiple salons and stylists — cron timing, stale schedules, and timezone handling for a salon-based business.",
          decision:
            "Celery Beat cron jobs generate the next day's schedule slots at midnight, pre-computed and written to PostgreSQL. Booking queries hit pre-generated rows — no runtime slot calculation under load.",
        },
      ],
    },
    results: {
      kicker: "Production Metrics",
      heading: "Verified Numbers From Live System",
      cards: [
        { value: "300", description: "Bookings processed per day at peak", highlighted: true },
        { value: "3,000", description: "Registered users on platform", highlighted: true },
        { value: "3,000", description: "App downloads on Google Play Store", highlighted: true },
        { value: "0", description: "Double-booking incidents in production" },
        { value: "<100ms", description: "Booking API response time (notifications async)" },
        { value: "DDD", description: "5 isolated domain modules — extractable to services at scale" },
      ],
    },
    tags: [
      { label: "Django" },
      { label: "Django Ninja" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Celery" },
      { label: "Celery Beat" },
      { label: "JWT" },
      { label: "RBAC" },
      { label: "AWS EC2" },
      { label: "Nginx" },
      { label: "Gunicorn" },
      { label: "Domain-Driven Design", variant: "amber" },
      { label: "Modular Monolith", variant: "amber" },
    ],
    snippet: {
      label: "Upwork proposal proof paragraph — copy this",
      text: "I built the production backend for an online salon booking platform (api.v1.gloup.in) — 3,000 users, 3,000 Play Store downloads, processing up to 300 bookings per day. Architected as a modular monolith with domain-driven boundaries using Django, PostgreSQL with concurrency-safe slot locking, and a Celery async notification pipeline. Zero double-booking incidents in production.",
    },
  },

  /* ───────────────────────────────────────────────────────────
   * GLORIOUS ART CREATIONS — EdTech Platform
   * ─────────────────────────────────────────────────────────── */
  {
    id: "aari",
    client: "Glorious Art Creations · Chidambaram · Thiran360AI (Jun 2024 – Jan 2026)",
    title: "Full-Stack EdTech Platform —",
    titleHtml:
      "Full-Stack EdTech Platform —<br>Web, Mobile App, Backend & AWS Infrastructure",
    lead: "Built the full backend for a government-certified fashion academy — REST API, mobile app backend, automated enrollment, push notifications, all deployed on AWS. Django Ninja, Razorpay, FCM.",
    liveUrl: "https://api.gloriousartcreations.com/api/v1/docs",
    meta: {
      Scope: "Web + Mobile + Backend",
      Infra: "AWS EC2, S3, CloudFront",
      Client: "Aari Work Institute",
      Affiliation: "ICVE / CDL / CHM-281",
    },
    problem: {
      kicker: "The Problem",
      heading: "A Manual Institute Going Digital",
      paragraphs: [
        "Glorious Art Creations is a government-certified fashion academy in Chidambaram — Aari embroidery, tailoring, makeup artistry. Before this project, everything was manual: paper enrollments, in-person assessments, word-of-mouth communication. They needed a digital backend that could handle the full student lifecycle and serve a mobile app.",
        "I built the whole thing — mobile app backend, web platform, admin dashboard, automated enrollment, push notifications. All deployed on AWS. The API was Django Ninja with auto-generated Swagger docs, which made frontend integration painless.",
      ],
    },
    architecture: {
      kicker: "Architecture",
      heading: "End-to-End Platform Stack",
      layers: [
        {
          label: "Clients",
          items: ["iOS / Android App", "Web (gloriousartcreations.com)", "Admin Dashboard"],
          color: "gray",
        },
        {
          label: "CDN / Edge",
          items: ["CloudFront CDN", "S3 Static Assets"],
          color: "purple",
        },
        {
          label: "API Layer",
          items: ["Django Ninja REST API", "JWT + RBAC", "OpenAPI / Swagger", "API Versioning"],
          color: "blue",
        },
        {
          label: "Services",
          items: ["Course Management", "Auto Enrollment", "Assessments", "Content Pipeline", "Razorpay Payments"],
          color: "green",
        },
        {
          label: "Async / Push",
          items: ["Celery + Redis", "Firebase FCM", "Email Notifications"],
          color: "amber",
        },
        {
          label: "Infra",
          items: ["AWS EC2", "Nginx + Gunicorn", "Prometheus"],
          color: "gray",
        },
      ],
    },
    decisions: {
      kicker: "Engineering Decisions",
      heading: "Key Technical Choices",
      pairs: [
        {
          challenge: "Automated enrollment — students needed to be enrolled into the correct batch automatically on payment confirmation, with capacity limits enforced to prevent overbooking.",
          decision: "Celery task triggered on successful Razorpay webhook. Uses PostgreSQL row-level locking during enrollment to prevent capacity race conditions. Enrollment confirmation email fires async post-commit.",
        },
        {
          challenge: "Razorpay webhooks fire multiple times per event due to retries. Without idempotency, a student could be enrolled twice for the same payment.",
          decision: "Redis-backed idempotency key store using the Razorpay event ID. Webhook handler checks and sets the key atomically before processing — duplicate events are acknowledged and discarded.",
        },
        {
          challenge: "Push notifications to mobile app students needed to be reliable even if Firebase FCM experiences transient failures.",
          decision: "FCM calls wrapped in Celery tasks with exponential backoff retry (3 attempts). Notification status tracked in DB — failed notifications visible in admin dashboard for manual follow-up.",
        },
      ],
    },
    results: {
      kicker: "Outcome",
      heading: "Results",
      cards: [
        { value: "Live", description: "Full platform serving real students in production", highlighted: true },
        { value: "3-tier", description: "RBAC: Student / Instructor / Admin roles with isolated permissions", highlighted: true },
        { value: "Async", description: "All notifications + enrollment via Celery — zero synchronous blocking" },
        { value: "CDN", description: "Static assets on CloudFront — fast delivery across India" },
        { value: "Idempotent", description: "Payment webhook handling — zero duplicate enrollments" },
        { value: "Public", description: "API docs live at api.gloriousartcreations.com/api/v1/docs" },
      ],
    },
    tags: [
      { label: "Django Ninja" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Celery" },
      { label: "Razorpay" },
      { label: "Firebase FCM" },
      { label: "AWS EC2" },
      { label: "S3" },
      { label: "CloudFront" },
      { label: "Nginx" },
      { label: "Gunicorn" },
      { label: "Prometheus" },
      { label: "JWT" },
      { label: "Full-Stack", variant: "green" },
    ],
    snippet: {
      label: "Upwork proposal proof paragraph — EdTech / full-stack backend roles",
      text: "Built the complete backend for a government-certified vocational institute (gloriousartcreations.com) — Django Ninja API serving a mobile app and web platform, Razorpay payments with idempotent webhook handling, Celery-based automated enrollment with FCM push notifications, deployed on AWS EC2 with S3/CloudFront CDN. Public API docs: api.gloriousartcreations.com/api/v1/docs.",
    },
    scopeBadges: [
      { label: "Backend API (Django Ninja)", included: true },
      { label: "Mobile App Backend", included: true },
      { label: "AWS EC2 Deployment", included: true },
      { label: "S3 + CloudFront CDN", included: true },
      { label: "Celery Async Tasks", included: true },
      { label: "FCM Push Notifications", included: true },
      { label: "JWT Auth + RBAC", included: true },
      { label: "Razorpay Payments", included: true },
      { label: "Prometheus Monitoring", included: true },
      { label: "Web Platform (gloriousartcreations.com)", included: true },
    ],
  },

  /* ───────────────────────────────────────────────────────────
   * CODINGBOSS — Online Learning API
   * ─────────────────────────────────────────────────────────── */
  {
    id: "coding",
    client: "CodingBoss · api.codingboss.in · Client Project",
    title: "Backend API for an",
    titleHtml:
      "Backend API for an<br>Online Learning & Coding Platform",
    lead: "Built the backend API for a coding education platform. REST API, JWT auth, course management — deployed on AWS. Backend only, frontend was handled by a separate team.",
    liveUrl: "https://api.codingboss.in",
    meta: {
      Scope: "Backend API only",
      Domain: "EdTech / Coding Education",
    },
    problem: {
      kicker: "Scope",
      heading: "What I Owned",
      paragraphs: [
        "This project demonstrates the ability to deliver a clean, well-documented backend API that another team's frontend can integrate with — a common client scenario in freelance work.",
      ],
    },
    architecture: {
      kicker: "Architecture",
      heading: "Standard REST API Stack",
      layers: [
        {
          label: "Client",
          items: ["Frontend (separate team)"],
          color: "gray",
        },
        {
          label: "API",
          items: ["Django REST API", "JWT Authentication", "Course Management", "User Management"],
          color: "blue",
        },
        {
          label: "Data",
          items: ["PostgreSQL"],
          color: "gray",
        },
        {
          label: "Deploy",
          items: ["AWS", "Nginx"],
          color: "gray",
        },
      ],
    },
    decisions: {
      kicker: "Engineering Decisions",
      heading: "Simple, Clean Delivery",
      pairs: [
        {
          challenge: "Frontend being built by a separate team meant the API contract needed to be stable and well-documented from day one.",
          decision: "OpenAPI-generated docs served at the /docs endpoint. API versioning from v1. The frontend team integrated without a single breaking-change coordination call.",
        },
      ],
    },
    results: {
      kicker: "Outcome",
      heading: "Delivery",
      cards: [
        { value: "Live", description: "API in production serving the platform", highlighted: true },
        { value: "API-first", description: "OpenAPI docs — frontend team integrated independently" },
        { value: "Deployed", description: "AWS cloud deployment with Nginx" },
      ],
    },
    tags: [
      { label: "Django" },
      { label: "PostgreSQL" },
      { label: "JWT Auth" },
      { label: "REST API" },
      { label: "AWS" },
      { label: "Nginx" },
    ],
    snippet: {
      label: "Upwork proposal mention",
      text: "Also built the backend API for CodingBoss (api.codingboss.in), an online coding education platform — Django REST API, JWT authentication, and cloud deployment, integrated by a separate frontend team.",
    },
    scopeBadges: [
      { label: "REST API Design", included: true },
      { label: "Authentication (JWT)", included: true },
      { label: "Course Management", included: true },
      { label: "User Management", included: true },
      { label: "Cloud Deployment", included: true },
      { label: "Frontend (separate team)", included: false },
    ],
  },

  /* ───────────────────────────────────────────────────────────
   * FRONTEND PROJECTS — 4 Client Sites
   * ─────────────────────────────────────────────────────────── */
  {
    id: "frontend",
    client: "Frontend Contributions · 4 Live Client Sites",
    title: "Frontend Development Work",
    titleHtml:
      "Frontend Development Work<br>on Four Live Client Websites",
    lead: "Contributed frontend work to four client websites — these are not backend projects. Listed here for completeness and as proof of client work delivered at a professional level.",
    meta: {
      Scope: "Frontend only",
      Note: "No backend built",
    },
    problem: {
      kicker: "Important Note for Clients",
      heading: "Honest Scope Disclosure",
      paragraphs: [
        "These four projects represent <strong>frontend work only</strong>. I did not build the backend systems for these sites. They demonstrate that I can deliver real client work, coordinate with clients, and ship live websites — but they are not backend engineering case studies.",
        "For backend work, see the GLOUP, Glorious Art, and CodingBoss case studies.",
      ],
    },
    architecture: {
      kicker: "Live Sites",
      heading: "Four Live Client Websites",
      layers: [
        {
          label: "Site 1",
          items: ["OG Holidays — Travel & holiday booking"],
          color: "gray",
        },
        {
          label: "Site 2",
          items: ["MGM Dry Fruits & Nuts — E-commerce retail"],
          color: "gray",
        },
        {
          label: "Site 3",
          items: ["Edvel International — Export business"],
          color: "gray",
        },
        {
          label: "Site 4",
          items: ["Fruits & Nuts — Retail food"],
          color: "gray",
        },
      ],
    },
    decisions: {
      kicker: "Why This Still Matters",
      heading: "What These Projects Show",
      pairs: [
        {
          challenge: "Is frontend work relevant for a backend engineer portfolio?",
          decision: "Yes — four live client websites in production means four clients trusted you to deliver, accepted the work, and paid for it. That's a client relationship track record. Most Upwork beginners have zero shipped client work. You have seven projects live.",
        },
      ],
    },
    results: {
      kicker: "Track Record",
      heading: "Client Work Delivered",
      cards: [
        { value: "4", description: "Live client websites in production", highlighted: true },
        { value: "Live", description: "ogholidays.co — Travel platform" },
        { value: "Live", description: "mgmdryfruitsandnuts.com — E-commerce" },
        { value: "Live", description: "edvelinternational.com — Export business" },
        { value: "Live", description: "fruitsandnuts.com — Retail food" },
        { value: "7 total", description: "Combined frontend + backend projects shipped" },
      ],
    },
    tags: [
      { label: "HTML5" },
      { label: "CSS3" },
      { label: "JavaScript" },
      { label: "Responsive Design" },
      { label: "Client Work", variant: "green" },
      { label: "4 Live Sites", variant: "amber" },
    ],
    snippet: {
      label: "What this shows clients",
      text: "Four live client websites proves I can deliver real work that clients accept and pay for. Combined with three backend systems, that's seven production projects — a track record that sets me apart from most freelancers.",
    },
    scopeBadges: [
      { label: "OG Holidays (ogholidays.co)", included: true },
      { label: "MGM Dry Fruits (mgmdryfruitsandnuts.com)", included: true },
      { label: "Edvel International (edvelinternational.com)", included: true },
      { label: "Fruits & Nuts (fruitsandnuts.com)", included: true },
    ],
  },
];
