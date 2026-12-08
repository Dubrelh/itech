"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocalizedLink } from "@/components/LocalizedLink";
import { RequestForm } from "@/components/RequestForm";
import { Reveal, Stagger, StaggerItem, TextReveal } from "@/components/motion";
import { COMPANY_CONTACT } from "@/data/company";
import { DOMAINS, type DomainDefinition } from "@/data/domains";
import { PARTNERS } from "@/data/partners";
import { getProjectBySlug } from "@/data/projects";
import {
  getServicesForDomain,
  type ServiceDefinition,
} from "@/data/services";
import { PRODUCT_CATEGORIES } from "@/data/products";

interface ServiceDetailClientProps {
  service: ServiceDefinition;
  domain: DomainDefinition;
}

const copy = {
  en: {
    services: "Services",
    talk: "Talk to us",
    forWhom: "Who this is for",
    deliverables: "What you get",
    method: "How we work",
    questions: "Questions we ask",
    why: "Why choose i-tech for this service",
    brands: "Brands and tools",
    faq: "Frequently asked questions",
    related: "Related services",
    finalCta: "Let's understand your needs",
    finalSub:
      "Tell us about your goals and constraints. We will discuss the right scope with you.",
    previous: "Previous service",
    next: "Next service",
  },
  fr: {
    services: "Services",
    talk: "Parlons de votre besoin",
    forWhom: "À qui s’adresse ce service",
    deliverables: "Ce que vous obtenez",
    method: "Notre méthode",
    questions: "Les questions que nous posons",
    why: "Pourquoi choisir i-tech pour ce service",
    brands: "Marques et outils",
    faq: "Questions fréquentes",
    related: "Services associés",
    finalCta: "Comprenons votre besoin",
    finalSub:
      "Présentez-nous vos objectifs et contraintes. Nous définirons ensemble le bon périmètre.",
    previous: "Service précédent",
    next: "Service suivant",
  },
} as const;

function DomainPattern({ pattern }: { pattern: DomainDefinition["accentPattern"] }) {
  if (pattern === "blueprint") {
    return (
      <div className="blueprint-grid absolute inset-0 opacity-30" aria-hidden="true">
        <svg viewBox="0 0 640 360" className="h-full w-full" fill="none">
          <path d="M25 180h150l85-90h190l165 90M175 180l85 90h190l165-90" stroke="#34C1FA" strokeWidth="2" />
          <circle cx="25" cy="180" r="8" fill="#34C1FA" />
          <circle cx="260" cy="90" r="8" fill="#34C1FA" />
          <circle cx="450" cy="90" r="8" fill="#34C1FA" />
          <circle cx="260" cy="270" r="8" fill="#34C1FA" />
          <circle cx="450" cy="270" r="8" fill="#34C1FA" />
          <circle cx="615" cy="180" r="8" fill="#34C1FA" />
        </svg>
      </div>
    );
  }

  if (pattern === "browser") {
    return (
      <div className="absolute inset-0 flex items-center justify-end p-gutter-lg opacity-25" aria-hidden="true">
        <div className="w-full max-w-sm border border-sky-cyan p-gutter-md font-mono text-label-md">
          <div className="mb-5 flex gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-cyan" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
          </div>
          <p>Next.js · TypeScript · SEO</p>
          <div className="mt-4 h-1 w-2/3 bg-sky-cyan" />
        </div>
      </div>
    );
  }

  if (pattern === "mosaic") {
    return (
      <div className="absolute inset-y-0 right-0 grid w-1/2 grid-cols-3 gap-3 p-gutter-lg opacity-25" aria-hidden="true">
        <span className="row-span-2 bg-sky-cyan" />
        <span className="bg-white/30" />
        <span className="bg-sky-cyan/50" />
        <span className="bg-white/20" />
        <span className="bg-white/40" />
      </div>
    );
  }

  return (
    <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center gap-3 p-gutter-lg opacity-25" aria-hidden="true">
      <span className="h-2/3 w-1/4 border border-sky-cyan" />
      <span className="h-1/2 w-1/3 border border-white/60" />
      <span className="h-3/4 w-1/4 bg-sky-cyan/30" />
    </div>
  );
}

export function ServiceDetailClient({
  service,
  domain,
}: ServiceDetailClientProps) {
  const { lang } = useLanguage();
  const words = copy[lang];
  const siblings = getServicesForDomain(service.domainId);
  const currentIndex = siblings.findIndex((item) => item.slug === service.slug);
  const previous = siblings[(currentIndex - 1 + siblings.length) % siblings.length];
  const next = siblings[(currentIndex + 1) % siblings.length];
  const related = service.relatedServiceSlugs
    .map((slug) =>
      siblings.find((item) => item.slug === slug) ??
      DOMAINS.flatMap((item) => getServicesForDomain(item.id)).find(
        (item) => item.slug === slug
      )
    )
    .filter((item): item is ServiceDefinition => Boolean(item));
  const associatedPartners = PARTNERS.filter((partner) =>
    service.brands.includes(partner.name)
  );
  const relatedProjects = service.relatedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project) => project !== undefined);
  const talkHref = `/contact?domain=${domain.id}&service=${service.slug}`;

  return (
    <main className="flex-1 overflow-x-clip bg-light-surface text-light-on-surface pb-20 lg:pb-0">
      <section className="relative isolate overflow-hidden bg-dark-surface text-dark-on-surface">
        <DomainPattern pattern={domain.accentPattern} />
        <div className="relative mx-auto max-w-[1440px] px-page-margin-mobile py-gutter-xl lg:px-page-margin lg:py-section">
          <nav aria-label="Breadcrumb" className="mb-gutter-xl font-label text-label-md text-dark-on-surface-variant">
            <LocalizedLink href="/services" className="hover:text-sky-cyan">{words.services}</LocalizedLink>
            <span aria-hidden="true"> / </span>
            <LocalizedLink href={`/services#domain-${domain.letter.toLowerCase()}`} className="hover:text-sky-cyan">
              {domain.fullTitle[lang]}
            </LocalizedLink>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-dark-on-surface">{service.title[lang]}</span>
          </nav>
          <div className="grid gap-gutter-xl lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal immediate>
                <p className="mb-gutter-sm font-mono text-label-md uppercase tracking-wide text-sky-cyan">
                  {domain.letter} · {String(service.order).padStart(2, "0")} · {domain.shortTitle[lang]}
                </p>
              </Reveal>
              <TextReveal
                as="h1"
                mode="lines"
                text={service.title[lang]}
                immediate
                className="max-w-4xl font-display text-display-xl-mobile lg:text-display-xl"
              />
              <Reveal immediate delay={0.12}>
                <p className="mt-gutter-md max-w-2xl text-body-lg text-dark-on-surface-variant">
                  {service.oneLiner[lang]}
                </p>
              </Reveal>
              <Reveal immediate delay={0.2} className="mt-gutter-lg flex flex-wrap gap-gutter-sm">
                <a
                  href="#request"
                  data-cursor={service.ctaLabel[lang]}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-sky-cyan px-gutter-md font-label text-label-lg text-obsidian-black transition-colors hover:bg-pure-white"
                >
                  {service.ctaLabel[lang]}
                  <Icon name="arrow_forward" className="h-4 w-4" />
                </a>
                <LocalizedLink
                  href={talkHref}
                  data-cursor={service.ctaLabel[lang]}
                  className="inline-flex min-h-[48px] items-center border border-dark-outline px-gutter-md font-label text-label-lg text-dark-on-surface transition-colors hover:border-sky-cyan hover:text-sky-cyan"
                >
                  {words.talk}
                </LocalizedLink>
                {service.slug === "online-hardware-store" && (
                  <a
                    href={COMPANY_CONTACT.shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 border border-dark-outline px-gutter-md font-label text-label-lg text-dark-on-surface transition-colors hover:border-sky-cyan hover:text-sky-cyan"
                  >
                    {lang === "fr" ? "Visiter la boutique" : "Visit the store"}
                    <Icon name="north_east" className="h-4 w-4" />
                  </a>
                )}
              </Reveal>
            </div>
            <aside className="hidden border border-dark-outline bg-dark-surface-container p-gutter-md lg:col-span-4 lg:block">
              <p className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
                {domain.fullTitle[lang]}
              </p>
              <p className="mt-2 font-headline text-title-lg">{service.title[lang]}</p>
              <a href="#request" className="mt-gutter-md inline-flex min-h-[44px] w-full items-center justify-between bg-sky-cyan px-gutter-sm font-label text-label-md text-obsidian-black">
                {service.ctaLabel[lang]}
                <Icon name="arrow_forward" className="h-4 w-4" />
              </a>
              <a href={`tel:${COMPANY_CONTACT.phone.replace(/\s/g, "")}`} className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-label text-label-md text-dark-on-surface-variant hover:text-sky-cyan">
                <Icon name="call" className="h-4 w-4" />
                {COMPANY_CONTACT.phone}
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto grid max-w-[1440px] gap-gutter-md px-page-margin-mobile lg:grid-cols-12 lg:items-center lg:px-page-margin">
          <p className="font-mono text-label-sm uppercase text-primary-40 lg:col-span-3">
            {lang === "fr" ? "Notre philosophie" : "Our philosophy"}
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg">
              {lang === "fr" ? "Comprendre avant de construire." : "Understand before building."}
            </h2>
            <p className="mt-gutter-sm max-w-3xl text-body-lg text-light-on-surface-variant">
              {service.philosophy[lang]}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-section-mobile px-page-margin-mobile py-section-mobile lg:grid-cols-2 lg:gap-gutter-xl lg:px-page-margin lg:py-section">
        <div>
          <h2 className="font-headline text-headline-md">{words.forWhom}</h2>
          <ul className="mt-gutter-md space-y-3">
            {service.forWhom.map((item, index) => (
              <li key={item.en} className="flex gap-3 text-body-md text-light-on-surface-variant">
                <span className="font-mono text-primary-40">0{index + 1}</span>
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-headline text-headline-md">{words.deliverables}</h2>
          <Stagger className="mt-gutter-md grid gap-2 sm:grid-cols-2">
            {service.whatYouGet.map((item, index) => (
              <StaggerItem key={item.en}>
                <div className="flex h-full min-h-20 items-start gap-3 border border-warm-grey-border bg-pure-white p-gutter-sm">
                  <span className="font-mono text-label-md text-primary-40">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-body-md">{item[lang]}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
          <h2 className="mb-gutter-xl font-headline text-headline-lg-mobile lg:text-headline-lg">{words.method}</h2>
          <div className="grid gap-gutter-sm md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <article key={step.title.en} className={`border border-warm-grey-border bg-pure-white p-gutter-md ${index === 1 ? "rounded-[18px]" : ""}`}>
                <p className="font-mono text-label-sm text-primary-40">0{index + 1}</p>
                <h3 className="mt-gutter-sm font-headline text-title-lg">{step.title[lang]}</h3>
                <p className="mt-2 text-body-md text-light-on-surface-variant">{step.description[lang]}</p>
                {step.questions && (
                  <div className="mt-gutter-md border-t border-warm-grey-border pt-gutter-sm">
                    <h4 className="mb-2 font-label text-label-md">{words.questions}</h4>
                    <ul className="space-y-2">
                      {step.questions.map((question) => (
                        <li key={question.en} className="flex gap-2 text-body-sm text-light-on-surface-variant">
                          <Icon name="arrow_forward" className="mt-1 h-3 w-3 text-sky-cyan" />
                          {question[lang]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
        <div className="mb-gutter-xl max-w-3xl">
          <p className="font-mono text-label-sm uppercase text-primary-40">{domain.shortTitle[lang]}</p>
          <h2 className="mt-2 font-display text-headline-lg-mobile lg:text-headline-lg">{words.why}</h2>
        </div>
        <Stagger className="grid gap-gutter-sm md:grid-cols-2">
          {service.whyUs.map((reason, index) => (
            <StaggerItem key={reason.title.en}>
              <article className={`h-full border border-warm-grey-border p-gutter-md ${index === 0 ? "bg-dark-surface text-dark-on-surface md:col-span-2 lg:col-span-1" : "bg-light-surface-dim"} ${index === 2 ? "rounded-[18px]" : ""}`}>
                <span className={`font-mono text-label-sm ${index === 0 ? "text-sky-cyan" : "text-primary-40"}`}>0{index + 1}</span>
                <h3 className="mt-gutter-sm font-headline text-title-lg">{reason.title[lang]}</h3>
                <p className={`mt-2 max-w-2xl text-body-md ${index === 0 ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}>
                  {reason.description[lang]}
                </p>
                {reason.proof && (
                  <LocalizedLink href={reason.proof.href} className="mt-gutter-sm inline-flex min-h-[44px] items-center font-label text-label-md text-sky-cyan">
                    {reason.proof.label[lang]}
                  </LocalizedLink>
                )}
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {(associatedPartners.length > 0 || service.tools.length > 0) && (
        <section className="border-y border-warm-grey-border bg-light-surface-dim py-gutter-xl">
          <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
            <h2 className="font-headline text-headline-md">{words.brands}</h2>
            {associatedPartners.length > 0 ? (
              <ul className="mt-gutter-md flex flex-wrap items-center gap-gutter-md">
                {associatedPartners.map((partner) => (
                  <li key={partner.id} className="flex min-h-16 min-w-32 items-center justify-center border border-warm-grey-border bg-pure-white p-3">
                    <Image src={partner.logo} alt={partner.name} width={160} height={72} sizes="160px" className="max-h-12 w-auto object-contain" />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-gutter-md flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <li key={tool} className="border border-warm-grey-border bg-pure-white px-gutter-sm py-2 font-mono text-label-md">{tool}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {service.slug === "online-hardware-store" && (
        <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
          <h2 className="mb-gutter-lg font-headline text-headline-md">
            {lang === "fr" ? "Catégories disponibles" : "Product categories"}
          </h2>
          <div className="grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((category) => (
              <article key={category.id} className="border border-warm-grey-border bg-pure-white p-gutter-md">
                <Icon name={category.icon} className="h-6 w-6 text-primary-40" />
                <h3 className="mt-gutter-sm font-headline text-title-md">{category.title[lang]}</h3>
                <p className="mt-2 text-body-sm text-light-on-surface-variant">{category.description[lang]}</p>
              </article>
            ))}
          </div>
          <a
            href={COMPANY_CONTACT.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-gutter-md inline-flex min-h-[44px] items-center gap-2 font-label text-label-lg text-primary-40 hover:text-obsidian-black"
          >
            {lang === "fr" ? "Accéder à la boutique en ligne" : "Browse the online store"}
            <Icon name="north_east" className="h-4 w-4" />
          </a>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
          <h2 className="font-headline text-headline-md">{lang === "fr" ? "Réalisations associées" : "Related work"}</h2>
          <div className="mt-gutter-md grid gap-gutter-sm md:grid-cols-2">
            {relatedProjects.map((project) => (
              <LocalizedLink
                key={project.slug}
                href={`/works/${project.slug}`}
                className="group border border-warm-grey-border bg-pure-white p-gutter-md hover:border-sky-cyan"
              >
                {project.images[0] && (
                  <div className="relative mb-gutter-sm aspect-[16/9] overflow-hidden bg-light-surface-dim">
                    <Image
                      src={project.images[0].src}
                      alt={project.images[0].alt[lang]}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <span className="font-headline text-title-md group-hover:text-primary-40">{project.title[lang]}</span>
                <span className="mt-1 block text-body-sm text-light-on-surface-variant">{project.summary[lang]}</span>
              </LocalizedLink>
            ))}
          </div>
        </section>
      )}

      <section className="bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto max-w-4xl px-page-margin-mobile lg:px-page-margin">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile lg:text-headline-lg">{words.faq}</h2>
          <div className="divide-y divide-warm-grey-border border-y border-warm-grey-border">
            {service.faq.map((item) => (
              <details key={item.question.en} className="group py-gutter-md">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-headline text-title-md">
                  {item.question[lang]}
                  <Icon name="expand_more" className="h-5 w-5 shrink-0 text-primary-40 transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-2 pr-gutter-lg text-body-md text-light-on-surface-variant">{item.answer[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile lg:text-headline-lg">{words.related}</h2>
          <div className="grid gap-gutter-sm md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <LocalizedLink key={item.slug} href={`/services/${item.domainSlug}/${item.slug}`} data-cursor={item.ctaLabel[lang]} className={`group border border-warm-grey-border bg-pure-white p-gutter-md transition-colors hover:border-sky-cyan ${index === 1 ? "rounded-[18px]" : ""}`}>
                <span className="flex items-center justify-between gap-3 font-headline text-title-md">
                  {item.title[lang]}
                  <Icon name="arrow_forward" className="h-5 w-5 text-sky-cyan transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 block text-body-sm text-light-on-surface-variant">{item.oneLiner[lang]}</span>
              </LocalizedLink>
            ))}
          </div>
        </section>
      )}

      <section id="request" className="scroll-mt-24 bg-dark-surface py-section-mobile text-dark-on-surface lg:py-section">
        <div className="mx-auto grid max-w-[1440px] gap-gutter-xl px-page-margin-mobile lg:grid-cols-2 lg:px-page-margin">
          <div>
            <p className="font-mono text-label-sm uppercase text-sky-cyan">{service.title[lang]}</p>
            <h2 className="mt-gutter-sm font-display text-headline-lg-mobile lg:text-headline-lg">{words.finalCta}</h2>
            <p className="mt-gutter-sm max-w-xl text-body-lg text-dark-on-surface-variant">{words.finalSub}</p>
            <a
              href={`https://wa.me/${COMPANY_CONTACT.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-lg inline-flex min-h-[44px] items-center gap-2 border border-dark-outline px-gutter-md font-label text-label-md hover:border-sky-cyan hover:text-sky-cyan"
            >
              WhatsApp <Icon name="north_east" className="h-4 w-4" />
            </a>
          </div>
          <RequestForm initialServiceSlug={service.slug} initialDomainId={service.domainId} dark />
        </div>
      </section>

      <nav aria-label={lang === "fr" ? "Navigation entre les services" : "Service navigation"} className="mx-auto flex max-w-[1440px] justify-between gap-gutter-md px-page-margin-mobile py-gutter-lg lg:px-page-margin">
        <LocalizedLink href={`/services/${domain.slug}/${previous.slug}`} className="group flex min-h-[44px] max-w-[48%] items-center gap-2 font-label text-label-md hover:text-primary-40">
          <Icon name="arrow_back" className="h-4 w-4" />
          <span><span className="block text-label-sm text-light-on-surface-variant">{words.previous}</span>{previous.title[lang]}</span>
        </LocalizedLink>
        <LocalizedLink href={`/services/${domain.slug}/${next.slug}`} className="group flex min-h-[44px] max-w-[48%] items-center gap-2 text-right font-label text-label-md hover:text-primary-40">
          <span><span className="block text-label-sm text-light-on-surface-variant">{words.next}</span>{next.title[lang]}</span>
          <Icon name="arrow_forward" className="h-4 w-4" />
        </LocalizedLink>
      </nav>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-warm-grey-border bg-pure-white/95 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur lg:hidden">
        <a href="#request" className="flex min-h-[48px] items-center justify-center gap-2 bg-sky-cyan px-gutter-md font-label text-label-lg text-obsidian-black">
          {service.ctaLabel[lang]}
          <Icon name="arrow_forward" className="h-4 w-4" />
        </a>
      </div>
    </main>
  );
}
