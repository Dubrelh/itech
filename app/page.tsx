"use client";

// Page d accueil : hero anime, galerie de projets et sections adaptatives
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { PROJECTS } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { useLanguage } from "@/components/LanguageProvider";
import { CustomCursor } from "@/components/CustomCursor";
import {
  ImageReveal,
  MOTION_EASE,
  Magnetic,
  Reveal,
  ScrollDrift,
  ScrollZoomMedia,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

function AnimatedCount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      count.set(value);
      return;
    }

    const animation = animate(0, value, {
      duration: 1.4,
      ease: MOTION_EASE,
      onUpdate: (latest) => count.set(latest),
    });
    return () => animation.stop();
  }, [count, inView, prefersReduced, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function HomePage() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const heroInView = useInView(heroRef, { amount: 0.05 });

  const featuredWorks = PROJECTS.slice(0, 3);

  return (
    <main id="top" className="flex-1 overflow-x-clip">
      <CustomCursor variant="cyan" />

      {/* SECTION HERO */}
      <section
        ref={heroRef}
        className={`relative flex min-h-[680px] items-center overflow-hidden bg-light-surface py-section-mobile lg:min-h-[calc(100svh-5rem)] lg:py-section border-b border-warm-grey-border ${
          !heroInView || prefersReduced ? "hero-blobs-paused" : ""
        }`}
      >
        <div
          className="absolute right-0 top-0 h-[78%] w-[92%] sm:h-full sm:w-[82%] lg:inset-y-0 lg:h-auto lg:w-[64%]"
          aria-hidden="true"
        >
          <Image
            src="/images/iteh%20background.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 65vw"
            className="hero-tech-image object-cover object-[72%_center]"
          />
          <div className="hero-tech-overlay absolute inset-0" />
        </div>

        {/* Halos d ambiance cyan et bleu doux (transform uniquement, mis en pause hors ecran) */}
        <div
          aria-hidden="true"
          className="hero-blob-cyan pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] lg:w-[620px] lg:h-[620px] hidden sm:block"
        />
        <div
          aria-hidden="true"
          className="hero-blob-soft pointer-events-none absolute bottom-0 left-1/4 w-[360px] h-[360px] lg:w-[480px] lg:h-[480px] hidden sm:block"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-9">
              {/* Titre principal avec le mot cle mis en couleur */}
              <h1 className="font-display text-display-xl-mobile md:text-display-lg text-light-on-surface text-balance mb-gutter-lg">
                {t.home.heroH1Pre}
                {" "}
                <span className="text-sky-cyan">
                  {t.home.heroH1Accent}
                </span>
                {" "}
                {t.home.heroH1Post}
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mt-gutter-md items-center max-w-5xl">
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

      {/* PROJETS PHARES */}
      <section
        id="works"
        className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <div className="lg:col-span-5">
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

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-mobile">
            {featuredWorks.map((work, idx) => (
              <StaggerItem key={work.id}>
                <Link
                  href={`/works?project=${work.id}`}
                  data-cursor="View"
                  className="gallery-card card-interactive group flex w-full flex-col items-center gap-gutter-md text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
                >
                  <ImageReveal
                    delay={idx < 2 ? idx * 0.08 : 0}
                    className="relative w-full aspect-[16/10] overflow-hidden border border-warm-grey-border bg-warm-grey-light transition-colors group-hover:border-sky-cyan"
                  >
                    <ScrollZoomMedia className="w-full h-full">
                      <Image
                        src={work.image}
                        alt={work.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className="gallery-card-img object-cover"
                      />
                    </ScrollZoomMedia>
                  </ImageReveal>
                  <div className="flex flex-col items-center gap-1">
                    <h3 className="font-mono text-label-lg uppercase tracking-wider text-light-on-surface transition-colors group-hover:text-sky-cyan">
                      {work.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {work.client[lang].replace(/^CLIENT\s*:\s*/i, "")} ·{" "}
                      {work.domainLabel[lang]}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* GRILLE DES 4 PILIERS DE SERVICES */}
      <section
        id="services"
        className="bg-light-surface-dim py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <div className="lg:col-span-6">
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

      {/* CHIFFRES CLES */}
      <section
        id="clients"
        className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <Reveal className="mb-gutter-xl flex items-center justify-between gap-gutter-md">
            <Link
              href="/clients"
              className="link-underline-cyan inline-flex items-center min-h-[44px] font-label text-label-lg text-obsidian-black hover:text-primary-40 transition-colors"
            >
              {t.nav.clients} →
            </Link>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-warm-grey-border divide-y md:divide-y-0 md:divide-x divide-warm-grey-border">
            <StaggerItem className="py-gutter-xl md:pr-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-sky-cyan tabular-nums mb-gutter-xs">
                <AnimatedCount value={7} />
                <span className="text-primary-40">+</span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statYears}
              </p>
            </StaggerItem>

            <StaggerItem className="py-gutter-xl md:px-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-sky-cyan tabular-nums mb-gutter-xs">
                <AnimatedCount value={150} />
                <span className="text-primary-40">+</span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statClients}
              </p>
            </StaggerItem>

            <StaggerItem className="py-gutter-xl md:pl-gutter-xl">
              <div className="font-display text-display-lg-mobile lg:text-display-lg text-sky-cyan tabular-nums mb-gutter-xs">
                <AnimatedCount value={300} />
                <span className="text-primary-40">+</span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {t.home.statProjects}
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* SECTION CTA */}
      <section
        id="contact"
        className="bg-dark-surface text-dark-on-surface py-section-mobile lg:py-section border-b border-dark-outline"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-8">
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
