"use client";

// Page About : texte mot par mot, portraits scroll-zoom, glissements lateraux et vraie carte Google Maps Douala
import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/blur";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocationMap } from "@/components/LocationMap";
import {
  ImageReveal,
  Magnetic,
  Reveal,
  ScrollZoomMedia,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

function EditorialPortraitSvg({ variant, label }: { variant: "olivier" | "clarisse"; label: string }) {
  return (
    <svg
      viewBox="0 0 360 480"
      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-hover-sweep ease-hover-sweep"
      role="img"
      aria-label={label}
    >
      <rect width="360" height="480" fill="#F4F5F6" />
      <rect
        x="24"
        y="24"
        width="312"
        height="432"
        fill="none"
        stroke="#D9DCDF"
        strokeWidth="1.5"
      />
      {variant === "olivier" ? (
        <>
          <circle cx="180" cy="170" r="64" fill="#0A0A0A" />
          <path d="M68 456 C68 320, 292 320, 292 456 Z" fill="#0A0A0A" />
          <rect x="148" y="346" width="64" height="10" fill="#34C1FA" />
          <rect x="260" y="56" width="44" height="44" fill="#34C1FA" />
        </>
      ) : (
        <>
          <circle cx="180" cy="166" r="58" fill="#0A0A0A" />
          <circle cx="222" cy="140" r="24" fill="#34C1FA" />
          <path d="M76 456 C86 318, 274 318, 284 456 Z" fill="#0A0A0A" />
          <line x1="48" y1="72" x2="128" y2="72" stroke="#34C1FA" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <main id="about-top" className="flex-1 overflow-x-clip">
      {/* 01 — PHILOSOPHIE (MOT PAR MOT) */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <Reveal immediate>
            <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-md">
              {t.about.eyebrow}
            </span>
          </Reveal>
          <TextReveal
            as="h1"
            mode="words"
            text={t.about.philosophyTitle}
            immediate
            className="font-display text-display-lg-mobile lg:text-display-xl text-light-on-surface text-balance max-w-6xl"
          />
        </div>
      </section>

      {/* 02 — VISION */}
      <section className="bg-light-surface-dim py-section-mobile lg:py-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <SlideReveal direction="left" className="lg:col-span-4">
              <span className="font-mono text-label-sm uppercase text-primary-40 block mb-gutter-xs">
                {t.about.visionEyebrow}
              </span>
              <TextReveal
                as="h2"
                text={t.about.visionTitle}
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              />
            </SlideReveal>
            <SlideReveal direction="right" delay={0.1} className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {t.about.visionP1}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.about.visionP2}
              </p>
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* 03 — EQUIPE (PORTRAITS SCROLL-ZOOM + CASCADE) */}
      <section className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-xs">
                  {t.about.teamEyebrow}
                </span>
              </Reveal>
              <TextReveal
                as="h2"
                text={t.about.teamTitle}
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              />
            </div>
            <Reveal delay={0.1} className="lg:col-span-6 lg:text-right">
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.about.teamHint}
              </p>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.id}>
                <article className="card-interactive group flex flex-col gap-gutter-md p-2 border border-transparent">
                  <ImageReveal className="rounded-media overflow-hidden aspect-[3/4] bg-light-surface-dim border border-warm-grey-border relative">
                    <ScrollZoomMedia className="w-full h-full">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          placeholder="blur"
                          blurDataURL={BLUR_DATA_URL}
                          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-hover-sweep ease-hover-sweep"
                        />
                      ) : (
                        <EditorialPortraitSvg
                          variant={member.id === "olivier" ? "olivier" : "clarisse"}
                          label={member.alt}
                        />
                      )}
                    </ScrollZoomMedia>
                  </ImageReveal>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {member.name}
                    </h3>
                    <p className="font-body text-body-md text-primary-40">
                      {member.role[lang]}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                      {member.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-none border border-warm-grey-border px-2 py-0.5 font-mono text-label-sm uppercase text-warm-grey-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 04 — VALEURS (BANDE SOMBRE) */}
      <section className="bg-dark-surface text-dark-on-surface py-section-mobile lg:py-section border-b border-dark-outline">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="mb-gutter-xl">
            <Reveal>
              <span className="font-mono text-label-sm uppercase text-sky-cyan block mb-gutter-xs">
                {t.about.valuesEyebrow}
              </span>
            </Reveal>
            <TextReveal
              as="h2"
              text={t.about.valuesTitle}
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface"
            />
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-dark-outline divide-y md:divide-y-0 md:divide-x divide-dark-outline">
            {t.about.values.map((val, idx) => {
              const padClass =
                idx === 0
                  ? "md:pr-gutter-lg"
                  : idx === 3
                  ? "md:pl-gutter-lg"
                  : "md:px-gutter-lg";
              return (
                <StaggerItem key={val.num} className={`py-gutter-xl ${padClass}`}>
                  <span className="font-mono text-label-sm uppercase text-sky-cyan block mb-gutter-sm">
                    {val.num}
                  </span>
                  <h3 className="font-headline text-title-lg text-dark-on-surface mb-gutter-xs">
                    {val.title}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {val.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* 05 — METHODOLOGIE EN 4 ETAPES */}
      <section className="bg-light-surface py-section-mobile lg:py-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mb-gutter-xl">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-xs">
                  {t.about.approachEyebrow}
                </span>
              </Reveal>
              <TextReveal
                as="h2"
                text={t.about.approachTitle}
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
              />
            </div>
            <Stagger className="lg:col-span-7 divide-y divide-warm-grey-border border-t border-b border-warm-grey-border">
              {t.about.steps.map((step) => (
                <StaggerItem
                  key={step.num}
                  className="py-gutter-lg flex flex-col sm:flex-row sm:items-baseline gap-gutter-md"
                >
                  <span className="font-mono text-label-sm uppercase text-primary-40 w-24 shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface mb-1">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {step.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* 06 — CONTACT & VRAIE CARTE GOOGLE MAPS DOUALA */}
      <section id="location" className="bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <SlideReveal direction="left" className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
              <div>
                <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-gutter-xs">
                  {t.about.locationEyebrow}
                </span>
                <TextReveal
                  as="h2"
                  text={t.about.locationTitle}
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-gutter-md"
                />
                <div className="flex flex-col gap-gutter-md border-t border-warm-grey-border pt-gutter-md">
                  <div>
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                      {t.about.addressLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {t.about.addressValue}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                      {t.about.phoneLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface tabular-nums">
                      +237 6 99 00 42 10
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                      {t.about.emailLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      bonjour@itech-services.cm
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <Magnetic>
                  <Link
                    href="/contact"
                    className="btn-cyan-sweep inline-flex items-center gap-gutter-xs min-h-[44px] rounded-none bg-sky-cyan text-obsidian-black px-gutter-md py-gutter-sm font-label text-label-lg shrink-0 transition-colors duration-hover-sweep ease-hover-sweep hover:bg-obsidian-black hover:text-pure-white active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian-black"
                  >
                    <span>{t.about.openContact}</span>
                    <Icon name="arrow_forward" className="w-5 h-5" />
                  </Link>
                </Magnetic>
              </div>
            </SlideReveal>

            <div className="lg:col-span-7">
              <LocationMap
                headerLabel={t.about.mapLabel}
                badgeLabel="HQ"
                minHeightClass="min-h-[320px]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
