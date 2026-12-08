"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useLanguage } from "@/components/LanguageProvider";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { Magnetic, Reveal } from "@/components/motion";

export function HomeHero() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const heroInView = useInView(heroRef, { amount: 0.05 });

  return (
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

      <div
        aria-hidden="true"
        className="hero-blob-cyan pointer-events-none absolute -top-24 -right-24 hidden h-[420px] w-[420px] sm:block lg:h-[620px] lg:w-[620px]"
      />
      <div
        aria-hidden="true"
        className="hero-blob-soft pointer-events-none absolute bottom-0 left-1/4 hidden h-[360px] w-[360px] sm:block lg:h-[480px] lg:w-[480px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h1 className="mb-gutter-lg font-display text-display-xl-mobile text-balance text-light-on-surface md:text-display-lg">
              {t.home.heroH1Pre}{" "}
              <span className="text-sky-cyan">{t.home.heroH1Accent}</span>{" "}
              {t.home.heroH1Post}
            </h1>
          </div>
        </div>

        <div className="mt-gutter-md grid max-w-5xl grid-cols-1 items-center gap-gutter-lg lg:grid-cols-12">
          <Reveal immediate delay={0.14} className="lg:col-span-6 lg:col-start-1">
            <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
              {t.home.heroSub}
            </p>
          </Reveal>

          <Reveal
            immediate
            delay={0.22}
            className="flex flex-wrap items-center gap-gutter-sm lg:col-span-6 lg:justify-end"
          >
            <Magnetic>
              <Link
                href="/contact"
                className="btn-cyan-sweep inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-none bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black active:scale-[0.97]"
              >
                {t.nav.startProject}
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                href="/works"
                className="btn-cyan-sweep inline-flex min-h-[44px] items-center justify-center rounded-none border border-obsidian-black bg-pure-white px-gutter-lg py-gutter-sm font-label text-label-lg text-obsidian-black transition-colors duration-hover-sweep ease-hover-sweep hover:border-sky-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-cyan active:scale-[0.97]"
              >
                {t.home.ctaWorks}
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
