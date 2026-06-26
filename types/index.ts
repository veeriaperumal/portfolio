/* ==============================================================
 * Types — shared type definitions for the portfolio
 * ============================================================== */

/** Architecture diagram layer */
export interface ArchLayer {
  label: string;
  items: string[];
  color: "blue" | "green" | "amber" | "gray" | "purple" | "red";
}

/** A single Challenge → Decision pair */
export interface ChallengeDecision {
  challenge: string;
  decision: string;
}

/** A measurable result card */
export interface ResultCard {
  value: string;
  description: string;
  highlighted?: boolean;
}

/** A tech tag category */
export type TagVariant = "default" | "green" | "amber";

export interface TechTag {
  label: string;
  variant?: TagVariant;
}

/** Full case study data model */
export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  titleHtml?: string;
  lead: string;
  liveUrl?: string;
  meta: Record<string, string>;
  problem: {
    kicker: string;
    heading: string;
    paragraphs: string[];
  };
  architecture: {
    kicker: string;
    heading: string;
    layers: ArchLayer[];
  };
  decisions: {
    kicker: string;
    heading: string;
    pairs: ChallengeDecision[];
  };
  results: {
    kicker: string;
    heading: string;
    cards: ResultCard[];
  };
  tags: TechTag[];
  snippet: {
    label: string;
    text: string;
  };
  scopeBadges?: {
    label: string;
    included: boolean;
  }[];
}

/** Site configuration from env */
export interface SiteConfig {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  siteUrl: string;
  github: string;
  linkedin: string;
  upwork: string;
  resumeUrl: string;
}

/** KPI stat displayed in the masthead */
export interface KpiStat {
  value: string;
  label: string;
}

/** Skill group for the about page */
export interface SkillGroup {
  title: string;
  skills: string[];
}

/** Work experience entry */
export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "fulltime" | "freelance";
  highlights: string[];
  tech: string[];
}

/** Education entry */
export interface Education {
  degree: string;
  school: string;
  period: string;
  details?: string;
}

/** Open source project */
export interface OpenSource {
  name: string;
  description: string;
  status: string;
  link?: string;
}
