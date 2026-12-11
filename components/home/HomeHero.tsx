"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { Magnetic } from "@/components/motion";
import { Carousel } from "@/components/ui/Carousel";
import { getProjectBySlug } from "@/data/projects";

const heroSlides = [
  {
    image: "/images/itech-background.png",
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
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="relative flex h-[80svh] items-center overflow-hidden bg-light-surface py-gutter-md sm:py-gutter-md lg:py-gutter-lg">
      <Carousel
        mode="crossfade"
        autoplay
        intervalMs={5000}
        showControls={false}
        pauseOnInteraction={false}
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
            <div className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 sm:h-32 lg:h-40" />
            {slide.serviceHref ? (
              <Link
                href={slide.serviceHref}
                className="absolute bottom-[calc(env(safe-area-inset-bottom)+82px)] left-page-margin-mobile z-20 inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white/95 px-gutter-sm font-display text-label-sm text-obsidian-black backdrop-blur-sm lg:bottom-gutter-lg lg:left-page-margin"
              >
                {slide.label[lang]}
              </Link>
            ) : (
              <Link
                href={slide.href}
                className="absolute bottom-[calc(env(safe-area-inset-bottom)+82px)] left-page-margin-mobile z-20 inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white/95 px-gutter-sm font-display text-label-sm text-obsidian-black backdrop-blur-sm lg:bottom-gutter-lg lg:left-page-margin"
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
            className="max-w-3xl lg:w-7/12"
          >
            <h1 className="max-w-[16ch] font-display text-display-lg-mobile text-balance text-light-on-surface sm:text-display-md">
              {heroSlides[activeSlide].caption[lang]}
            </h1>
            <p className="mt-gutter-xs max-w-prose text-pretty font-display text-body-md text-light-on-surface-variant">
              {heroSlides[activeSlide].description[lang]}
            </p>
            <div className="mt-gutter-sm flex flex-wrap items-center gap-gutter-xs">
              <Magnetic>
                <Link
                  href={heroSlides[activeSlide].href}
                  className="btn-cyan-sweep inline-flex min-h-[44px] items-center justify-center gap-2 bg-sky-cyan px-gutter-sm py-gutter-xs font-display text-label-lg text-obsidian-black transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black sm:px-gutter-md"
                >
                  {heroSlides[activeSlide].link[lang]}
                  <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href={heroSlides[activeSlide].serviceHref ?? "/contact"}
                  className="btn-cyan-sweep inline-flex min-h-[44px] items-center justify-center border border-obsidian-black bg-pure-white/75 px-gutter-sm py-gutter-xs font-display text-label-lg text-obsidian-black backdrop-blur-sm transition-colors duration-hover-sweep ease-hover-sweep hover:border-sky-cyan active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan sm:px-gutter-md"
                >
                  {heroSlides[activeSlide].serviceHref
                    ? lang === "fr"
                      ? "Découvrir le service"
                      : "Explore the service"
                    : lang === "fr"
                      ? "Nous contacter"
                      : "Contact us"}
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
