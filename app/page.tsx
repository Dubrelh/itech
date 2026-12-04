"use client";

// Page d accueil : Hero anime, cartes projets en colonne sur mobile, preview crossfade desktop, Stagger & Parallax
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { PROJECTS } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { useLanguage } from "@/components/LanguageProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Icon } from "@/components/Icon";
import {
  ImageReveal,
  MOTION_DURATIONS,
  MOTION_EASE,
  Magnetic,
  Parallax,
  Reveal,
  ScrollDrift,
  ScrollZoomMedia,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const heroInView = useInView(heroRef, { amount: 0.05 });

  // Les 3 projets mis en avant sur la page d accueil
  const featuredWorks = PROJECTS.slice(0, 3);
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const activeWork = featuredWorks[activeWorkIdx];

  return (
    <main id="top" className="flex-1 overflow-x-clip">
      <CustomCursor variant="cyan" />

      {/* SECTION HERO */}
      <section
        ref={heroRef}
        className={`relative overflow-hidden bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-section border-b border-warm-grey-border ${
          !heroInView || prefersReduced ? "hero-blobs-paused" : ""
        }`}
      >
        {/* Halos d ambiance cyan et bleu doux (transform uniquement, mis en pause hors ecran) */}
        <div
          aria-hidden="true"
          className="hero-blob-cyan pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] lg:w-[620px] lg:h-[620px] hidden sm:block"
        />
        <div
          aria-hidden="true"
          className="hero-blob-soft pointer-events-none absolute bottom-0 left-1/4 w-[360px] h-[360px] lg:w-[480px] lg:h-[480px] hidden sm:block"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-10">
              <Reveal immediate>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-md">
                  {t.home.heroEyebrow}
                </span>
              </Reveal>

              {/* Titre LCP : masque fluide sur chaque segment */}
              <h1 className="font-display text-display-xl-mobile md:text-display-lg lg:text-display-xl text-light-on-surface text-balance mb-gutter-lg">
                <TextReveal
                  as="span"
                  text={t.home.heroH1Pre}
                  immediate
                  className="inline"
                />
                <motion.span
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_DURATIONS.base,
                    delay: 0.06,
                    ease: MOTION_EASE,
                  }}
                  className="bg-sky-cyan text-obsidian-black px-2 inline-block"
                >
                  {t.home.heroH1Accent}
                </motion.span>
                <TextReveal
                  as="span"
                  text={t.home.heroH1Post}
                  immediate
                  delay={0.1}
                  className="inline"
                />
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mt-gutter-md items-center">
            <Reveal immediate delay={0.14} className="lg:col-span-6 lg:col-start-1">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {t.home.heroSub}
              </p>
            </Reveal>

            <Reveal
              immediate
              delay={0.22}
              className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-gutter-sm"
            >
              <Magnetic>
                <Link
                  href="/contact"
                  className="btn-cyan-sweep inline-flex items-center justify-center min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black"
                >
                  {t.nav.startProject}
                </Link>
              </Magnetic>

              <Magnetic>
                <Link
                  href="/works"
                  className="btn-cyan-sweep inline-flex items-center justify-center min-h-[44px] rounded-none bg-pure-white text-obsidian-black border border-obsidian-black px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-hover-sweep ease-hover-sweep hover:border-sky-cyan active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan"
                >
                  {t.home.ctaWorks}
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BANDEAU DEFILANT DES 4 DOMAINES */}
      <section
        aria-label="Service domains ticker"
        className="bg-light-surface-dim border-b border-warm-grey-border py-gutter-md overflow-hidden"
      >
        <div className="marquee-track items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-gutter-xl pr-gutter-xl"
            >
              {t.home.marqueeItems.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center gap-gutter-xl">
                  <span className="font-display text-headline-md-mobile lg:text-headline-md text-light-on-surface whitespace-nowrap">
                    {item}
                  </span>
                  <span
                    className="w-2.5 h-2.5 bg-sky-cyan inline-block shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 01 — PROJETS PHARES (CARTES EN COLONNE MOBILE + LISTE & PREVIEW DESKTOP) */}
      <section
        id="works"
        className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-xs">
                  {t.home.worksIdx}
                </span>
              </Reveal>
              <TextReveal
                as="h2"
                text={t.home.worksTitle}
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              />
            </div>
            <SlideReveal direction="right" className="lg:col-span-7 flex lg:justify-end">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                {t.home.worksDesc}
              </p>
            </SlideReveal>
          </div>

          {/* Cartes projets alignees en colonne unique sur mobile */}
          <Stagger className="lg:hidden grid grid-cols-1 gap-gutter-lg">
            {featuredWorks.map((work, idx) => (
              <StaggerItem key={work.id}>
                <Link
                  href={`/works?project=${work.id}`}
                  className="card-interactive block rounded-card bg-warm-grey-light border border-warm-grey-border p-4 flex flex-col gap-3"
                >
                  <ImageReveal className="rounded-media overflow-hidden aspect-[16/10] bg-obsidian-black relative">
                    <Image
                      src={work.image}
                      alt={work.imageAlt}
                      fill
                      sizes="100vw"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className="object-cover"
                    />
                  </ImageReveal>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-label-sm uppercase text-primary-40">
                      0{idx + 1} / {work.shortTag[lang]}
                    </span>
                    <Icon name="arrow_forward" className="w-4 h-4 text-obsidian-black" />
                  </div>
                  <h3 className="font-display text-headline-md-mobile text-light-on-surface">
                    {work.title}
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Liste interactive + apercu crossfade & parallax sur desktop */}
          <div className="hidden lg:grid grid-cols-12 gap-gutter-xl items-start">
            <Stagger className="col-span-7 border-t border-warm-grey-border">
              {featuredWorks.map((work, idx) => {
                const isActive = idx === activeWorkIdx;
                return (
                  <StaggerItem key={work.id}>
                    <Link
                      href={`/works?project=${work.id}`}
                      data-cursor="View"
                      onMouseEnter={() => setActiveWorkIdx(idx)}
                      onFocus={() => setActiveWorkIdx(idx)}
                      className={`work-row-soft ${
                        isActive ? "is-active" : ""
                      } group block border-b border-warm-grey-border py-gutter-lg px-gutter-sm transition-colors duration-hover-sweep`}
                    >
                      <div className="flex items-center justify-between gap-gutter-md">
                        <div>
                          <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-xs">
                            0{idx + 1} / {work.shortTag[lang]}
                          </span>
                          <h3 className="font-display text-display-md text-light-on-surface group-hover:translate-x-2 transition-transform duration-hover-sweep ease-hover-sweep">
                            {work.title}
                          </h3>
                        </div>
                        <Icon
                          name="arrow_forward"
                          className="w-6 h-6 text-obsidian-black shrink-0 group-hover:translate-x-1 transition-transform duration-hover-sweep"
                        />
                      </div>
                    </Link>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Parallax offset={20} className="col-span-5">
              <ImageReveal>
                <article className="rounded-card bg-warm-grey-light border border-warm-grey-border p-gutter-md flex flex-col gap-gutter-sm">
                  <Link
                    href={`/works?project=${activeWork.id}`}
                    className="rounded-media overflow-hidden aspect-[16/10] bg-obsidian-black relative block"
                  >
                    <ScrollZoomMedia className="w-full h-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeWork.id}
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 1.05 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.98 }
                          }
                          transition={{
                            duration: MOTION_DURATIONS.fast,
                            ease: MOTION_EASE,
                          }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={activeWork.image}
                            alt={activeWork.imageAlt}
                            fill
                            sizes="40vw"
                            placeholder="blur"
                            blurDataURL={BLUR_DATA_URL}
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </ScrollZoomMedia>
                  </Link>
                  <div className="flex items-center justify-between pt-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
                      {activeWork.homeCaption[lang]}
                    </span>
                    <span className="w-2 h-2 bg-sky-cyan inline-block" aria-hidden="true" />
                  </div>
                </article>
              </ImageReveal>
            </Parallax>
          </div>
        </div>
      </section>

      {/* 02 — GRILLE DES 4 PILIERS DE SERVICES */}
      <section
        id="services"
        className="bg-light-surface-dim py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-xs">
                  {t.home.servicesIdx}
                </span>
              </Reveal>
              <TextReveal
                as="h2"
                text={t.home.servicesTitle}
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              />
            </div>
            <SlideReveal direction="right" className="lg:col-span-6 flex lg:justify-end">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                {t.home.servicesSub}
              </p>
            </SlideReveal>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {t.home.domains.map((dom, idx) => (
              <StaggerItem key={dom.code}>
                <ScrollDrift distance={idx % 2 === 0 ? -8 : 8} className="h-full">
                  <article
                    data-cursor="Subscribe"
                    className="card-interactive h-full rounded-card bg-pure-white border border-warm-grey-border p-gutter-lg flex flex-col justify-between gap-gutter-lg"
                  >
                    <header>
                      <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-sm">
                        {dom.code}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-xs">
                        {dom.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {dom.desc}
                      </p>
                    </header>
                    <footer className="pt-gutter-sm border-t border-warm-grey-border flex items-center justify-between">
                      <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
                        {dom.badge}
                      </span>
                      <Link
                        href={dom.href}
                        className="link-underline-cyan inline-flex items-center min-h-[44px] font-label text-label-lg text-obsidian-black hover:text-primary-40 transition-colors"
                      >
                        {t.home.subscribeArrow}
                      </Link>
                    </footer>
                  </article>
                </ScrollDrift>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 03 — CHIFFRES CLES */}
      <section
        id="clients"
        className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <Reveal className="mb-gutter-xl flex items-center justify-between gap-gutter-md">
            <span className="font-mono text-label-sm uppercase text-warm-grey-muted block">
              {t.home.statsIdx}
            </span>
            <Link
              href="/clients"
              className="link-underline-cyan inline-flex items-center min-h-[44px] font-label text-label-lg text-obsidian-black hover:text-primary-40 transition-colors"
            >
              {t.nav.clients} →
            </Link>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-warm-grey-border divide-y md:divide-y-0 md:divide-x divide-warm-grey-border">
            <StaggerItem className="py-gutter-xl md:pr-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums mb-gutter-xs">
                12<span className="text-primary-40">+</span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statYears}
              </p>
            </StaggerItem>

            <StaggerItem className="py-gutter-xl md:px-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums mb-gutter-xs">
                148
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statProjects}
              </p>
            </StaggerItem>

            <StaggerItem className="py-gutter-xl md:pl-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface tabular-nums mb-gutter-xs">
                64<span className="text-primary-40">+</span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statClients}
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* 04 — SECTION CTA NOIRE */}
      <section
        id="contact"
        className="bg-dark-surface text-dark-on-surface py-section-mobile lg:py-section border-b border-dark-outline"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="font-mono text-label-sm uppercase text-sky-cyan block mb-gutter-md">
                  {t.home.ctaIdx}
                </span>
              </Reveal>
              <TextReveal
                as="h2"
                mode="words"
                text={t.home.ctaHeadline}
                className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance"
              />
            </div>
            <SlideReveal direction="right" className="lg:col-span-4 flex flex-col items-start lg:items-end gap-gutter-md">
              <p className="font-body text-body-md text-dark-on-surface-variant lg:text-right max-w-sm">
                {t.home.ctaSub}
              </p>
              <Magnetic>
                <Link
                  href="/contact"
                  className="btn-cyan-sweep inline-flex items-center justify-center min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 transition-colors duration-hover-sweep ease-hover-sweep hover:bg-pure-white hover:text-obsidian-black active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan"
                >
                  {t.nav.startProject}
                </Link>
              </Magnetic>
            </SlideReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
