export const SITE_CONFIG = {
  name: "Shiva Kasaudhan",
  title: "Shiva Kasaudhan — Full-Stack & AI Application Developer",
  description:
    "Portfolio of Shiva Kasaudhan, a Full-Stack Developer, AI Application Developer, and Software Engineer building scalable web apps and AI-powered solutions with React, Next.js, Node.js, and Gemini API.",
  // Update with your production Vercel / custom domain URL
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shiva-portfolio.vercel.app",
  locale: "en_US",
  formEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
    "https://formsubmit.co/ajax/shivakasaudhan817@gmail.com",
} as const;

export const SPACING_TOKENS = {
  sectionY: "py-20 sm:py-24 lg:py-32",
  containerX: "px-4 sm:px-6 lg:px-8 xl:px-12",
} as const;

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
