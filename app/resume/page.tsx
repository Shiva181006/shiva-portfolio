import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { personalInfo } from "@/data/personal";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${personalInfo.name} — Full-Stack Developer & AI Application Developer.`,
};

const PDF_PATH = personalInfo.resume.localFallbackPath;

export default function ResumePage() {
  return (
    <div className="flex min-h-svh flex-col bg-[var(--bg-void)] text-[var(--text-primary)]">
      {/* Top toolbar with Back, Open Raw PDF, and Download */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[#F9F7F4] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Back to Portfolio</span>
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                {personalInfo.name} — Resume
              </h1>
              <p className="hidden truncate font-mono text-[10px] text-[var(--text-muted)] sm:block">
                Shiva_Kasaudhan_Resume.pdf
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-white px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open PDF
            </a>
            <a
              href={PDF_PATH}
              download="Shiva_Kasaudhan_Resume.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-white shadow-[0_1px_2px_rgba(23,20,18,0.08),0_8px_20px_-8px_rgba(232,80,58,0.5)] transition-colors hover:bg-[var(--accent-primary-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      {/* Full-height embedded PDF viewer */}
      <main className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col gap-4 p-4 sm:p-6">
        <div className="surface-card flex flex-1 flex-col overflow-hidden rounded-2xl">
          <iframe
            src={`${PDF_PATH}#view=FitH`}
            title={`${personalInfo.name} Resume PDF`}
            className="min-h-[calc(100svh-8rem)] w-full flex-1 border-0 bg-white"
          />
        </div>

        {/* Helpful direct fallback for mobile browsers that don't embed PDFs inline */}
        <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
          If the PDF preview doesn&apos;t display on your device,{" "}
          <a
            href={PDF_PATH}
            download="Shiva_Kasaudhan_Resume.pdf"
            className="font-semibold text-[var(--accent-primary)] underline underline-offset-4"
          >
            tap here to download directly
          </a>
          .
        </p>
      </main>
    </div>
  );
}
