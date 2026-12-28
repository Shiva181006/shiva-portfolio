export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "leetcode" | "email";
  label: string;
  handle: string;
  href: string | null;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  positioning: string[];
  heroHeading: string;
  heroSubheading: string;
  location: string;
  email: string;
  phone: string;
  availability: {
    active: boolean;
    label: string;
    editableNote: string;
  };
  resume: {
    url: string;
    localFallbackPath: string;
    label: string;
  };
  bioParagraphs: string[];
  philosophy: {
    heading: string;
    quote: string;
    pillars: {
      id: string;
      index: string;
      title: string;
      description: string;
    }[];
  };
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  socials: SocialLink[];
}

export interface ProjectMockupData {
  type: "docucheck" | "hirelens" | "looplearn";
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  detailedOverview: string;
  problem: string;
  architectureHighlights: string[];
  keyFeatures: string[];
  technologies: string[];
  featured: boolean;
  status: string;
  metrics?: {
    label: string;
    value: string;
  }[];
  githubUrl: string | null;
  githubIsPlaceholder?: boolean;
  liveDemoUrl: string | null;
  liveDemoIsPlaceholder?: boolean;
  mockup: ProjectMockupData;
  accent: "cyan" | "violet" | "lime";
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  accent: "cyan" | "violet" | "lime";
  span: "wide" | "standard";
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  honors?: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: "Academic" | "Competitive" | "Recognition" | "Certification";
  badge: string;
  description: string;
  verifyUrl: string | null;
  isPlaceholder?: boolean;
  featured?: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  kind: "education" | "achievement" | "project" | "certification";
  title: string;
  organization: string;
  meta?: string;
  description: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
