"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Languages,
  Lock,
  Repeat,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectMockupData } from "@/types/portfolio";

interface ProjectMockupProps {
  mockup: ProjectMockupData;
  compact?: boolean;
}

function DocuCheckMockup() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  const checks = [
    { label: "Magic-byte signature verified", detail: "application/pdf" },
    { label: "Zod schema contract", detail: "100% typed fields" },
    { label: "Aadhaar masking applied", detail: "XXXX-XXXX-••••" },
    { label: "Gemini failover + rule engine", detail: "Deterministic match" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgba(232,80,58,0.22)] bg-gradient-to-br from-[#FFFDF9] via-[#FDF7F2] to-[#F9ECE5] p-3.5 shadow-[0_18px_42px_-26px_rgba(232,80,58,0.3)] sm:p-5">
      {/* Top chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-primary)] bg-[var(--tint-primary)] text-[var(--accent-primary)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
              DocuCheck Verification Console
            </p>
            <p className="font-mono text-[10px] text-[var(--text-muted)]">
              Illustrative UI preview · Privacy-first pipeline
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[#FFFDF9] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-secondary)] shadow-xs transition-colors hover:border-[var(--border-primary)] hover:text-[var(--accent-primary)]"
          aria-label="Toggle bilingual guidance preview language"
        >
          <Languages className="h-3 w-3" aria-hidden="true" />
          {lang === "en" ? "EN / हिं" : "हिं / EN"}
        </button>
      </div>

      {/* Pipeline checks */}
      <div className="mt-4 space-y-2.5">
        {checks.map((item) => (
          <div
            key={item.label}
            className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-xl border border-[var(--border-subtle)] bg-[#FFFDF9] px-2.5 py-2 shadow-[0_1px_2px_rgba(28,23,21,0.03)] sm:flex-nowrap sm:px-3 sm:py-2.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-tertiary)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium text-[var(--text-primary)] sm:truncate sm:text-xs">
                {item.label}
              </span>
            </div>
            <span className="shrink-0 pl-5 font-mono text-[10px] font-semibold text-[#C63B27] sm:pl-0">
              {item.detail}
            </span>
          </div>
        ))}
      </div>

      {/* Bilingual guidance banner */}
      <div className="mt-4 rounded-xl border border-[rgba(29,91,82,0.22)] bg-[rgba(29,91,82,0.07)] p-3.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[#164A42] uppercase">
          <span>{lang === "en" ? "Guidance Preview (EN)" : "सुझाव पूर्वावलोकन (HI)"}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#164A42]">
            <FileCheck2 className="h-3 w-3" aria-hidden="true" />
            PDF-Lib Ready
          </span>
        </div>
        <p className="min-h-[40px] text-xs leading-relaxed text-[var(--text-secondary)]">
          {lang === "en"
            ? "Masked identifier detected cleanly. Export a verified audit summary before the 24-hour auto-retention purge runs."
            : "मास्क किया गया पहचान नंबर सत्यापित। 24 घंटे की स्वचालित समाप्ति से पहले अपनी सत्यापन PDF रिपोर्ट डाउनलोड करें।"}
        </p>
      </div>

      {/* Footer telemetry */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
          Encrypted at rest
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3 w-3 text-[var(--accent-tertiary)]" aria-hidden="true" />
          24h auto-retention
        </span>
        <span className="font-semibold text-[#C63B27]">65 tests passing</span>
      </div>
    </div>
  );
}

function HireLensMockup() {
  const [tab, setTab] = useState<"match" | "plan">("match");

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(184,93,43,0.22)] bg-gradient-to-br from-[#FFFDF9] via-[#FDF7F0] to-[#F7EAE0] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-secondary)] bg-[var(--tint-secondary)] text-[var(--accent-secondary)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
            HireLens Analyzer
          </span>
        </div>

        <div className="flex rounded-full border border-[var(--border-subtle)] bg-[#FFFDF9] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setTab("match")}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
              tab === "match"
                ? "bg-[var(--accent-secondary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            )}
          >
            Skills
          </button>
          <button
            type="button"
            onClick={() => setTab("plan")}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
              tab === "plan"
                ? "bg-[var(--accent-secondary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            )}
          >
            7-Day Plan
          </button>
        </div>
      </div>

      {tab === "match" ? (
        <div className="mt-3.5 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[#FFFDF9] px-3 py-2 text-xs shadow-[0_1px_2px_rgba(28,23,21,0.03)]">
            <span className="font-medium text-[var(--text-primary)]">Resume vs JD parsing</span>
            <span className="font-mono text-[10px] font-semibold text-[#92451C]">Gemini API</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["React.js", "REST APIs", "JWT Auth", "MongoDB", "Express"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[var(--border-secondary)] bg-[#FFFDF9] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#92451C]"
                >
                  {skill}
                </span>
              ),
            )}
          </div>
        </div>
      ) : (
        <div className="mt-3.5 space-y-2 font-mono text-[11px]">
          {[
            { day: "Day 01–02", topic: "Core API & Auth Review" },
            { day: "Day 03–05", topic: "Targeted Skill Gap Drills" },
            { day: "Day 06–07", topic: "Mock Technical Q&A" },
          ].map((row) => (
            <div
              key={row.day}
              className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[#FFFDF9] px-3 py-2 shadow-[0_1px_2px_rgba(28,23,21,0.03)]"
            >
              <span className="font-semibold text-[#92451C]">{row.day}</span>
              <span className="font-sans text-xs text-[var(--text-secondary)]">
                {row.topic}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="mt-3 font-mono text-[10px] text-[var(--text-muted)]">
        Illustrative interface preview · JWT-secured REST API
      </p>
    </div>
  );
}

function LoopLearnMockup() {
  const intervals = [
    { label: "Cycle 1", days: "Day 4", state: "Due soon", tone: "pine" },
    { label: "Cycle 2", days: "Day 11", state: "Scheduled", tone: "coral" },
    { label: "Cycle 3", days: "Day 21", state: "Locked recall", tone: "bronze" },
  ] as const;

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(29,91,82,0.22)] bg-gradient-to-br from-[#FFFDF9] via-[#F4FAF8] to-[#E6F1ED] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-tertiary)] bg-[var(--tint-tertiary)] text-[var(--accent-tertiary)]">
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
            4-11-21 Revision Queue
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#164A42]">Local Storage</span>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:gap-2">
        {intervals.map((step) => (
          <div
            key={step.days}
            className="rounded-xl border border-[var(--border-subtle)] bg-[#FFFDF9] p-2 text-center shadow-[0_1px_2px_rgba(28,23,21,0.03)] sm:p-2.5"
          >
            <p className="font-mono text-[9px] text-[var(--text-muted)] sm:text-[10px]">
              {step.label}
            </p>
            <p
              className={cn(
                "mt-1 font-display text-xs font-semibold sm:text-sm",
                step.tone === "pine" && "text-[#164A42]",
                step.tone === "coral" && "text-[#C63B27]",
                step.tone === "bronze" && "text-[#92451C]",
              )}
            >
              {step.days}
            </p>
            <p className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
              {step.state}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[10px] text-[var(--text-muted)]">
        Illustrative interface preview · Smart revision reminders
      </p>
    </div>
  );
}

export function ProjectMockup({ mockup }: ProjectMockupProps) {
  switch (mockup.type) {
    case "docucheck":
      return <DocuCheckMockup />;
    case "hirelens":
      return <HireLensMockup />;
    case "looplearn":
      return <LoopLearnMockup />;
  }
}
