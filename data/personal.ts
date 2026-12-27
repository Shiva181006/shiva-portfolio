import type { PersonalInfo } from "@/types/portfolio";

export const personalInfo: PersonalInfo = {
  name: "Shiva Kasaudhan",
  firstName: "Shiva",
  lastName: "Kasaudhan",
  monogram: "SK",
  positioning: [
    "Full-Stack Developer",
    "AI Application Developer",
    "Software Engineer",
  ],
  heroHeading: "Engineering Intelligent Digital Experiences.",
  heroSubheading:
    "I'm Shiva Kasaudhan, a Full-Stack Developer building scalable web applications and AI-powered solutions with modern technologies.",
  location: "Gurgaon, Haryana, India",
  email: "shivakasaudhan817@gmail.com",
  phone: "+91 73984 19325",
  // Editable availability badge — update label or set active: false as needed
  availability: {
    active: true,
    label: "Open to Software & Full-Stack Roles",
    editableNote: "Editable status in data/personal.ts",
  },
  // Primary resume URL extracted from existing portfolio; drop a PDF at public/resume/ to host locally
  resume: {
    url: "https://drive.google.com/file/d/1VZQrrhFqv1eo_pYZmuJv_TzGL6RmMbaV/view?preview",
    localFallbackPath: "/resume/Shiva_Kasaudhan_Resume.pdf",
    label: "Download Resume",
  },
  bioParagraphs: [
    "I am an MCA graduate from Pranveer Singh Institute of Technology, Kanpur (8.46/10 CGPA, First Division Honours) with a B.Sc. in Computer Science from MLK P.G. College, Balrampur. My work sits at the intersection of full-stack web engineering and practical generative AI applications.",
    "Across projects like DocuCheck, HireLens AI, and Loop Learn, I focus on turning ambiguous problems into deterministic, maintainable software — combining clean React interfaces, structured Node.js/Express APIs, schema validation, privacy-conscious data handling, and thoughtful LLM integration.",
  ],
  philosophy: {
    heading: "Clarity over novelty. Systems that stay reliable under real inputs.",
    quote:
      "AI features are only as trustworthy as the deterministic guardrails, schema contracts, and user interfaces wrapped around them.",
    pillars: [
      {
        id: "architecture",
        index: "01",
        title: "Structured Full-Stack Engineering",
        description:
          "Modular React component design paired with RESTful Node.js and Express APIs, JWT authentication, and clean relational or document data models.",
      },
      {
        id: "ai-reliability",
        index: "02",
        title: "Hybrid AI & Deterministic Guardrails",
        description:
          "Pairing Google Gemini API workflows with schema validation, caching, fallback logic, and rule-based verification so AI output stays predictable.",
      },
      {
        id: "problem-solving",
        index: "03",
        title: "Foundational Rigor & Testing",
        description:
          "Grounded in 200+ solved DSA problems on LeetCode, object-oriented fundamentals, unit testing (including 65 automated tests in DocuCheck), and disciplined debugging.",
      },
    ],
  },
  highlights: [
    {
      label: "MCA CGPA",
      value: "8.46",
      detail: "First Division Honours · PSIT Kanpur",
    },
    {
      label: "DSA Solved",
      value: "200+",
      detail: "Problems solved on LeetCode",
    },
    {
      label: "Automated Tests",
      value: "65",
      detail: "Implemented in DocuCheck",
    },
    {
      label: "MCA Attendance",
      value: "100%",
      detail: "Three consecutive semesters",
    },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "Shiva181006",
      href: "https://github.com/Shiva181006",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "shiva-kasaudhan",
      href: "https://www.linkedin.com/in/shiva-kasaudhan-153858241/",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "Add profile URL",
      // Placeholder — update with your verified LeetCode profile URL in data/personal.ts
      href: null,
      isPlaceholder: true,
      placeholderNote: "Editable placeholder: set your LeetCode URL in data/personal.ts",
    },
    {
      id: "email",
      label: "Email",
      handle: "shivakasaudhan817@gmail.com",
      href: "mailto:shivakasaudhan817@gmail.com",
    },
  ],
};
