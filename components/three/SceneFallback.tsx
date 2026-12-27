import { cn } from "@/lib/utils";

interface SceneFallbackProps {
  className?: string;
  label?: string;
  isLoading?: boolean;
}

export function SceneFallback({
  className,
  label = "Interactive 3D Terminal Glass Cube showcasing DocuCheck, HireLens AI, Loop Learn, and stack",
  isLoading = false,
}: SceneFallbackProps) {
  return (
    <div
      className={cn("relative mx-auto w-full max-w-[460px] space-y-4", className)}
      role="img"
      aria-label={label}
    >
      {/* Matching stage footprint — zero layout shift when HeroScene mounts */}
      <div className="relative mx-auto flex aspect-square max-h-[310px] w-full items-center justify-center sm:max-h-[420px]">
        <div
          className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(232,80,58,0.18),rgba(20,90,82,0.08)_58%,transparent_76%)] blur-2xl"
          aria-hidden="true"
        />

        {/* Soft seamless CSS ground shadow */}
        <div
          className="pointer-events-none absolute bottom-3 left-1/2 h-10 w-[54%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(41,32,28,0.2)_0%,rgba(41,32,28,0.07)_46%,transparent_74%)] blur-lg sm:bottom-4 sm:h-12"
          aria-hidden="true"
        />

        {/* Refined frosted espresso placeholder matching the real 3D cube silhouette */}
        <div
          className={cn(
            "relative z-10 flex h-[62%] w-[62%] flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 bg-[linear-gradient(155deg,#2C2522_0%,#191412_62%,#120F0E_100%)] p-5 shadow-[0_24px_48px_-16px_rgba(23,20,18,0.45)]",
            isLoading && "animate-pulse",
          )}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF5F56]/80" />
              <span className="h-2 w-2 rounded-full bg-[#FFBD2E]/80" />
              <span className="h-2 w-2 rounded-full bg-[#27C93F]/80" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.12em] text-white/45 uppercase">
              {isLoading ? "Loading 3D" : "DocuCheck"}
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2.5 w-3/4 rounded-full bg-white/15" />
            <div className="h-2 w-1/2 rounded-full bg-[#E8503A]/60" />
            <div className="h-2 w-2/3 rounded-full bg-white/10" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="h-8 rounded-lg border border-white/10 bg-white/[0.04]" />
            <div className="h-8 rounded-lg border border-white/10 bg-white/[0.04]" />
            <div className="h-8 rounded-lg border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      </div>

      {/* Matching switcher card footprint — prevents vertical jump on mount */}
      <div
        className="surface-card rounded-2xl p-3.5 sm:p-5"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 sm:pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]/70" />
            <span className="h-3.5 w-24 rounded bg-[var(--border-subtle)]" />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="h-8 w-14 rounded-lg bg-[#F4F0EA]" />
            <span className="h-8 w-24 rounded-lg bg-[#171412]/15" />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-3.5 sm:gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              className={cn(
                "h-9 rounded-lg",
                idx === 0 ? "bg-[var(--accent-primary)]/20" : "bg-[#F4F0EA]",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
