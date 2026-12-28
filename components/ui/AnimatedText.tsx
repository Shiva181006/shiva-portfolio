"use client";

import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
}

export function AnimatedText({
  text,
  className,
  delay = 0,
  as = "h1",
}: AnimatedTextProps) {
  const words = text.split(" ");
  const Component = motion[as];

  return (
    <Component
      className={cn("overflow-hidden", className)}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-top pb-[0.06em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: 0.62, ease: MOTION_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Component>
  );
}
