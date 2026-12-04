"use client";

// Curseur circulaire fluide (useMotionValue + useSpring) actif uniquement sur desktop souris fine
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useMediaQuery } from "./motion";

interface CustomCursorProps {
  variant?: "cyan" | "dark";
}

export function CustomCursor({ variant = "cyan" }: CustomCursorProps) {
  const prefersReduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!finePointer || prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const cursorText = target?.getAttribute("data-cursor") || "";
      setLabel(cursorText);
    };

    const onLeave = () => {
      setVisible(false);
      setLabel("");
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [finePointer, prefersReduced, rawX, rawY]);

  if (!finePointer || prefersReduced) return null;

  const isExpanded = Boolean(label);
  const colorClasses =
    variant === "dark"
      ? "bg-obsidian-black text-pure-white"
      : "bg-sky-cyan text-obsidian-black";

  // Utilise uniquement scale + opacity sur le cercle fixe (88px * scale) pour rester 100% GPU
  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: isExpanded ? 1 : 0.16,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`hidden lg:flex fixed top-0 left-0 w-[88px] h-[88px] pointer-events-none z-[9999] items-center justify-center ${colorClasses}`}
    >
      <span
        className={`font-label text-label-sm uppercase tracking-wider transition-opacity duration-200 ${
          isExpanded ? "opacity-100" : "opacity-0"
        }`}
      >
        {label}
      </span>
    </motion.div>
  );
}
