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
