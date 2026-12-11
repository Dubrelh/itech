"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Icon } from "@/components/Icon";
import { useLanguage } from "@/components/LanguageProvider";
import { useSmoothScroll } from "@/components/motion";

export function BackToTop() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const { scrollToTop } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 400);
  });

  return (
    <motion.button
      type="button"
      aria-label={lang === "fr" ? "Retour en haut de page" : "Back to top"}
      onClick={scrollToTop}
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.85, y: 8 }
      }
      transition={{ duration: prefersReduced ? 0 : 0.2 }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      tabIndex={visible ? 0 : -1}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+10.5rem)] right-4 z-[50] flex h-12 w-12 items-center justify-center rounded-full border border-warm-grey-border bg-pure-white text-light-on-surface shadow-lg transition-colors hover:border-sky-cyan hover:bg-sky-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan lg:bottom-[calc(env(safe-area-inset-bottom)+6rem)] lg:right-6"
    >
      <Icon name="north" className="h-5 w-5" />
    </motion.button>
  );
}
