import type { SiteConfig, KpiStat, SkillGroup, Experience, Education, OpenSource } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Veeriaperumal K",
  role: "Backend Engineer",
  location: "Chennai, India",
  email: "ramanavalar2001@gmail.com",
  phone: "+91 XXXXX XXXXX", // Assuming user replaces this locally
  siteUrl: "https://veeriaperumal.com",
  github: "https://github.com/veeriaperumal",
  linkedin: "https://linkedin.com/in/veeriaperumal",
  upwork: "https://upwork.com",
  resumeUrl: "/resume",
};

export const kpiStats: KpiStat[] = [
  { value: "300+", label: "Daily Bookings Scaled" },
  { value: "7", label: "Live Deployments" },
  { value: "2+", label: "Years Experience" },
  { value: "200ms", label: "API Response Targets" },
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages & Frameworks", skills: ["Python", "Django", "Django Ninja", "FastAPI"] },
  { title: "Data & Background Jobs", skills: ["PostgreSQL", "Redis", "Celery"] },
  { title: "Cloud & Infrastructure", skills: ["AWS EC2", "AWS S3", "CloudFront", "Gunicorn", "Nginx"] },
  { title: "Auth & API Design", skills: ["JWT", "RBAC", "API Versioning", "OpenAPI", "Swagger"] },
  { title: "Observability & Tooling", skills: ["Prometheus", "Grafana", "Loki", "Git", "Postman"] },
];

export const experiences: Experience[] = [
  {
    company: "GLOUP",
    role: "Backend Developer — Freelance",
    period: "Feb 2026 – Present",
    location: "Remote",
    type: "freelance",
    highlights: [
      "Led the restructuring of a live Django application into a domain-oriented modular architecture, making it significantly easier for the team to extend features without stepping on each other.",
      "Built and maintained the core backend services powering salon onboarding, booking workflows, real-time notifications, and day-to-day operational management.",
      "Helped the platform scale to handle over 300 bookings a day while steadily onboarding between 30 and 50 new salon partners each cycle.",
      "Introduced Celery and Redis for all asynchronous workloads — notifications, scheduled jobs, and background processing — keeping the synchronous request path clean.",
      "Identified and resolved a set of slow-query hotspots; combined with pagination improvements, the changes noticeably reduced API response times under load.",
      "Operated as a generalist within a lean engineering team: writing features, debugging production issues, and handling deployments all in the same sprint."
    ],
    tech: ["Django", "PostgreSQL", "Redis", "Celery", "AWS", "Nginx", "Gunicorn"],
  },
  {
    company: "THIRAN360AI",
    role: "Junior Backend Developer",
    period: "Jun 2024 – Jan 2026",
    location: "Chennai, India",
    type: "fulltime",
    highlights: [
      "Built the backend for a production learning platform from the ground up using Django Ninja and PostgreSQL, covering course enrollment, assessments, content delivery, and admin operations.",
      "Designed and implemented a JWT-based authentication system with role-based access control, giving instructors, students, and admins appropriately scoped permissions.",
      "Integrated Razorpay end-to-end: order creation, payment verification, and webhook handling, including edge-case reconciliation for failed or disputed transactions.",
      "Configured Prometheus and Grafana for application metrics and wired up centralised log aggregation with Loki, giving the team real visibility into system health.",
      "Participated in all production deployments on AWS, picking up solid operational habits around rollout safety and incident response."
    ],
    tech: ["Django Ninja", "PostgreSQL", "Razorpay", "JWT", "Prometheus", "Grafana", "Loki", "AWS"],
  },
];

export const education: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "KSR College of Engineering",
    period: "2023 – 2025",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of Madras",
    period: "2018 – 2021",
  },
];

export const openSource: OpenSource[] = [
  {
    name: "Django Architect",
    description: "A production-focused architecture toolkit for Django and Django Ninja. Designed to make it straightforward for engineering teams to adopt domain-oriented structure, service layers, event-driven workflows, and the kind of scalable patterns that show up in real production codebases rather than tutorials.",
    status: "In Development",
    link: "https://github.com/veeriaperumal",
  },
];
