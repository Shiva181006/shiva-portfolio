import { Code2, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import type { SocialLink } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  leetcode: Code2,
  email: Mail,
};

interface SocialLinksProps {
  links: SocialLink[];
  variant?: "compact" | "labeled";
  tone?: "light" | "dark";
  className?: string;
}

export function SocialLinks({
  links,
  variant = "compact",
  tone = "light",
  className,
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {links.map((social) => {
        const Icon = iconMap[social.id];
        const isExternal = social.href?.startsWith("http") ?? false;

        if (!social.href) {
          return (
            <span
              key={social.id}
              title={social.placeholderNote ?? `${social.label} URL pending`}
              aria-label={`${social.label} profile link not yet configured`}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-dashed font-mono text-xs backdrop-blur-sm",
                tone === "dark"
                  ? "border-white/25 bg-white/[0.06] text-[#CFC6BF]"
                  : "border-[var(--border-strong)] bg-[#FFFDF9]/65 text-[var(--text-muted)]",
                variant === "compact" ? "h-10 px-3.5" : "px-4 py-2.5",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{social.label}</span>
              <span className="text-[10px] tracking-[0.06em] uppercase opacity-75">
                (Add URL)
              </span>
            </span>
          );
        }

        return (
          <a
            key={social.id}
            href={social.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={social.label}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full border shadow-[0_1px_2px_rgba(28,23,21,0.04)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5",
              tone === "dark"
                ? "border-white/15 bg-white/[0.08] text-white hover:border-[#E8503A] hover:bg-white/[0.14]"
                : "border-[var(--border-subtle)] bg-[#FFFDF9]/82 text-[var(--text-secondary)] hover:border-[var(--border-primary)] hover:bg-[#FFFDF9] hover:text-[var(--text-primary)]",
              variant === "compact"
                ? "h-10 px-3.5 text-xs font-medium"
                : "px-4 py-2.5 text-sm font-medium",
            )}
          >
            <Icon
              className="h-4 w-4 shrink-0 transition-colors group-hover:text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>{social.label}</span>
          </a>
        );
      })}
    </div>
  );
}
