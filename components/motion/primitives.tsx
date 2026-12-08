"use client";

// Composants reutilisables de mouvement (GPU transform/opacity/clip-path uniquement)
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  mobileRevealVariants,
  mobileStaggerItemVariants,
  reducedFadeVariants,
  revealVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "./tokens";

// Hook SSR-safe pour ecouter une media query sans setState dans useEffect
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

// Fournisseur global respectant prefers-reduced-motion
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// 1. <Reveal> : apparition douce avec glissement 24px vers le haut
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");

  if (immediate) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: prefersReduced ? 0 : isMobile ? 36 : 18,
          scale: prefersReduced || !isMobile ? 1 : 0.97,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: prefersReduced
            ? MOTION_DURATIONS.fast
            : isMobile
              ? 0.72
              : MOTION_DURATIONS.base,
          delay,
          ease: MOTION_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={
        prefersReduced
          ? reducedFadeVariants
          : isMobile
            ? mobileRevealVariants
            : revealVariants
      }
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 1b. <SlideReveal> : apparition laterale gauche ou droite au scroll
export function SlideReveal({
  children,
  direction = "left",
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const offset = direction === "left" ? -28 : 28;

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 0 }
          : isMobile
            ? { opacity: 0, y: 36, scale: 0.97 }
            : { opacity: 0, x: offset }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : isMobile
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, x: 0 }
      }
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReduced
          ? MOTION_DURATIONS.fast
          : isMobile
            ? 0.72
            : MOTION_DURATIONS.base,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 2. <TextReveal> : apparition par masque ligne par ligne ou mot par mot
interface TextRevealProps {
  text: string;
  mode?: "lines" | "words";
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function TextReveal({
  text,
  mode = "lines",
  as = "h2",
  className = "",
  immediate = false,
  delay = 0,
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const segments = mode === "words" ? text.split(" ") : [text];
  const Tag = motion[as];

  if (prefersReduced) {
    return (
      <Tag
        initial={{ opacity: 0 }}
        animate={immediate ? { opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { opacity: 1 }}
        viewport={immediate ? undefined : MOTION_VIEWPORT}
        transition={{ duration: MOTION_DURATIONS.fast, delay }}
        className={className}
      >
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: mode === "words" ? 0.035 : MOTION_STAGGER.fast,
          },
        },
      }}
      className={className}
    >
      {segments.map((seg, idx) => (
        <span
          key={`${idx}-${seg}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "105%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: immediate ? MOTION_DURATIONS.base : MOTION_DURATIONS.slow,
                  ease: MOTION_EASE,
                },
              },
            }}
          >
            {seg}
            {mode === "words" && idx < segments.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// 3. <ImageReveal> : revelation par clip-path + leger dezoom 1.1 -> 1
interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function ImageReveal({
  children,
  className = "",
  immediate = false,
  delay = 0,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { clipPath: "inset(14% 0% 0% 0%)", opacity: 0, scale: 1.09 }
      }
      animate={
        immediate
          ? prefersReduced
            ? { opacity: 1 }
            : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
          : undefined
      }
      whileInView={
        immediate
          ? undefined
          : prefersReduced
          ? { opacity: 1 }
          : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
      }
      viewport={immediate ? undefined : MOTION_VIEWPORT}
      transition={{
        duration: prefersReduced ? MOTION_DURATIONS.fast : MOTION_DURATIONS.slow,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 3b. <ScrollZoomMedia> : zoom fluide et leger mouvement vertical lies au defilement sur les cartes images
export function ScrollZoomMedia({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const desktopFine = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const scale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.02, 1]);
  const y = useTransform(smooth, [0, 1], [-12, 12]);

  if (prefersReduced || !desktopFine) {
    return <div ref={ref} className={`relative ${className}`}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ scale, y }} className="relative w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

// 4. <Stagger> et <StaggerItem> : apparition sequentielle des enfants
export function Stagger({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");

  return (
    <motion.div
      variants={
        prefersReduced
          ? { hidden: {}, visible: {} }
          : {
              ...staggerContainerVariants,
              visible: {
                transition: {
                  delayChildren: delay,
                  staggerChildren: isMobile
                    ? MOTION_STAGGER.mobile
                    : MOTION_STAGGER.base,
                },
              },
            }
      }
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : MOTION_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");

  return (
    <motion.div
      variants={
        prefersReduced
          ? reducedFadeVariants
          : isMobile
            ? mobileStaggerItemVariants
            : staggerItemVariants
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 5. <Magnetic> : leger effet magnetique sur desktop uniquement (souris fine)
export function Magnetic({
  children,
  className = "",
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const prefersReduced = useReducedMotion();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ref = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  if (prefersReduced || !canHover) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

// 6. <Parallax> : decalage vertical tres leger, desktop uniquement
export function Parallax({
  children,
  className = "",
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const prefersReduced = useReducedMotion();
  const desktopFine = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 26 });
  const y = useTransform(smooth, [0, 1], [-offset, offset]);

  if (prefersReduced || !desktopFine) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

// 7. <ScrollDrift> : leger glissement horizontal lie au scroll (desktop uniquement)
export function ScrollDrift({
  children,
  className = "",
  distance = 22,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const prefersReduced = useReducedMotion();
  const desktopFine = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const x = useTransform(smooth, [0, 1], [-distance, distance]);

  if (prefersReduced || !desktopFine) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ x }}>{children}</motion.div>
    </div>
  );
}
