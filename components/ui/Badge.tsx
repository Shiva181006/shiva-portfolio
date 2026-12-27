import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "cyan" | "violet" | "lime";

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    "border-[var(--border-subtle)] bg-[#1C1715]/[0.04] text-[var(--text-secondary)]",
  cyan: "border-[var(--border-primary)] bg-[var(--tint-primary)] text-[#C63B27]",
  violet:
    "border-[var(--border-secondary)] bg-[var(--tint-secondary)] text-[#92451C]",
  lime: "border-[var(--border-tertiary)] bg-[var(--tint-tertiary)] text-[#164A42]",
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em]",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
