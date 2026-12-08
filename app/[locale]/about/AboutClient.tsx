"use client";

// Page About : présentation de l’entreprise, expertise et localisation à Douala
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { COMPANY_CONTACT, EXPERTISE_HIGHLIGHTS } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocationMap } from "@/components/LocationMap";
import {
  Magnetic,
  Reveal,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <main id="about-top" className="flex-1 overflow-x-clip">
      {/* PHILOSOPHIE (MOT PAR MOT) */}
      <section className="bg-light-surface pt-gutter-xl pb-section-mobile lg:pt-section lg:pb-section border-b border-warm-grey-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <TextReveal
            as="h1"
            mode="words"
            text={t.about.philosophyTitle}
            immediate
            className="font-display text-display-lg-mobile lg:text-display-xl text-light-on-surface text-balance max-w-6xl"
          />
          <Reveal delay={0.12} className="mt-gutter-lg max-w-3xl">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {lang === "fr"
                ? "Nous commençons par écouter et analyser vos besoins afin de proposer des solutions adaptées à votre activité et à votre budget."
                : "We start by listening and assessing your needs so we can recommend solutions suited to your activity and budget."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* VISION */}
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

      {/* EXPERTISE TECHNIQUE */}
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

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {EXPERTISE_HIGHLIGHTS.map((highlight) => (
              <StaggerItem key={highlight.title[lang]}>
                <article className="h-full bg-light-surface-dim p-gutter-md flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {highlight.title[lang]}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {highlight.description[lang]}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
          <Reveal>
            <p className="font-mono text-label-sm uppercase text-primary-40">
              {lang === "fr" ? "Notre équipe" : "Our team"}
            </p>
            <h2 className="mt-gutter-xs font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
              {lang === "fr" ? "Les personnes derrière i-tech." : "The people behind i-tech."}
            </h2>
            <p className="mt-gutter-sm max-w-2xl text-body-md text-light-on-surface-variant">
              {lang === "fr"
                ? "Les profils de l’équipe seront présentés lorsque les noms, rôles, photos et compétences auront été confirmés."
                : "Team profiles will be added once names, roles, photos and skills have been confirmed."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* VALEURS */}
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
                <StaggerItem key={val.title} className={`py-gutter-xl ${padClass}`}>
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

      {/* METHODOLOGIE EN 4 ETAPES */}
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
                  key={step.title}
                  className="py-gutter-lg flex flex-col sm:flex-row sm:items-baseline gap-gutter-md"
                >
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

      {/* CONTACT & VRAIE CARTE GOOGLE MAPS DOUALA */}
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
                      {COMPANY_CONTACT.phone}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-label-sm uppercase text-warm-grey-muted block mb-1">
                      {t.about.emailLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {COMPANY_CONTACT.email}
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
                minHeightClass="min-h-[320px]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
