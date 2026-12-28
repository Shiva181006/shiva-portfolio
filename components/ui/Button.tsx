import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent-primary)] text-white font-semibold shadow-[0_1px_2px_rgba(28,23,21,0.1),0_12px_28px_-10px_rgba(232,80,58,0.55)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.985]",
  secondary:
    "bg-[#FFFDF9]/92 text-[var(--text-primary)] border border-[var(--border-strong)] shadow-[0_1px_2px_rgba(28,23,21,0.04)] hover:border-[var(--border-primary)] hover:bg-white hover:text-[var(--accent-primary)] active:scale-[0.985]",
  outline:
    "bg-[#FFFDF9]/65 text-[var(--text-primary)] border border-[var(--border-strong)] backdrop-blur-sm hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[var(--tint-primary)] active:scale-[0.985]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[#1C1715]/[0.05]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs rounded-full gap-1.5",
  md: "h-11 px-5 text-sm rounded-full gap-2",
  lg: "h-12 px-6 text-sm rounded-full gap-2",
  icon: "h-10 w-10 rounded-full p-0",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      asChild = false,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(
          "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-medium tracking-[-0.01em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
