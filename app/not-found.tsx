import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 py-24">
      <div className="tech-grid-masked pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 max-w-md text-center">
        <p className="font-mono text-xs tracking-[0.26em] text-[var(--accent-primary)] uppercase">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          The route you requested does not exist on this portfolio. Return home to explore selected projects and background.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--border-primary)] bg-[var(--tint-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-primary)] transition-colors hover:bg-[rgba(37,99,235,0.14)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
