"use client";

import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 24,
  x = 0,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: MOTION_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
