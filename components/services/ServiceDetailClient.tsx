"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocalizedLink } from "@/components/LocalizedLink";
import { RequestForm } from "@/components/RequestForm";
import { ServiceOfferBadge } from "@/components/services/ServiceOfferBadge";
import { WhyChoose } from "@/components/WhyChoose";
import {
  ImageReveal,
  Reveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";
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
      <section className="relative isolate min-h-[520px] overflow-hidden bg-[#0A0A0A] text-white">
        <Image
          src={domain.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.78) 48%, rgba(10,10,10,0.38) 100%), linear-gradient(0deg, rgba(10,10,10,0.45) 0%, transparent 58%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[520px] max-w-[1440px] flex-col justify-center px-page-margin-mobile py-gutter-xl lg:px-page-margin lg:py-section">
          <nav aria-label="Breadcrumb" className="mb-gutter-xl font-label text-label-md text-white/75">
            <LocalizedLink href="/services" className="hover:text-sky-cyan">{words.services}</LocalizedLink>
            <span aria-hidden="true"> / </span>
            <LocalizedLink href={`/services#domain-${domain.letter.toLowerCase()}`} className="hover:text-sky-cyan">
              {domain.fullTitle[lang]}
            </LocalizedLink>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-white">{service.title[lang]}</span>
          </nav>
          <div className="max-w-5xl">
              <TextReveal
                as="h1"
                mode="lines"
                text={service.title[lang]}
                immediate
                className="max-w-4xl font-display text-display-lg-mobile lg:text-display-lg"
              />
              <Reveal immediate delay={0.12}>
                <p className="mt-gutter-md max-w-2xl text-body-md text-white/85 lg:text-body-lg">
                  {service.oneLiner[lang]}
                </p>
              </Reveal>
              <Reveal immediate delay={0.16} className="mt-gutter-md">
                <ServiceOfferBadge />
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
                  className="inline-flex min-h-[48px] items-center border border-white/50 px-gutter-md font-label text-label-lg text-white transition-colors hover:border-sky-cyan hover:text-sky-cyan"
                >
                  {words.talk}
                </LocalizedLink>
                {service.slug === "online-hardware-store" && (
                  <a
                    href={COMPANY_CONTACT.shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 border border-white/50 px-gutter-md font-label text-label-lg text-white transition-colors hover:border-sky-cyan hover:text-sky-cyan"
                  >
                    {lang === "fr" ? "Visiter la boutique" : "Visit the store"}
                    <Icon name="north_east" className="h-4 w-4" />
                  </a>
                )}
              </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto grid max-w-[1440px] gap-gutter-md px-page-margin-mobile lg:grid-cols-12 lg:items-center lg:px-page-margin">
          <p className="font-mono text-label-sm uppercase text-primary-40 lg:col-span-3">
            {lang === "fr" ? "Notre philosophie" : "Our philosophy"}
          </p>
          <Reveal className="lg:col-span-9">
            <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg">
              {lang === "fr" ? "Comprendre avant de construire." : "Understand before building."}
            </h2>
            <p className="mt-gutter-sm max-w-3xl text-body-lg text-light-on-surface-variant">
              {service.philosophy[lang]}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-section-mobile px-page-margin-mobile py-section-mobile lg:grid-cols-2 lg:gap-gutter-xl lg:px-page-margin lg:py-section">
        <Reveal>
          <h2 className="font-headline text-headline-md">{words.forWhom}</h2>
          <ul className="mt-gutter-md space-y-3">
            {service.forWhom.map((item, index) => (
              <li key={item.en} className="flex gap-3 text-body-md text-light-on-surface-variant">
                <span className="font-mono text-primary-40">0{index + 1}</span>
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </Reveal>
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
          <Stagger className="grid gap-gutter-sm md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <StaggerItem key={step.title.en}>
                <article className={`h-full border border-warm-grey-border bg-pure-white p-gutter-md ${index === 1 ? "rounded-[18px]" : ""}`}>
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
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WhyChoose
        reasons={service.whyUs}
        eyebrow={{ en: "Our commitment", fr: "Notre engagement" }}
        title={{ en: "Why choose i-tech.", fr: "Pourquoi choisir i-tech." }}
        showPhilosophy={false}
      />

      {(associatedPartners.length > 0 || service.tools.length > 0) && (
        <section className="border-y border-warm-grey-border bg-light-surface-dim py-gutter-xl">
          <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
            <h2 className="font-headline text-headline-md">{words.brands}</h2>
            {associatedPartners.length > 0 ? (
              <Stagger className="mt-gutter-md flex flex-wrap items-center gap-gutter-md">
                {associatedPartners.map((partner) => (
                  <StaggerItem key={partner.id}>
                    <div className="flex min-h-16 min-w-32 items-center justify-center border border-warm-grey-border bg-pure-white p-3">
                      <Image src={partner.logo} alt={partner.name} width={160} height={72} sizes="160px" className="max-h-12 w-auto object-contain" />
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            ) : (
              <Stagger className="mt-gutter-md flex flex-wrap gap-2">
                {service.tools.map((tool) => (
                  <StaggerItem key={tool}>
                    <span className="inline-flex min-h-10 items-center border border-warm-grey-border bg-pure-white px-gutter-sm py-2 font-mono text-label-md">{tool}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>
        </section>
      )}

      {service.slug === "online-hardware-store" && (
        <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
          <h2 className="mb-gutter-lg font-headline text-headline-md">
            {lang === "fr" ? "Catégories disponibles" : "Product categories"}
          </h2>
          <Stagger className="grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((category) => (
              <StaggerItem key={category.id}>
                <article className="h-full border border-warm-grey-border bg-pure-white p-gutter-md">
                  <Icon name={category.icon} className="h-6 w-6 text-primary-40" />
                  <h3 className="mt-gutter-sm font-headline text-title-md">{category.title[lang]}</h3>
                  <p className="mt-2 text-body-sm text-light-on-surface-variant">{category.description[lang]}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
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
          <Stagger className="mt-gutter-md grid gap-gutter-sm md:grid-cols-2">
            {relatedProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <LocalizedLink
                  href={`/works/${project.slug}`}
                  className="group block h-full border border-warm-grey-border bg-pure-white p-gutter-md hover:border-sky-cyan"
                >
                  {project.images[0] && (
                    <ImageReveal className="relative mb-gutter-sm aspect-[16/9] overflow-hidden bg-light-surface-dim">
                      <Image
                        src={project.images[0].src}
                        alt={project.images[0].alt[lang]}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </ImageReveal>
                  )}
                  <span className="font-headline text-title-md group-hover:text-primary-40">{project.title[lang]}</span>
                  <span className="mt-1 block text-body-sm text-light-on-surface-variant">{project.summary[lang]}</span>
                </LocalizedLink>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <section className="bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto max-w-4xl px-page-margin-mobile lg:px-page-margin">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile lg:text-headline-lg">{words.faq}</h2>
          <Stagger className="divide-y divide-warm-grey-border border-y border-warm-grey-border">
            {service.faq.map((item) => (
              <StaggerItem key={item.question.en}>
                <details className="group py-gutter-md">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-headline text-title-md">
                    {item.question[lang]}
                    <Icon name="expand_more" className="h-5 w-5 shrink-0 text-primary-40 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="max-w-3xl pb-2 pr-gutter-lg text-body-md text-light-on-surface-variant">{item.answer[lang]}</p>
                </details>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile lg:text-headline-lg">{words.related}</h2>
          <Stagger className="grid gap-gutter-sm md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <StaggerItem key={item.slug}>
                <LocalizedLink href={`/services/${item.domainSlug}/${item.slug}`} data-cursor={item.ctaLabel[lang]} className={`group block h-full border border-warm-grey-border bg-pure-white p-gutter-md transition-colors hover:border-sky-cyan ${index === 1 ? "rounded-[18px]" : ""}`}>
                  <span className="flex items-center justify-between gap-3 font-headline text-title-md">
                    {item.title[lang]}
                    <Icon name="arrow_forward" className="h-5 w-5 text-sky-cyan transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 block text-body-sm text-light-on-surface-variant">{item.oneLiner[lang]}</span>
                  <ServiceOfferBadge />
                </LocalizedLink>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <section id="request" className="scroll-mt-24 bg-dark-surface py-section-mobile text-dark-on-surface lg:py-section">
        <div className="mx-auto grid max-w-[1440px] gap-gutter-xl px-page-margin-mobile lg:grid-cols-2 lg:px-page-margin">
          <Reveal>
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
          </Reveal>
          <Reveal delay={0.1}>
            <RequestForm initialServiceSlug={service.slug} initialDomainId={service.domainId} dark />
          </Reveal>
        </div>
      </section>

      <Reveal>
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
      </Reveal>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-warm-grey-border bg-pure-white/95 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur lg:hidden">
        <a href="#request" className="flex min-h-[48px] items-center justify-center gap-2 bg-sky-cyan px-gutter-md font-label text-label-lg text-obsidian-black">
          {service.ctaLabel[lang]}
          <Icon name="arrow_forward" className="h-4 w-4" />
        </a>
      </div>
    </main>
  );
}
