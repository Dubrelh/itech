"use client";

// Transition entre routes App Router : voile cyan (< 0.7s) lors des navigations client, instantane au premier chargement LCP
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_DURATIONS, MOTION_EASE } from "@/components/motion";

let hasCompletedInitialVisit = false;

export default function Template({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  // Capture au premier montage si c est une navigation inter-routes
  const [shouldWipe] = useState(() => hasCompletedInitialVisit);

  useEffect(() => {
    hasCompletedInitialVisit = true;
  }, []);

  if (prefersReduced) {
    return (
      <motion.div
        initial={shouldWipe ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className="flex-1 flex flex-col relative">
      {/* Panneau cyan qui balaie rapidement l ecran entre deux pages (< 0.7s) */}
      {shouldWipe && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1, originX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{
            duration: MOTION_DURATIONS.pageWipe,
            ease: MOTION_EASE,
          }}
          className="fixed inset-0 z-[70] bg-sky-cyan pointer-events-none"
        />
      )}

      <motion.div
        initial={shouldWipe ? { opacity: 0, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: MOTION_DURATIONS.fast,
          delay: shouldWipe ? 0.14 : 0,
          ease: MOTION_EASE,
        }}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    </div>
  );
}
