"use client";

// Menu mobile plein ecran original : double balayage (cyan puis panneau), liens 01-05, piege a focus, swipe pour fermer
import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "./LanguageProvider";
import { useSmoothScroll, MOTION_DURATIONS, MOTION_EASE } from "./motion";

interface NavItem {
  num: string;
  href: string;
  label: string;
  active: boolean;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  origin: { x: number; y: number };
  isDark: boolean;
  navItems: NavItem[];
}

export function MobileMenu({
  open,
  onClose,
  triggerRef,
  origin,
  isDark,
  navItems,
}: MobileMenuProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { stop, start } = useSmoothScroll();
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wasOpenRef = useRef(false);

  // Verrouille le scroll + met Lenis en pause + gere Escape et piege a focus
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    // Place le focus sur le premier element focusable dans la modale
    const focusTimer = window.setTimeout(() => {
      const container = dialogRef.current;
      if (!container) return;
      const firstFocusable = container.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [open, onClose, start, stop, triggerRef]);

  const clipClosed = `circle(0px at ${origin.x}px ${origin.y}px)`;
  const clipOpen = `circle(155vmax at ${origin.x}px ${origin.y}px)`;

  const panelClasses = isDark
    ? "bg-dark-surface text-dark-on-surface"
    : "bg-light-surface text-light-on-surface";
  const mutedClasses = isDark
    ? "text-dark-on-surface-variant"
    : "text-warm-grey-muted";
  const borderClasses = isDark
    ? "border-dark-outline"
    : "border-warm-grey-border";

  return (
    <AnimatePresence>
      {open && (
        <div
          id="mobile-nav-dialog"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onTouchStart={(e) => {
            const touch = e.touches[0];
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current) return;
            const touch = e.changedTouches[0];
            const dx = touch.clientX - touchStartRef.current.x;
            const dy = touch.clientY - touchStartRef.current.y;
            touchStartRef.current = null;
            // Swipe vers la droite ou vers le bas pour fermer le menu
            if (dx > 75 || dy > 90) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 md:hidden h-dvh w-full overflow-hidden"
        >
          {/* Couche 1 : Balayage cyan #34C1FA depuis le bouton */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReduced ? { opacity: 0 } : { clipPath: clipClosed }
            }
            animate={
              prefersReduced ? { opacity: 1 } : { clipPath: clipOpen }
            }
            exit={
              prefersReduced
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    clipPath: clipClosed,
                    transition: {
                      duration: MOTION_DURATIONS.menuClose,
                      delay: 0.06,
                      ease: MOTION_EASE,
                    },
                  }
            }
            transition={{
              duration: prefersReduced ? 0.25 : MOTION_DURATIONS.menuOpen,
              ease: MOTION_EASE,
            }}
            className="absolute inset-0 bg-sky-cyan"
          />

          {/* Couche 2 : Panneau principal (blanc ou noir selon le contexte) */}
          <motion.div
            initial={
              prefersReduced ? { opacity: 0 } : { clipPath: clipClosed }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : {
                    clipPath: clipOpen,
                    transition: {
                      duration: MOTION_DURATIONS.menuOpen,
                      delay: 0.08,
                      ease: MOTION_EASE,
                    },
                  }
            }
            exit={
              prefersReduced
                ? { opacity: 0, transition: { duration: 0.15 } }
                : {
                    clipPath: clipClosed,
                    transition: {
                      duration: MOTION_DURATIONS.menuClose,
                      ease: MOTION_EASE,
                    },
                  }
            }
            className={`relative h-dvh w-full flex flex-col justify-between px-page-margin-mobile pt-[calc(88px+env(safe-area-inset-top))] pb-[calc(24px+env(safe-area-inset-bottom))] overflow-y-auto ${panelClasses}`}
          >
            {/* Liens geants numerotes 01 - 05 */}
            <nav aria-label="Mobile links" className="flex flex-col gap-2 my-auto py-4">
              {navItems.map((item, idx) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={prefersReduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: "60%", opacity: 0 }}
                    transition={{
                      duration: prefersReduced ? 0.2 : 0.5,
                      delay: prefersReduced ? 0 : 0.14 + idx * 0.055,
                      ease: MOTION_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-baseline gap-4 py-2 min-h-[48px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-3 active:translate-x-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
                    >
                      <span
                        className={`font-mono text-label-sm uppercase tracking-[0.2em] ${mutedClasses}`}
                      >
                        {item.num}
                      </span>
                      <span className="font-display text-[clamp(2rem,8.5vw,3.25rem)] leading-tight tracking-tight group-hover:text-sky-cyan group-active:text-sky-cyan transition-colors">
                        {item.label}
                      </span>
                      {item.active && (
                        <span
                          aria-label="Current page"
                          className="w-2.5 h-2.5 bg-sky-cyan inline-block shrink-0 self-center"
                        />
                      )}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Zone inferieure : carte tagline 18px, CTA, infos contact, langue, reseaux */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReduced ? 0.2 : 0.45,
                delay: prefersReduced ? 0 : 0.36,
                ease: MOTION_EASE,
              }}
              className={`border-t ${borderClasses} pt-4 flex flex-col gap-4`}
            >
              {/* Seul element decoratif a coins arrondis 18px */}
              <div
                className={`rounded-card border ${borderClasses} px-4 py-3 flex items-center justify-between gap-3 ${
                  isDark ? "bg-dark-surface-container" : "bg-light-surface-dim"
                }`}
              >
                <div>
                  <span className="font-mono text-label-sm uppercase text-sky-cyan block">
                    I-TECH SERVICES SARL
                  </span>
                  <p className={`font-body text-label-lg ${mutedClasses}`}>
                    {lang === "fr"
                      ? "Épine digitale & ingénierie · Douala & Yaoundé"
                      : "Digital backbone & engineering · Douala & Yaoundé"}
                  </p>
                </div>
                <span className="w-2.5 h-2.5 bg-sky-cyan shrink-0" aria-hidden="true" />
              </div>

              {/* Bouton CTA + switch EN / FR */}
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="flex-1 min-h-[44px] flex items-center justify-center rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-3 font-label text-label-lg active:scale-[0.97] transition-transform"
                >
                  {t.nav.startProject}
                </Link>
                <button
                  type="button"
                  onClick={toggleLang}
                  className={`min-w-[52px] min-h-[44px] rounded-none border ${borderClasses} px-3 font-mono text-label-sm uppercase active:scale-[0.97] transition-transform`}
                >
                  {lang.toUpperCase()}
                </button>
              </div>

              {/* Coordonnees et liens sociaux */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-label-lg">
                <div className={`flex flex-col font-mono text-label-sm ${mutedClasses}`}>
                  <span>+237 6 99 00 42 10</span>
                  <span>bonjour@itech-services.cm</span>
                </div>
                <div className={`flex items-center gap-4 font-mono text-label-sm uppercase ${mutedClasses}`}>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-sky-cyan">
                    IN
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-sky-cyan">
                    IG
                  </a>
                  <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-sky-cyan">
                    X
                  </a>
                  <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-sky-cyan">
                    GH
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
