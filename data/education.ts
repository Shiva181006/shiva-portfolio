import type { EducationItem, TimelineEntry } from "@/types/portfolio";

export const educationList: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    shortDegree: "MCA · First Division Honours",
    institution: "Pranveer Singh Institute of Technology, Kanpur",
    location: "Kanpur, Uttar Pradesh",
    period: "September 2024 – June 2026",
    cgpa: "8.46 / 10",
    honors: "First Division Honours",
    summary:
      "Advanced coursework in software engineering, database management systems, algorithms, and full-stack application development.",
    highlights: [
      "100% MCA tuition fee waiver awarded by AKTU for academic excellence",
      "100% attendance across three consecutive MCA semesters",
      "INR 15,000 received in institutional awards",
    ],
  },
  {
    id: "bsc",
    degree: "Bachelor of Science in Computer Science",
    shortDegree: "B.Sc. Computer Science",
    institution: "MLK P.G. College, Balrampur",
    location: "Balrampur, Uttar Pradesh",
    period: "June 2021 – July 2024",
    cgpa: "7.02 / 10",
    summary:
      "Built foundational grounding in computer science principles, programming languages, databases, and analytical problem solving.",
    highlights: [
      "Core CS fundamentals in C, Java, SQL, and OOP",
      "Completed NPTEL Elite certification pathway alongside coursework",
    ],
  },
];

export const journeyTimeline: TimelineEntry[] = [
  {
    id: "bsc-entry",
    period: "Jun 2021 – Jul 2024",
    kind: "education",
    title: "B.Sc. Computer Science",
    organization: "MLK P.G. College, Balrampur",
    meta: "CGPA: 7.02 / 10",
    description:
      "Completed undergraduate studies in Computer Science, establishing core programming, database, and OOP fundamentals.",
  },
  {
    id: "mca-entry",
    period: "Sep 2024 – Jun 2026",
    kind: "education",
    title: "Master of Computer Applications (MCA)",
    organization: "Pranveer Singh Institute of Technology, Kanpur",
    meta: "CGPA: 8.46 / 10 · First Division Honours",
    description:
      "Awarded a 100% AKTU tuition fee waiver for academic excellence, maintained 100% attendance across three consecutive semesters, and received INR 15,000 in institutional awards.",
  },
  {
    id: "looplearn-entry",
    period: "Project · 03",
    kind: "project",
    title: "Built Loop Learn — Spaced Repetition Platform",
    organization: "React.js · JavaScript · SCSS · Local Storage",
    meta: "Frontend Build",
    description:
      "Created a coding problem revision workspace with a 4-11-21-day spaced repetition algorithm, persistent Local Storage tracking, and smart revision reminders.",
  },
  {
    id: "hirelens-entry",
    period: "Project · 02",
    kind: "project",
    title: "Built HireLens AI — Interview Preparation Platform",
    organization: "React.js · Node.js · Express.js · MongoDB · Gemini API",
    meta: "Live Demo",
    description:
      "Developed a full-stack AI interview preparation platform featuring resume parsing, job-description matching, skill extraction, JWT-authenticated REST APIs, and 7-day preparation plans.",
  },
  {
    id: "docucheck-entry",
    period: "Project · 01",
    kind: "project",
    title: "Built DocuCheck — AI Document Verification Platform",
    organization: "React · Node.js · Express · MongoDB · Gemini API · Zod",
    meta: "Featured · 65 Tests",
    description:
      "Engineered a hybrid AI and deterministic rule-engine verification platform with schema validation, caching, model failover, Aadhaar masking, encryption at rest, 24-hour auto-retention, and bilingual fixing guidance.",
  },
  {
    id: "tcs-entry",
    period: "Milestone",
    kind: "achievement",
    title: "TCS Digital Technical Interview Qualifier",
    organization: "TCS NQT",
    meta: "Shortlisted",
    description:
      "Qualified for the TCS Digital technical interview through the TCS National Qualifier Test (NQT).",
  },
  {
    id: "dsa-entry",
    period: "Ongoing",
    kind: "achievement",
    title: "200+ DSA Problems Solved",
    organization: "LeetCode",
    meta: "Problem Solving",
    description:
      "Consistently practiced data structures and algorithms — 200+ problems solved on LeetCode as stated in the supplied resume.",
  },
  {
    id: "certs-entry",
    period: "Certifications",
    kind: "certification",
    title: "AI, Programming & Database Credentials",
    organization: "NPTEL · Microsoft · Infosys · HackerRank",
    meta: "Verified Credentials",
    description:
      "Completed NPTEL Problem Solving through Programming in C (Elite Grade), Microsoft SOAR — AI to be Aware, YUVA AI For All, Infosys Springboard Database Management, and HackerRank Java Basic & SQL Basic.",
  },
];
