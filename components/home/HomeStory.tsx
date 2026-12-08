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
import { BUSINESS_METRICS, COMPANY_CONTACT, COMPANY_PHILOSOPHY } from "@/data/company";
import { CLIENTS } from "@/data/clients";
import { DOMAINS } from "@/data/domains";
import { getServicesForDomain } from "@/data/services";
import { PARTNERS } from "@/data/partners";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { PROJECTS } from "@/lib/data";
import { HOME_LOCATION, HOME_STORY_COPY } from "@/messages/home";
import { RequestForm } from "@/components/RequestForm";
import { Icon } from "@/components/Icon";
import { useLanguage } from "@/components/LanguageProvider";
import { LocalizedLink } from "@/components/LocalizedLink";
import { LocationMap } from "@/components/LocationMap";
import { MOTION_EASE, Stagger, StaggerItem, TextReveal, useMediaQuery } from "@/components/motion";

function DomainPattern({
  pattern,
  networkLabel,
}: {
  pattern: (typeof DOMAINS)[number]["accentPattern"];
  networkLabel: string;
}) {
  if (pattern === "blueprint") {
    return (
      <div className="blueprint-grid relative h-40 overflow-hidden border border-dark-outline bg-dark-surface p-gutter-md text-dark-on-surface">
        <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
          {networkLabel}
        </span>
        <svg viewBox="0 0 360 100" className="mt-3 h-24 w-full" fill="none" aria-hidden="true">
          <path d="M25 50h95l45-30h150M120 50l45 30h150" stroke="#34C1FA" strokeWidth="1.5" />
          <circle cx="25" cy="50" r="6" fill="#34C1FA" />
          <circle cx="120" cy="50" r="6" fill="#34C1FA" />
          <circle cx="165" cy="20" r="6" fill="#34C1FA" />
          <circle cx="165" cy="80" r="6" fill="#34C1FA" />
          <circle cx="315" cy="20" r="6" fill="#34C1FA" />
          <circle cx="315" cy="80" r="6" fill="#34C1FA" />
        </svg>
      </div>
    );
  }

  if (pattern === "browser") {
    return (
      <div className="h-40 border border-warm-grey-border bg-pure-white p-gutter-md">
        <div className="flex items-center gap-2 border-b border-warm-grey-border pb-2">
          <span className="h-2 w-2 rounded-full bg-sky-cyan" />
          <span className="h-2 w-2 rounded-full bg-warm-grey-border" />
          <span className="h-2 w-2 rounded-full bg-warm-grey-border" />
        </div>
        <pre className="mt-4 overflow-hidden font-mono text-body-sm text-light-on-surface-variant">
          <code>Next.js · TypeScript · SEO</code>
        </pre>
        <div className="mt-3 h-1 w-2/3 bg-sky-cyan" />
        <div className="mt-2 h-1 w-1/2 bg-warm-grey-border" />
      </div>
    );
  }

  if (pattern === "mosaic") {
    return (
      <div className="grid h-40 grid-cols-4 grid-rows-2 gap-2 bg-light-surface-dim p-3" aria-hidden="true">
        <div className="col-span-2 row-span-2 bg-sky-cyan/20" />
        <div className="bg-dark-surface" />
        <div className="bg-sky-cyan" />
        <div className="bg-warm-grey-border" />
        <div className="bg-dark-surface/70" />
      </div>
    );
  }

  return (
    <div className="flex h-40 items-center justify-center gap-3 border border-warm-grey-border bg-light-surface-dim p-4">
      <div className="h-28 w-20 border border-warm-grey-border bg-pure-white p-2">
        <div className="h-full border border-sky-cyan/60" />
      </div>
      <div className="h-24 w-28 border border-warm-grey-border bg-pure-white p-2">
        <div className="h-full bg-sky-cyan/10" />
      </div>
      <div className="h-28 w-20 border border-warm-grey-border bg-pure-white p-2">
        <div className="h-full border border-warm-grey-border" />
      </div>
    </div>
  );
}

function TrustedBySection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];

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
      <div className="marquee-track items-center gap-gutter-xl">
        {[0, 1].map((duplicate) => (
          <ul
            key={duplicate}
            aria-hidden={duplicate === 1}
            className="flex shrink-0 items-center gap-gutter-xl pr-gutter-xl"
          >
            {CLIENTS.filter((client) => client.logo).map((client) => (
              <li key={`${duplicate}-${client.id}`} className="w-36 shrink-0 sm:w-44">
                <Image
                  src={client.logo}
                  alt={duplicate === 1 ? "" : client.name[lang]}
                  width={240}
                  height={120}
                  sizes="176px"
                  className="h-16 w-full object-contain grayscale transition-[filter] duration-300 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function PillarsSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];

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

        <Stagger className="flex snap-x snap-mandatory gap-gutter-md overflow-x-auto pb-gutter-sm md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {DOMAINS.map((domain, index) => {
            const services = getServicesForDomain(domain.id).slice(0, 4);

            return (
              <StaggerItem
                key={domain.id}
                className={`min-w-[88%] snap-start border border-warm-grey-border bg-light-surface p-gutter-md md:min-w-0 ${
                  index % 2 ? "rounded-card" : "rounded-none"
                }`}
              >
                <DomainPattern
                  pattern={domain.accentPattern}
                  networkLabel={copy.networkPatternLabel}
                />
                <div className="mt-gutter-md">
                  <span className="font-mono text-label-sm uppercase text-primary-40">
                    {domain.letter}
                  </span>
                  <h3 className="mt-2 font-headline text-title-lg text-light-on-surface">
                    {domain.fullTitle[lang]}
                  </h3>
                  <p className="mt-2 min-h-12 text-body-md text-light-on-surface-variant">
                    {domain.description[lang]}
                  </p>
                  <ul className="mt-gutter-md flex flex-wrap gap-2">
                    {services.map((service) => (
                      <li
                        key={service.slug}
                        className="border border-warm-grey-border px-2 py-1 font-mono text-label-sm text-light-on-surface-variant"
                      >
                        {service.title[lang]}
                      </li>
                    ))}
                  </ul>
                  <LocalizedLink
                    href={`/services#domain-${domain.letter.toLowerCase()}`}
                    className="link-underline-cyan mt-gutter-md inline-flex min-h-[44px] items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
                  >
                    {copy.exploreDomain}
                    <Icon name="arrow_forward" className="h-4 w-4" />
                  </LocalizedLink>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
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
                  <div
                    key={project.id}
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
                        {project.domainLabel[lang]} · {project.year[lang]}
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
                        {project.year[lang]}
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
                  </div>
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
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];

  return (
    <section className="bg-dark-surface py-section-mobile text-dark-on-surface lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <TextReveal
          as="h2"
          text={copy.whyTitle}
          className="mb-gutter-xl font-headline text-headline-lg-mobile lg:text-headline-lg"
        />
        <Stagger className="grid gap-gutter-md md:grid-cols-2 lg:grid-cols-6">
          {copy.reasons.map((reason, index) => (
            <StaggerItem
              key={reason.title}
              className={`border border-dark-outline p-gutter-lg ${
                index === 0
                  ? "bg-sky-cyan text-obsidian-black md:col-span-2 lg:col-span-3"
                  : index === 4
                    ? "rounded-card bg-dark-surface-container lg:col-span-3"
                    : "bg-dark-surface-container lg:col-span-1"
              }`}
            >
              <h3 className="font-headline text-title-lg">{reason.title}</h3>
              <p
                className={`mt-gutter-sm text-body-md ${
                  index === 0 ? "text-obsidian-black/80" : "text-dark-on-surface-variant"
                }`}
              >
                {reason.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];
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
              <li
                key={step.title}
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
              </li>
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
              <article
                key={category.id}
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
              </article>
            ))}
          </div>
        </div>
        <ul className="mt-section grid grid-cols-2 items-center gap-gutter-md border-t border-warm-grey-border pt-gutter-xl sm:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((partner) => (
            <li key={partner.id} className="flex min-h-20 items-center justify-center">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={180}
                height={80}
                sizes="180px"
                className="max-h-14 w-auto max-w-[140px] object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CountUpMetric({ value }: { value: number | null }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const count = useMotionValue(value ?? 0);
  const display = useTransform(count, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!inView || value === null) return;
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

  if (value === null) {
    return <span>—</span>;
  }

  return <motion.span ref={ref}>{display}</motion.span>;
}

function MetricsSection() {
  const { lang } = useLanguage();
  const copy = HOME_STORY_COPY[lang];

  return (
    <section className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
      <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
        <h2 className="mb-gutter-xl font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
          {copy.metricsTitle}
        </h2>
        <Stagger className="grid grid-cols-1 divide-y divide-warm-grey-border border-y border-warm-grey-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {BUSINESS_METRICS.map((metric) => (
            <StaggerItem key={metric.id} className="py-gutter-xl md:px-gutter-lg">
              <p className="font-display text-display-lg-mobile tabular-nums text-sky-cyan lg:text-display-lg">
                <CountUpMetric value={metric.value} />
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
      <section className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
        <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
          <TextReveal
            as="h2"
            mode="words"
            text={copy.intro}
            className="max-w-6xl font-display text-display-md-mobile text-light-on-surface md:text-display-md lg:text-display-lg"
          />
          <LocalizedLink
            href="/about"
            className="link-underline-cyan mt-gutter-xl inline-flex min-h-[44px] items-center font-label text-label-lg text-light-on-surface hover:text-sky-cyan"
          >
            {copy.aboutLink}
            <Icon name="arrow_forward" className="ml-2 h-4 w-4" />
          </LocalizedLink>
        </div>
      </section>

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
              className="btn-cyan-sweep mt-gutter-lg inline-flex min-h-[44px] items-center bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black hover:bg-pure-white"
            >
              {copy.requestButton}
            </LocalizedLink>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-sm inline-flex min-h-[44px] items-center font-label text-label-lg text-dark-on-surface hover:text-sky-cyan"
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
