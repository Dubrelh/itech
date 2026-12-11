"use client";

// Defilement fluide avec Lenis synchronise sur la boucle frame de Motion + barre de progression cyan 2px
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import {
  cancelFrame,
  frame,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useMediaQuery } from "./primitives";

interface SmoothScrollContextValue {
  stop: () => void;
  start: () => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  stop: () => {},
  start: () => {},
  scrollToTop: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");

  useEffect(() => {
    // Desactive Lenis sur mobile tactile ou si l utilisateur prefere les animations reduites
    if (prefersReduced || isCoarsePointer) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      wheelMultiplier: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function onFrame(data: { timestamp: number }) {
      lenis.raf(data.timestamp);
    }

    frame.update(onFrame, true);

    return () => {
      cancelFrame(onFrame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced, isCoarsePointer]);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: prefersReduced ?? false });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [prefersReduced]);

  return (
    <SmoothScrollContext.Provider value={{ stop, start, scrollToTop }}>
      <ScrollProgress />
      {children}
    </SmoothScrollContext.Provider>
  );
}

// Barre de progression fine (2px) en cyan #34C1FA en haut de page
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: prefersReduced ? scrollYProgress : smoothProgress,
        transformOrigin: "left center",
      }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-sky-cyan z-[60] pointer-events-none"
    />
  );
}
