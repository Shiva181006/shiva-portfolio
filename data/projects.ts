import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "docucheck",
    number: "01",
    name: "DocuCheck",
    category: "AI Verification · Full-Stack Security",
    tagline: "AI Document Verification Platform",
    shortDescription:
      "A hybrid AI and deterministic rule-engine platform for document verification with privacy-first encryption, schema validation, model failover, and automated PDF reporting.",
    detailedOverview:
      "DocuCheck pairs generative AI extraction with deterministic verification rules to catch document issues reliably before submission. Built with strict privacy controls at its core, every upload passes through magic-byte inspection, Aadhaar masking, encryption at rest, and a 24-hour automatic retention policy — backed by 65 automated tests and bilingual document-fixing guidance.",
    problem:
      "Submitting inaccurate or improperly formatted official documents leads to avoidable rejections, while naive AI-only verification pipelines risk hallucinated results and expose sensitive personal identifiers.",
    architectureHighlights: [
      "Hybrid verification pipeline combining deterministic rule engines with Google Gemini API analysis",
      "Strict request/response contract enforcement using Zod schema validation",
      "Response caching and automatic model failover for resilient AI processing",
      "Privacy-first upload pipeline: magic-byte validation, Sharp image handling, Aadhaar masking, encryption at rest, and 24-hour retention cleanup",
      "Automated verification report generation via PDF-Lib with bilingual document-fixing guidance",
    ],
    keyFeatures: [
      "Hybrid AI + deterministic rule engine",
      "Zod schema validation & response caching",
      "Automatic model failover handling",
      "Encryption at rest & magic-byte validation",
      "Aadhaar masking & 24-hour auto-retention",
      "Bilingual document-fixing guidance",
      "PDF report generation with PDF-Lib",
      "65 automated tests covering core flows",
    ],
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
      "Zod",
      "Sharp",
      "PDF-Lib",
      "JWT",
    ],
    featured: true,
    status: "Featured Case Study",
    metrics: [
      { label: "Automated Tests", value: "65" },
      { label: "Data Retention", value: "24h Auto" },
      { label: "Guidance", value: "Bilingual" },
    ],
    // Placeholder — update with verified DocuCheck repository and live URLs in data/projects.ts
    githubUrl: null,
    githubIsPlaceholder: true,
    liveDemoUrl: null,
    liveDemoIsPlaceholder: true,
    mockup: { type: "docucheck" },
    accent: "cyan",
  },
  {
    id: "hirelens-ai",
    number: "02",
    name: "HireLens AI",
    category: "AI Career Platform · Full-Stack",
    tagline: "AI Interview Preparation Platform",
    shortDescription:
      "Full-stack interview preparation platform that parses resumes against job descriptions to extract skills, evaluate candidate-job fit, and generate personalized 7-day prep plans.",
    detailedOverview:
      "HireLens AI streamlines technical interview readiness by analyzing a candidate's resume alongside a target role description. Using Google Gemini API behind JWT-authenticated RESTful APIs, it extracts relevant skills, identifies alignment gaps, and creates tailored interview questions paired with a structured 7-day preparation roadmap.",
    problem:
      "Candidates often prepare generically for technical interviews because manually cross-referencing resumes against job descriptions to identify skill gaps is slow and inconsistent.",
    architectureHighlights: [
      "Resume parsing and job-description analysis powered by Google Gemini API",
      "Skill extraction and candidate-job matching endpoints",
      "JWT-based authentication guarding user sessions and RESTful API routes",
      "MongoDB persistence for generated prep reports and user data",
    ],
    keyFeatures: [
      "Resume parsing & JD analysis",
      "Skill extraction & candidate-job matching",
      "JWT authentication & RESTful APIs",
      "Personalized interview questions",
      "Structured 7-day preparation plans",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
    ],
    featured: false,
    status: "Full-Stack Build",
    metrics: [
      { label: "Study Roadmap", value: "7-Day Plan" },
      { label: "Auth", value: "JWT Secured" },
    ],
    // Verified URLs extracted from existing portfolio repository
    githubUrl: "https://github.com/Shiva181006/HireLens-AI",
    liveDemoUrl: "https://hire-lens-mzm5pjeuu-shiva-kasaudhan-dev.vercel.app/",
    mockup: { type: "hirelens" },
    accent: "violet",
  },
  {
    id: "loop-learn",
    number: "03",
    name: "Loop Learn",
    category: "Productivity · Frontend Engineering",
    tagline: "Spaced Repetition Platform",
    shortDescription:
      "A focused coding revision workspace implementing a 4-11-21-day spaced repetition schedule with persistent local storage tracking and smart revision reminders.",
    detailedOverview:
      "Loop Learn helps developers retain algorithmic patterns and coding problem solutions without spreadsheets. It schedules every logged problem along a 4-11-21-day spaced repetition cycle, stores revision history persistently in browser Local Storage, and surfaces timely reminders for upcoming due items.",
    problem:
      "Solving coding problems once rarely builds long-term recall. Without structured intervals and reminders, previously solved patterns fade before interviews.",
    architectureHighlights: [
      "Deterministic 4-11-21-day spaced repetition scheduling engine",
      "Client-side state persistence using browser Local Storage",
      "Reminder calculation based on upcoming and overdue revision timestamps",
      "Clean SCSS styling with focused revision queue UX",
    ],
    keyFeatures: [
      "4-11-21-day spaced repetition algorithm",
      "Persistent learning data in Local Storage",
      "Revision history & completion tracking",
      "Smart reminders for upcoming schedules",
    ],
    technologies: ["React.js", "JavaScript", "SCSS", "Local Storage"],
    featured: false,
    status: "Frontend Build",
    metrics: [
      { label: "Interval Cycle", value: "4-11-21d" },
      { label: "Persistence", value: "Local Storage" },
    ],
    // Verified repository URL extracted from existing portfolio repository
    githubUrl: "https://github.com/Shiva181006/looplearn",
    liveDemoUrl: null,
    liveDemoIsPlaceholder: true,
    mockup: { type: "looplearn" },
    accent: "lime",
  },
];
