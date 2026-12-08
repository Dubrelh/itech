"use client";

// Barre de navigation sticky : masque au scroll descendant, reapparait au scroll montant, flou subtil apres le hero
import { useRef, useState } from "react";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import { MobileMenu } from "./MobileMenu";
import { Icon } from "./Icon";
import { MOTION_DURATIONS, MOTION_EASE } from "./motion";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const mobileOpen = openedOnPath === pathname;
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [triggerOrigin, setTriggerOrigin] = useState({ x: 340, y: 40 });

  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();

  const isDark = theme === "dark";

  // Detecte la direction du scroll et le passage sous le hero
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolledPastHero(latest > 40);

    if (mobileOpen || prefersReduced) {
      setHiddenOnScroll(false);
      lastScrollY.current = latest;
      return;
    }

    const delta = latest - lastScrollY.current;
    if (latest > 100 && delta > 6) {
      setHiddenOnScroll(true);
    } else if (delta < -6 || latest <= 100) {
      setHiddenOnScroll(false);
    }
    lastScrollY.current = latest;
  });

  const navLinks = [
    { href: "/works", label: t.nav.works, active: pathname.startsWith(`/${lang}/works`) },
    { href: "/clients", label: t.nav.clients, active: pathname.startsWith(`/${lang}/clients`) },
    { href: "/services", label: t.nav.services, active: pathname.startsWith(`/${lang}/services`) },
    { href: "/about", label: t.nav.about, active: pathname.startsWith(`/${lang}/about`) },
    { href: "/contact", label: t.nav.contact, active: pathname.startsWith(`/${lang}/contact`) },
  ];

  // Calcule la position exacte du bouton hamburger pour l effet circle()
  const handleToggleMobile = () => {
    if (triggerBtnRef.current) {
      const rect = triggerBtnRef.current.getBoundingClientRect();
      setTriggerOrigin({
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      });
    }
    setOpenedOnPath((prev) => (prev === pathname ? null : pathname));
  };

  const surfaceClasses = isDark
    ? scrolledPastHero
      ? "bg-dark-surface/85 backdrop-blur-md border-dark-outline text-dark-on-surface"
      : "bg-dark-surface border-dark-outline text-dark-on-surface"
    : scrolledPastHero
    ? "bg-light-surface/85 backdrop-blur-md border-warm-grey-border text-light-on-surface"
    : "bg-light-surface border-warm-grey-border text-light-on-surface";

  return (
    <>
      <motion.header
        animate={{ y: hiddenOnScroll && !mobileOpen ? "-100%" : "0%" }}
        transition={{
          duration: prefersReduced ? 0.01 : MOTION_DURATIONS.fast,
          ease: MOTION_EASE,
        }}
        className={`sticky top-0 z-[55] border-b transition-colors duration-300 pt-[env(safe-area-inset-top)] ${surfaceClasses}`}
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
          {/* Logo i-tech a gauche */}
          <Link
            href="/"
            className="flex items-center gap-gutter-xs shrink-0 min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
          >
            <Image
              src={
                isDark
                  ? "/images/itech%20logo%20blanc.png"
                  : "/images/LOGO%20ITECH-PNG.png"
              }
              alt="i-tech"
              width={821}
              height={376}
              sizes="(max-width: 1024px) 140px, 180px"
              className={`${isDark ? "" : "site-logo"} h-12 w-auto`}
            />
          </Link>

          <div className="ml-auto flex items-center gap-gutter-md lg:gap-gutter-lg">
            {/* Navigation desktop avec soulignement cyan anime */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`link-underline-cyan py-1 font-label text-label-lg transition-colors duration-hover-sweep ${
                    item.active
                      ? isDark
                        ? "text-dark-on-surface is-active"
                        : "text-light-on-surface is-active"
                      : isDark
                      ? "text-dark-on-surface-variant hover:text-dark-on-surface"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Controles a droite : switch langue + CTA + bouton carre morphing mobile */}
            <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Switch language between English and French"
                className={`hidden lg:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-none border px-2.5 font-mono text-label-sm uppercase hover:border-sky-cyan transition-colors duration-hover-sweep shrink-0 cursor-pointer active:scale-[0.97] ${
                  isDark
                    ? "border-dark-outline text-dark-on-surface"
                    : "border-warm-grey-border text-light-on-surface"
                }`}
              >
                {lang.toUpperCase()}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  lang === "fr"
                    ? isDark
                      ? "Activer le thème clair"
                      : "Activer le thème sombre"
                    : isDark
                      ? "Switch to light theme"
                      : "Switch to dark theme"
                }
                title={
                  lang === "fr"
                    ? isDark
                      ? "Thème clair"
                      : "Thème sombre"
                    : isDark
                      ? "Light theme"
                      : "Dark theme"
                }
                className={`hidden lg:inline-flex items-center justify-center min-w-[44px] min-h-[44px] border transition-colors duration-hover-sweep cursor-pointer active:scale-[0.97] ${
                  isDark
                    ? "border-dark-outline text-dark-on-surface hover:border-sky-cyan"
                    : "border-warm-grey-border text-light-on-surface hover:border-sky-cyan"
                }`}
              >
                <Icon name={isDark ? "light_mode" : "dark_mode"} className="h-5 w-5" />
              </button>

              <Link
                href="/contact"
                className={`btn-cyan-sweep hidden lg:inline-flex items-center justify-center min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 transition-colors duration-hover-sweep ease-hover-sweep active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "hover:bg-pure-white hover:text-obsidian-black focus-visible:outline-sky-cyan"
                    : "hover:bg-obsidian-black hover:text-pure-white focus-visible:outline-obsidian-black"
                }`}
              >
                {t.nav.startProject}
              </Link>

              {/* Declencheur carre 0px du menu mobile avec morphing 2 lignes -> X */}
              <button
                ref={triggerBtnRef}
                type="button"
                onClick={handleToggleMobile}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-dialog"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`lg:hidden relative w-11 h-11 rounded-none border flex flex-col items-center justify-center gap-[6px] cursor-pointer active:scale-[0.97] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan ${
                  mobileOpen
                    ? "border-sky-cyan bg-sky-cyan text-obsidian-black"
                    : isDark
                    ? "border-dark-outline text-dark-on-surface hover:border-sky-cyan"
                    : "border-warm-grey-border text-light-on-surface hover:border-sky-cyan"
                }`}
              >
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: 45, y: 4 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: prefersReduced ? 0.05 : 0.3, ease: MOTION_EASE }}
                  className="w-5 h-[2px] bg-current block origin-center"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: -45, y: -4 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: prefersReduced ? 0.05 : 0.3, ease: MOTION_EASE }}
                  className="w-5 h-[2px] bg-current block origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile plein ecran */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setOpenedOnPath(null)}
        triggerRef={triggerBtnRef}
        origin={triggerOrigin}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        navItems={navLinks}
      />
    </>
  );
}
