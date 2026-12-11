"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useInView,
  useScroll,
} from "motion/react";
import { COMPANY_CONTACT, COMPANY_PHILOSOPHY } from "@/data/company";
import { CLIENTS } from "@/data/clients";
import { DOMAINS } from "@/data/domains";
import { getServicesForDomain, SERVICES } from "@/data/services";
import { PARTNERS } from "@/data/partners";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { PROJECTS } from "@/lib/data";
import { HOME_LOCATION, HOME_STORY_COPY } from "@/messages/home";
import { RequestForm } from "@/components/RequestForm";
import { ServiceOfferBadge } from "@/components/services/ServiceOfferBadge";
import { Icon } from "@/components/Icon";
import { useLanguage } from "@/components/LanguageProvider";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocationMap } from "@/components/LocationMap";
import { MOTION_EASE, Stagger, StaggerItem, TextReveal, useMediaQuery } from "@/components/motion";
import { Carousel } from "@/components/ui/Carousel";
import { WhyChoose } from "@/components/WhyChoose";

function TrustedBySection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const clientsWithLogo = CLIENTS.filter((client) => client.logo);

  return (
    <section className="overflow-hidden border-b border-warm-grey-border bg-light-surface py-gutter-xl">
      <div className="mx-auto mb-gutter-lg flex max-w-[1440px] items-center justify-between gap-gutter-md px-page-margin-mobile lg:px-page-margin">
        <h2 className="font-headline text-headline-md-mobile text-light-on-surface lg:text-headline-md">
          {copy.trustedBy}
        </h2>
        <LocalizedLink
          href="/clients"
          className="link-underline-cyan inline-flex min-h-[44px] items-center font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
        >
          {copy.seeClients}
        </LocalizedLink>
      </div>
      <div className="partner-marquee-viewport overflow-hidden md:hidden">
        <div className="marquee-track items-center">
          {[0, 1].map((duplicate) => (
            <ul
              key={duplicate}
              aria-hidden={duplicate === 1}
              className="flex shrink-0 items-center gap-gutter-xl pr-gutter-xl"
            >
              {clientsWithLogo.map((client) => (
                <li key={`${duplicate}-${client.id}`} className="w-36 shrink-0">
                  <Image
                    src={client.logo}
                    alt={duplicate === 1 ? "" : client.name[lang]}
                    width={240}
                    height={120}
                    sizes="176px"
                    className="h-16 w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="hidden md:block">
        <div className="marquee-track items-center gap-gutter-xl">
          {[0, 1].map((duplicate) => (
            <ul
              key={duplicate}
              aria-hidden={duplicate === 1}
              className="flex shrink-0 items-center gap-gutter-xl pr-gutter-xl"
            >
              {clientsWithLogo.map((client) => (
                <li key={`${duplicate}-${client.id}`} className="w-36 shrink-0 sm:w-44">
                  <Image
                    src={client.logo}
                    alt={duplicate === 1 ? "" : client.name[lang]}
                    width={240}
                    height={120}
                    sizes="176px"
                    className="h-16 w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarsSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const [requestDomain, setRequestDomain] = useState<(typeof DOMAINS)[number] | null>(null);
  const prefersReduced = useReducedMotion();

  function DomainVisual({ domain }: { domain: (typeof DOMAINS)[number] }) {
    return (
      <div className="pillar-media relative aspect-[4/3] overflow-hidden bg-light-surface-dim">
        <Image
          src={domain.image}
          alt=""
          fill
          sizes="(max-width: 767px) 82vw, (max-width: 1279px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
    );
  }

  function PillarCard({ domain }: { domain: (typeof DOMAINS)[number] }) {
    const services = getServicesForDomain(domain.id);
    return (
      <article className="domain-card flex h-full min-w-0 flex-col border border-warm-grey-border bg-pure-white p-gutter-sm">
        <DomainVisual domain={domain} />
        <h3 className="mt-gutter-md min-w-0 font-headline text-title-lg text-light-on-surface">
          {domain.fullTitle[lang]}
        </h3>
        <ServiceOfferBadge />
        <p className="mt-gutter-sm min-h-[78px] text-body-sm text-light-on-surface-variant">
          {domain.description[lang]}
          {" "}
          <LocalizedLink
            href={`/services#domain-${domain.letter.toLowerCase()}`}
            className="inline-flex min-h-[40px] items-center gap-1 py-1 font-label text-body-sm text-primary-40 underline underline-offset-4 hover:text-sky-cyan"
          >
            {lang === "fr" ? "En savoir plus" : "Learn more"}
            <Icon name="arrow_forward" className="h-4 w-4" />
          </LocalizedLink>
        </p>
        <button
          type="button"
          onClick={() => setRequestDomain(domain)}
          className="domain-card-subscribe relative mt-auto min-h-[44px] overflow-hidden bg-sky-cyan px-gutter-sm py-gutter-sm font-label text-label-lg text-obsidian-black"
        >
          {lang === "fr" ? "Souscrire" : "Subscribe"}
        </button>
        <span className="sr-only">{services.length} {lang === "fr" ? "services disponibles" : "available services"}</span>
      </article>
    );
  }

  return (
    <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="mb-gutter-xl grid gap-gutter-md lg:grid-cols-12 lg:items-end">
          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface lg:col-span-6 lg:text-headline-lg">
            {copy.pillarsTitle}
          </h2>
          <p className="max-w-xl text-body-md text-light-on-surface-variant lg:col-span-6 lg:justify-self-end">
            {copy.pillarsSubtitle}
          </p>
        </div>

        <div className="md:hidden">
          <Carousel
            mode="scroll"
            ariaLabel={lang === "fr" ? "Nos quatre domaines" : "Our four domains"}
            className="pillars-carousel relative pb-[76px]"
            trackClassName="gap-gutter-sm pr-gutter-md"
            slideClassName="w-[74vw] max-w-[360px]"
          >
            {DOMAINS.map((domain) => (
              <motion.div
                key={domain.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: prefersReduced ? 0.2 : 0.62,
                  ease: MOTION_EASE,
                }}
                className="h-full"
              >
                <PillarCard domain={domain} />
              </motion.div>
            ))}
          </Carousel>
        </div>
        <Stagger className="hidden gap-gutter-md md:grid md:grid-cols-2 xl:grid-cols-4">
          {DOMAINS.map((domain) => (
            <StaggerItem key={domain.id} className="h-full">
              <PillarCard domain={domain} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      {requestDomain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-request-title"
          className="fixed inset-0 z-[70] flex items-end bg-obsidian-black/70 p-gutter-sm backdrop-blur-sm sm:items-center sm:justify-center"
        >
          <div className="max-h-[90dvh] w-full max-w-xl overflow-y-auto bg-pure-white p-gutter-md text-light-on-surface sm:p-gutter-lg">
            <div className="mb-gutter-md flex items-start justify-between gap-gutter-md border-b border-warm-grey-border pb-gutter-sm">
              <div>
                <p className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                  {requestDomain.letter} · {requestDomain.fullTitle[lang]}
                </p>
                <h2 id="domain-request-title" className="mt-1 font-headline text-headline-md-mobile lg:text-headline-md">
                  {lang === "fr" ? "Demander un accompagnement" : "Request support"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRequestDomain(null)}
                aria-label={lang === "fr" ? "Fermer" : "Close"}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-warm-grey-border"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <RequestForm
              initialDomainId={requestDomain.id}
              compact
              subscription
            />
          </div>
        </div>
      )}
    </section>
  );
}

function SelectedWorksSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const prefersReduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [hoveredProject, setHoveredProject] = useState<(typeof PROJECTS)[number] | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-300);
  const x = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.5 });

  return (
    <section className="relative border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="mb-gutter-xl flex flex-wrap items-end justify-between gap-gutter-md">
          <TextReveal
            as="h2"
            text={copy.worksTitle}
            className="font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg"
          />
          <LocalizedLink
            href="/works"
            className="link-underline-cyan inline-flex min-h-[44px] items-center font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
          >
            {copy.viewWorks}
          </LocalizedLink>
        </div>

        {PROJECTS.length === 0 ? (
          <p className="border-t border-warm-grey-border pt-gutter-md text-body-md text-light-on-surface-variant">
            {copy.noProjectDetails}
          </p>
        ) : (
          <>
            {finePointer && !prefersReduced && (
              <motion.div
                aria-hidden="true"
                style={{ x, y, translateX: "16%", translateY: "-50%" }}
                animate={{ opacity: hoveredProject ? 1 : 0 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className="pointer-events-none fixed left-0 top-0 z-30 hidden h-48 w-72 overflow-hidden border border-sky-cyan bg-light-surface-dim lg:block"
              >
                {hoveredProject?.image && (
                  <Image
                    src={hoveredProject.image}
                    alt=""
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                )}
              </motion.div>
            )}
            <div className="divide-y divide-warm-grey-border border-y border-warm-grey-border">
              {PROJECTS.slice(0, 6).map((project) => {
                const isOpen = expandedProject === project.id;
                return (
                  <motion.div
                    key={project.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReduced ? 0.2 : 0.55,
                      delay: prefersReduced ? 0 : (PROJECTS.indexOf(project) % 3) * 0.08,
                      ease: MOTION_EASE,
                    }}
                    onPointerEnter={() => setHoveredProject(project)}
                    onPointerLeave={() => setHoveredProject(null)}
                    onPointerMove={(event) => {
                      rawX.set(event.clientX);
                      rawY.set(event.clientY);
                    }}
                  >
                    <div className="hidden items-baseline justify-between gap-gutter-md py-gutter-lg lg:flex">
                      <LocalizedLink
                        href={`/works/${project.id}`}
                        data-cursor={lang === "fr" ? "Voir" : "View"}
                        className="font-display text-headline-lg text-light-on-surface transition-colors hover:text-sky-cyan"
                      >
                        {project.title[lang]}
                      </LocalizedLink>
                      <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                        {project.domainLabel[lang]}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedProject(isOpen ? null : project.id)}
                      className="flex min-h-[72px] w-full items-baseline justify-between gap-gutter-md py-gutter-md text-left lg:hidden"
                    >
                      <span className="font-headline text-title-lg text-light-on-surface">
                        {project.title[lang]}
                      </span>
                      <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                        {project.domainLabel[lang]}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                          transition={{ duration: prefersReduced ? 0.01 : 0.5, ease: MOTION_EASE }}
                          className="pb-gutter-lg lg:hidden"
                        >
                          {project.image && (
                            <div className="relative mb-gutter-md aspect-[16/10] overflow-hidden">
                              <Image
                                src={project.image}
                                alt={project.imageAlt[lang]}
                                fill
                                sizes="90vw"
                                className="object-cover"
                              />
                            </div>
                          )}
                          <LocalizedLink
                            href={`/works/${project.id}`}
                            data-cursor={lang === "fr" ? "Voir" : "View"}
                            className="inline-flex min-h-[44px] items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
                          >
                            {copy.viewWorks}
                            <Icon name="arrow_forward" className="h-4 w-4" />
                          </LocalizedLink>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return <WhyChoose />;
}

function ProcessSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 40%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section
      ref={sectionRef}
      className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:min-h-[135vh] lg:py-section"
    >
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="grid gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <TextReveal
                as="h2"
                text={copy.processTitle}
                className="font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg"
              />
              <div className="mt-gutter-xl h-1 w-full origin-left bg-warm-grey-border">
                <motion.div
                  className="h-full origin-left bg-sky-cyan"
                  style={{ scaleX: progress }}
                />
              </div>
            </div>
          </div>
          <ol className="divide-y divide-warm-grey-border border-y border-warm-grey-border lg:col-span-8">
            {copy.processSteps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReduced ? 0.2 : 0.55,
                  delay: prefersReduced ? 0 : index * 0.06,
                  ease: MOTION_EASE,
                }}
                className="flex min-h-[24vh] flex-col justify-center gap-gutter-sm py-gutter-xl sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div className="flex items-baseline gap-gutter-md">
                  <span className="font-mono text-label-lg text-primary-40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-headline text-headline-md-mobile text-light-on-surface lg:text-headline-md">
                    {step.title}
                  </h3>
                </div>
                <p className="max-w-md text-body-md text-light-on-surface-variant sm:ml-auto">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function EquipmentSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="grid gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal
              as="h2"
              text={copy.equipmentTitle}
              className="font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg"
            />
            <p className="mt-gutter-md max-w-prose text-body-md text-light-on-surface-variant">
              {copy.equipmentDescription}
            </p>
            <LocalizedLink
              href="https://www.shopitech.cm/"
              className="btn-cyan-sweep mt-gutter-lg inline-flex min-h-[44px] items-center bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black hover:bg-obsidian-black hover:text-pure-white"
            >
              {copy.visitStore}
              <Icon name="north_east" className="ml-2 h-4 w-4" />
            </LocalizedLink>
          </div>
          <div className="grid gap-gutter-sm sm:grid-cols-2 lg:col-span-7">
            {PRODUCT_CATEGORIES.map((category) => (
              <motion.article
                key={category.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
                whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReduced ? 0.2 : 0.55,
                  delay: prefersReduced ? 0 : (PRODUCT_CATEGORIES.indexOf(category) % 3) * 0.08,
                  ease: MOTION_EASE,
                }}
                className="flex min-h-36 items-start gap-gutter-md border border-warm-grey-border bg-light-surface p-gutter-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-sky-cyan text-obsidian-black">
                  <Icon name={category.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {category.title[lang]}
                  </h3>
                  <p className="mt-1 text-body-sm text-light-on-surface-variant">
                    {category.description[lang]}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
        <div
          className="partner-marquee-viewport mt-section border-t border-warm-grey-border pt-gutter-xl md:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label={lang === "fr" ? "Marques partenaires" : "Partner brands"}
          tabIndex={0}
        >
          <div className="marquee-track items-center">
            {[0, 1].map((duplicate) => (
              <ul
                key={duplicate}
                aria-hidden={duplicate === 1}
                className="flex shrink-0 items-center gap-gutter-xl pr-gutter-xl"
              >
                {PARTNERS.map((partner) => (
                  <li
                    key={`${duplicate}-${partner.id}`}
                    className="flex min-h-20 w-36 shrink-0 items-center justify-center"
                  >
                    <Image
                      src={partner.logo}
                      alt={duplicate === 1 ? "" : partner.name}
                      width={180}
                      height={80}
                      sizes="140px"
                      className="max-h-14 w-auto max-w-[140px] object-contain"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CountUpMetric({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(value);
  const display = useTransform(count, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      count.set(value);
      return;
    }

    count.set(0);
    const animation = animate(0, value, {
      duration: 1.4,
      ease: MOTION_EASE,
      onUpdate: (latest) => count.set(latest),
    });
    return () => animation.stop();
  }, [count, inView, prefersReduced, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

function MetricsSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const metrics = [
    {
      id: "clients",
      value: 40,
      suffix: "+",
      label: {
        en: "Clients",
        fr: "Clients",
      },
    },
    {
      id: "interventions",
      value: 300,
      suffix: "+",
      label: {
        en: "Interventions",
        fr: "Interventions",
      },
    },
    {
      id: "services",
      value: SERVICES.length,
      label: { en: "Listed services", fr: "Services proposés" },
    },
  ];

  return (
    <section className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <h2 className="mb-gutter-xl text-center font-headline text-headline-lg-mobile text-light-on-surface md:text-left lg:text-headline-lg">
          {copy.metricsTitle}
        </h2>
        <Stagger className="grid grid-cols-1 divide-y divide-warm-grey-border border-y border-warm-grey-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {metrics.map((metric) => (
            <StaggerItem key={metric.id} className="py-gutter-xl text-center md:px-gutter-lg md:text-left">
              <p className="font-display text-display-lg-mobile tabular-nums text-sky-cyan lg:text-display-lg">
                <CountUpMetric value={metric.value} />
                {metric.suffix}
              </p>
              <p className="mt-gutter-xs text-body-md text-light-on-surface-variant">
                {metric.label[lang]}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function LocationSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];

  return (
    <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <div className="mb-gutter-xl grid gap-gutter-md lg:grid-cols-12 lg:items-end">
          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface lg:col-span-7 lg:text-headline-lg">
            {copy.locationTitle}
          </h2>
          <p className="max-w-prose text-body-md text-light-on-surface-variant lg:col-span-5">
            {copy.locationDescription}
          </p>
        </div>
        <div className="grid gap-gutter-lg lg:grid-cols-12">
          <div className="min-h-80 lg:col-span-8">
            <LocationMap minHeightClass="min-h-[320px]" />
          </div>
          <div className="flex flex-col justify-center gap-gutter-md border border-warm-grey-border bg-light-surface p-gutter-lg lg:col-span-4">
            <p className="font-body text-body-md text-light-on-surface">{HOME_LOCATION[lang]}</p>
            <a
              href={`tel:${COMPANY_CONTACT.phone.replace(/\s/g, "")}`}
              className="min-h-[44px] inline-flex items-center font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
            >
              {COMPANY_CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-4xl px-page-margin-mobile lg:px-page-margin">
        <h2 className="mb-gutter-xl font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
          {copy.faqTitle}
        </h2>
        <div className="divide-y divide-warm-grey-border border-y border-warm-grey-border">
          {copy.faqs.map((faq, index) => {
            const isOpen = openQuestion === index;
            const panelId = `home-faq-${index}`;
            return (
              <article key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-gutter-md py-gutter-md text-left font-headline text-title-md text-light-on-surface hover:text-sky-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-cyan"
                  >
                    {faq.question}
                    <Icon
                      name="expand_more"
                      className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-gutter-md text-body-md text-light-on-surface-variant">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeStory() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
  const telDigits = COMPANY_CONTACT.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${telDigits}`;

  return (
    <>
      <TrustedBySection />
      <PillarsSection />
      <SelectedWorksSection />
      <WhyChooseSection />
      <ProcessSection />
      <EquipmentSection />
      <MetricsSection />
      {/* TODO(content): add approved testimonials; omit this section until real quotes are supplied. */}
      <LocationSection />
      {/* TODO(content): confirm intervention cities before naming them. */}
      <FaqSection />

      <section className="bg-dark-surface py-section-mobile text-dark-on-surface lg:py-section">
        <div className="mx-auto grid max-w-[1440px] gap-gutter-xl px-page-margin-mobile lg:grid-cols-12 lg:px-page-margin">
          <div className="lg:col-span-5">
            <TextReveal
              as="h2"
              mode="words"
              text={copy.finalTitle}
              className="font-display text-display-lg-mobile text-dark-on-surface lg:text-display-lg"
            />
            <p className="mt-gutter-md max-w-lg text-body-md text-dark-on-surface-variant">
              {copy.finalDescription} {COMPANY_PHILOSOPHY[lang]}
            </p>
            <LocalizedLink
              href="/contact"
              className="btn-cyan-sweep mt-gutter-lg flex min-h-[44px] w-fit items-center bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black hover:bg-pure-white"
            >
              {copy.requestButton}
            </LocalizedLink>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-sm flex min-h-[44px] w-fit items-center font-label text-label-lg text-dark-on-surface hover:text-sky-cyan"
            >
              {copy.whatsapp}
              <Icon name="north_east" className="ml-2 h-4 w-4" />
            </a>
          </div>
          <div className="border border-dark-outline bg-dark-surface-container p-gutter-md lg:col-span-7">
            <RequestForm compact dark />
          </div>
        </div>
      </section>
    </>
  );
}

// TODO(content): add verified client relationship details before using client-specific claims.
