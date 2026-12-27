import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left",
        className,
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[var(--accent-cyan)] uppercase",
          align === "center" && "justify-center",
        )}
      >
        <span className="text-[var(--text-muted)]">{index}</span>
        <span className="h-px w-6 bg-[var(--border-cyan)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-[clamp(1.65rem,5vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
        {title}
      </h2>

      {description && (
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
