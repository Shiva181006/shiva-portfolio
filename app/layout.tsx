import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { personalInfo } from "@/data/personal";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: `${SITE_CONFIG.name} Portfolio`,
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  keywords: [
    "Shiva Kasaudhan",
    "Full-Stack Developer",
    "AI Application Developer",
    "Software Engineer",
    "React.js",
    "Next.js",
    "Node.js",
    "Google Gemini API",
    "DocuCheck",
    "HireLens AI",
    "Loop Learn",
    "Portfolio",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: `${SITE_CONFIG.name} — Developer Portfolio`,
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 960,
        alt: `${personalInfo.name} — Full-Stack & AI Application Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F3ED",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    url: SITE_CONFIG.url,
    email: `mailto:${personalInfo.email}`,
    jobTitle: "Full-Stack Developer & AI Application Developer",
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Pranveer Singh Institute of Technology, Kanpur",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "MLK P.G. College, Balrampur",
      },
    ],
    sameAs: personalInfo.socials
      .filter((s) => s.href && s.id !== "email")
      .map((s) => s.href),
    knowsAbout: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Java",
      "Python",
      "Google Gemini API",
      "Generative AI",
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-[var(--bg-void)] text-[var(--text-primary)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <div className="noise-overlay" aria-hidden="true" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <MotionProvider>
          <SmoothScrollProvider>
            <AnimationProvider>{children}</AnimationProvider>
          </SmoothScrollProvider>
        </MotionProvider>

        <Toaster
          position="bottom-right"
          theme="light"
          toastOptions={{
            style: {
              background: "#FFFDF9",
              border: "1px solid rgba(28, 23, 21, 0.14)",
              color: "#1C1715",
            },
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
