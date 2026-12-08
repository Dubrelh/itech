"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { Magnetic, Reveal } from "@/components/motion";
import { Carousel } from "@/components/ui/Carousel";
import { getProjectBySlug } from "@/data/projects";

const heroSlides = [
  {
    image: "/images/iteh%20background.png",
    alt: "",
    label: { en: "i-tech · Our approach", fr: "i-tech · Notre approche" },
    caption: {
      en: "Understand before building.",
      fr: "Comprendre avant de construire.",
    },
    description: {
      en: "Every i-tech solution starts with listening, assessing and planning.",
      fr: "Chaque solution i-tech commence par l'écoute, l'analyse et la planification.",
    },
    link: { en: "About us", fr: "À propos de nous" },
    href: "/about",
  },
  {
    image: getProjectBySlug("the-yard-cctv-installation")?.images[0]?.src ?? "",
    alt: getProjectBySlug("the-yard-cctv-installation")?.images[0]?.alt ?? {
      en: "",
      fr: "",
    },
    label: { en: "A · CCTV installation", fr: "A · Vidéosurveillance" },
    caption: {
      en: "From the cable in the wall to the platform on the screen.",
      fr: "Du câble dans le mur à la plateforme à l'écran.",
    },
    description: {
      en: "Infrastructure, software, digital presence and brand identity: one team.",
      fr: "Infrastructure, logiciel, présence digitale et identité de marque : une seule équipe.",
    },
    link: { en: "Explore our services", fr: "Découvrir nos services" },
    href: "/services",
    serviceHref: "/services/it-infrastructure/cctv-alarm-systems",
  },
  {
    image:
      getProjectBySlug("port-autonome-douala-access-control")?.images[0]?.src ?? "",
    alt: getProjectBySlug("port-autonome-douala-access-control")?.images[0]?.alt ?? {
      en: "",
      fr: "",
    },
    label: { en: "A · Access control", fr: "A · Contrôle d’accès" },
    caption: {
      en: "Tailored to your activity and your budget.",
      fr: "Adapté à votre activité et à votre budget.",
    },
    description: {
      en: "We recommend a scope and options that make sense for you.",
      fr: "Nous recommandons un périmètre et des options qui ont du sens pour vous.",
    },
    link: { en: "Needs assessment", fr: "Évaluation des besoins" },
    href: "/services/it-infrastructure/it-needs-assessment",
    serviceHref: "/services/it-infrastructure/access-control",
  },
  {
    image:
      getProjectBySlug("ice-arkay-network-maintenance")?.images[0]?.src ?? "",
    alt: getProjectBySlug("ice-arkay-network-maintenance")?.images[0]?.alt ?? {
      en: "",
      fr: "",
    },
    label: { en: "A · Network maintenance", fr: "A · Maintenance réseau" },
    caption: {
      en: "Selected equipment, support by your side.",
      fr: "Des équipements sélectionnés, un support à vos côtés.",
    },
    description: {
      en: "Equipment chosen for its intended use, with installation, maintenance and follow-up.",
      fr: "Matériel choisi selon l'usage prévu, avec installation, maintenance et suivi.",
    },
    link: { en: "View our works", fr: "Voir nos réalisations" },
    href: "/works",
    serviceHref: "/services/it-infrastructure/network-design-administration",
  },
];

export function HomeHero() {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-warm-grey-border bg-light-surface py-gutter-xl sm:py-section-mobile lg:min-h-[calc(100svh-5rem)] lg:py-section">
      <Carousel
        mode="crossfade"
        autoplay
        intervalMs={6000}
        ariaLabel={
          lang === "fr"
            ? "Présentation et interventions i-tech"
            : "i-tech introduction and installations"
        }
        onActiveChange={setActiveSlide}
        className="absolute inset-0"
      >
        {heroSlides.map((slide, index) => (
          <div key={slide.label.en} className="absolute inset-0">
            {slide.image && (
              <Image
                src={slide.image}
                alt=""
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="hero-carousel-image object-cover object-center"
              />
            )}
            <div className="hero-tech-overlay absolute inset-0" />
            {slide.serviceHref ? (
              <Link
                href={slide.serviceHref}
                className="absolute bottom-[calc(env(safe-area-inset-bottom)+82px)] left-page-margin-mobile z-20 inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white/95 px-gutter-sm font-mono text-label-sm text-obsidian-black backdrop-blur-sm lg:bottom-gutter-lg lg:left-page-margin"
              >
                {slide.label[lang]}
              </Link>
            ) : (
              <Link
                href={slide.href}
                className="absolute bottom-[calc(env(safe-area-inset-bottom)+82px)] left-page-margin-mobile z-20 inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white/95 px-gutter-sm font-mono text-label-sm text-obsidian-black backdrop-blur-sm lg:bottom-gutter-lg lg:left-page-margin"
              >
                {slide.label[lang]}
              </Link>
            )}
          </div>
        ))}
      </Carousel>

      <div
        aria-hidden="true"
        className="hero-blob-cyan pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[420px] sm:block lg:h-[620px] lg:w-[620px]"
      />
      <div
        aria-hidden="true"
        className="hero-blob-soft pointer-events-none absolute bottom-0 left-1/4 hidden h-[360px] w-[360px] sm:block lg:h-[480px] lg:w-[480px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="grid items-center gap-gutter-md lg:grid-cols-12 lg:gap-gutter-xl">
          <div className="lg:col-span-7">
            <Reveal immediate delay={0.05}>
              <h1 className="mb-gutter-sm font-display text-display-xl-mobile text-balance text-light-on-surface sm:mb-gutter-md md:text-display-lg">
                {t.home.heroH1Pre}{" "}
                <span className="text-sky-cyan">{t.home.heroH1Accent}</span>{" "}
                {t.home.heroH1Post}
              </h1>
              <p className="hidden max-w-prose text-pretty font-body text-body-md text-light-on-surface-variant sm:block sm:text-body-lg">
                {t.home.heroSub}
              </p>
            </Reveal>

            <Reveal
              immediate
              delay={0.15}
              className="mt-gutter-sm flex flex-wrap items-center gap-2 sm:mt-gutter-md sm:gap-gutter-sm"
            >
              <Magnetic>
                <Link
                  href="/contact"
                  className="btn-cyan-sweep inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap bg-sky-cyan px-gutter-sm py-gutter-sm font-label text-label-lg text-obsidian-black transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black active:scale-[0.97] sm:px-gutter-md"
                >
                  {t.nav.startProject}
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/works"
                  className="btn-cyan-sweep inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap border border-obsidian-black bg-pure-white px-gutter-sm py-gutter-sm font-label text-label-lg text-obsidian-black transition-colors duration-hover-sweep ease-hover-sweep hover:border-sky-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan active:scale-[0.97] sm:px-gutter-md"
                >
                  {t.home.ctaWorks}
                </Link>
              </Magnetic>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: 22, clipPath: "inset(0 0 15% 0)" }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -12, clipPath: "inset(0 0 15% 0)" }
                }
                transition={{
                  duration: prefersReduced ? 0.15 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-gutter-xs max-w-xl border border-warm-grey-border bg-pure-white/95 p-gutter-sm shadow-[0_16px_48px_rgba(10,10,10,.08)] backdrop-blur-sm sm:mt-gutter-sm sm:p-gutter-lg lg:mt-0 lg:w-[min(100%,520px)]"
              >
                <p className="font-mono text-label-sm uppercase text-primary-40">
                  {String(activeSlide + 1).padStart(2, "0")} / 04
                </p>
                <h2 className="mt-1 font-display text-title-lg text-light-on-surface sm:mt-gutter-sm sm:text-headline-md">
                  {heroSlides[activeSlide].caption[lang]}
                </h2>
                <p className="mt-gutter-xs text-body-md text-light-on-surface-variant">
                  {heroSlides[activeSlide].description[lang]}
                </p>
                <Link
                  href={heroSlides[activeSlide].href}
                  className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-label text-label-lg text-light-on-surface sm:mt-gutter-sm"
                >
                  {heroSlides[activeSlide].link[lang]}
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
