"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_DURATIONS, MOTION_EASE } from "./tokens";

export function PageTransition() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      initial={{ clipPath: "inset(0 0 0 0)" }}
      animate={{ clipPath: "inset(0 0 0 100%)" }}
      transition={{
        duration: prefersReduced ? 0.01 : MOTION_DURATIONS.pageWipe,
        ease: MOTION_EASE,
      }}
      className="pointer-events-none fixed inset-0 z-[70] bg-sky-cyan"
    />
  );
}
