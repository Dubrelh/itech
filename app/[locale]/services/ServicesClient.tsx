"use client";

// Page Services : style editorial (services_editorial.html) + motifs visuels animes au scroll + Stagger
import {
  COMPANY_CONTACT,
  PRODUCT_CATEGORIES,
} from "@/lib/data";
import { DOMAINS } from "@/data/domains";
import { getServicesForDomain } from "@/data/services";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/Icon";
import { LocalizedLink } from "@/components/LocalizedLink";
import {
  ImageReveal,
  Parallax,
  Reveal,
  SlideReveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export default function ServicesPage() {
  const { lang, t } = useLanguage();

  const editorialSections = DOMAINS.map((domain) => ({
    id: `domain-${domain.letter.toLowerCase()}`,
    domainSlug: domain.slug,
    title: domain.fullTitle[lang],
    sub: domain.description[lang],
    items: getServicesForDomain(domain.id),
    headingTag: domain.letter === "A" ? ("h1" as const) : ("h2" as const),
    motif: domain.accentPattern,
  }));

  return (
    <main id="services-top" className="flex-1 bg-light-surface overflow-x-clip">
      {editorialSections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className="py-section-mobile lg:py-section border-b border-warm-grey-border"
        >
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Colonne editoriale principale */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                <div>
                  {sec.headingTag === "h1" ? (
                    <TextReveal
                      as="h1"
                      mode="words"
                      text={sec.title}
                      immediate
                      className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md"
                    />
                  ) : (
                    <TextReveal
                      as="h2"
                      mode="words"
                      text={sec.title}
                      className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface mb-gutter-md"
                    />
                  )}
                  <Reveal immediate={sec.headingTag === "h1"} delay={0.08}>
                    <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                      {sec.sub}
                    </p>
                  </Reveal>
                </div>

                <Stagger immediate={sec.headingTag === "h1"}>
                  <div className="grid gap-gutter-sm pt-gutter-xs sm:grid-cols-2">
                    {sec.items.map((item, index) => (
                      <StaggerItem key={item.slug}>
                        <LocalizedLink
                          href={`/services/${sec.domainSlug}/${item.slug}`}
                          data-cursor={item.ctaLabel[lang]}
                          className={`service-item group flex h-full min-h-[150px] flex-col justify-between gap-gutter-md border border-warm-grey-border bg-pure-white p-gutter-md text-light-on-surface transition-colors hover:border-sky-cyan hover:bg-light-surface-dim ${
                            index % 3 === 1 ? "rounded-[18px]" : ""
                          }`}
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span className="flex items-start gap-gutter-sm">
                              <Icon name={item.icon} className="mt-1 h-5 w-5 shrink-0 text-primary-40" />
                              <span>
                                <span className="block font-headline text-title-md">
                                  {item.title[lang]}
                                </span>
                                <span className="mt-2 block font-body text-body-sm text-light-on-surface-variant">
                                  {item.oneLiner[lang]}
                                </span>
                              </span>
                            </span>
                            <Icon
                              name="arrow_forward"
                              className="h-5 w-5 shrink-0 text-sky-cyan transition-transform group-hover:translate-x-1"
                            />
                          </span>
                          <span className="font-mono text-label-sm uppercase text-primary-40">
                            {item.ctaLabel[lang]}
                          </span>
                        </LocalizedLink>
                      </StaggerItem>
                    ))}
                  </div>
                </Stagger>
              </div>

              {/* Colonne droite aeree avec motif visuel + parallax & scroll-zoom */}
              <div className="hidden lg:flex lg:col-span-7 lg:justify-end pt-gutter-xl">
                <Parallax offset={18} className="w-full flex justify-end">
                  {sec.motif === "blueprint" && (
                    <SlideReveal direction="right" className="w-full max-w-md rounded-none border border-warm-grey-border bg-dark-surface blueprint-grid p-gutter-lg text-dark-on-surface">
                      <div className="flex items-center justify-between mb-gutter-sm">
                        <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
                          {t.services.topologyLabel}
                        </span>
                        <span className="w-2 h-2 bg-sky-cyan inline-block" aria-hidden="true" />
                      </div>
                      <svg viewBox="0 0 360 120" className="w-full h-auto" fill="none" aria-hidden="true">
                        <line x1="40" y1="60" x2="180" y2="25" stroke="#34C1FA" strokeWidth="1.5" />
                        <line x1="40" y1="60" x2="180" y2="95" stroke="var(--color-dark-outline)" strokeWidth="1.5" />
                        <line x1="180" y1="25" x2="320" y2="60" stroke="#34C1FA" strokeWidth="1.5" />
                        <line x1="180" y1="95" x2="320" y2="60" stroke="#34C1FA" strokeWidth="1.5" />
                        <rect x="30" y="50" width="20" height="20" fill="var(--color-dark-surface)" stroke="#34C1FA" strokeWidth="1.5" />
                        <rect x="170" y="15" width="20" height="20" fill="#34C1FA" />
                        <rect x="170" y="85" width="20" height="20" fill="var(--color-dark-surface)" stroke="var(--color-dark-on-surface)" strokeWidth="1.5" />
                        <rect x="310" y="50" width="20" height="20" fill="var(--color-dark-surface)" stroke="#34C1FA" strokeWidth="1.5" />
                      </svg>
                    </SlideReveal>
                  )}

                  {sec.motif === "browser" && (
                    <SlideReveal direction="right" className="w-full max-w-md rounded-none border border-warm-grey-border bg-light-surface-dim">
                      <div className="px-gutter-sm py-2 border-b border-warm-grey-border flex items-center justify-between bg-pure-white">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 bg-obsidian-black inline-block" />
                          <span className="w-2.5 h-2.5 bg-sky-cyan inline-block" />
                          <span className="w-2.5 h-2.5 bg-warm-grey-border inline-block" />
                        </div>
                        <span className="font-mono text-label-sm text-warm-grey-muted">
                          project.ts
                        </span>
                      </div>
                      <div className="p-gutter-md font-mono text-label-sm text-light-on-surface space-y-1.5">
                        <div>
                          <span className="text-primary-40">const</span> stack = [
                        </div>
                        <div className="pl-4">
                          <span className="text-primary-40">&apos;Next.js&apos;</span>,{" "}
                          <span className="text-primary-40">&apos;TypeScript&apos;</span>,{" "}
                          <span className="text-primary-40">&apos;SEO&apos;</span>]
                        </div>
                        <div>];</div>
                      </div>
                    </SlideReveal>
                  )}

                  {sec.motif === "mosaic" && (
                    <ImageReveal className="w-full max-w-sm rounded-none bg-obsidian-black p-gutter-md border border-obsidian-black">
                      <div className="rounded-none overflow-hidden bg-pure-white p-gutter-sm flex flex-col gap-gutter-sm">
                        <div className="flex items-center justify-between pb-2 border-b border-warm-grey-border">
                          <span className="font-headline text-title-md text-obsidian-black">i-tech</span>
                          <span className="bg-sky-cyan text-obsidian-black px-2 py-0.5 font-mono text-label-sm uppercase">
                            {t.services.liveFeed}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="aspect-square bg-obsidian-black p-gutter-sm flex items-end">
                            <span className="font-display text-title-lg text-pure-white">i-tech</span>
                          </div>
                          <div className="aspect-square bg-sky-cyan p-gutter-sm flex flex-col justify-between">
                            <span className="font-mono text-label-sm uppercase text-obsidian-black">
                              {t.services.reach}
                            </span>
                            <span className="font-display text-headline-md text-obsidian-black">
                              {lang === "fr" ? "Votre contenu" : "Your content"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </ImageReveal>
                  )}

                  {sec.motif === "gallery" && (
                    <ImageReveal className="w-full max-w-md border border-warm-grey-border bg-pure-white p-gutter-md">
                      <div className="aspect-[16/10] border border-warm-grey-border bg-light-surface-dim p-gutter-lg flex flex-col justify-between">
                        <span className="font-mono text-label-sm uppercase text-warm-grey-muted">
                          {lang === "fr" ? "Identité visuelle" : "Visual identity"}
                        </span>
                        <span className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
                          i-tech
                        </span>
                        <span className="h-1 w-2/3 bg-sky-cyan" aria-hidden="true" />
                      </div>
                    </ImageReveal>
                  )}
                </Parallax>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-warm-grey-border bg-light-surface py-section-mobile lg:py-section">
        <div className="mx-auto max-w-[1440px] px-page-margin-mobile lg:px-page-margin">
          <div className="grid gap-gutter-xl lg:grid-cols-12">
            <div className="lg:col-span-4">
              <TextReveal
                as="h2"
                text={lang === "fr" ? "Une méthode claire" : "A clear process"}
                className="font-display text-headline-lg-mobile text-light-on-surface lg:text-headline-lg"
              />
              <p className="mt-gutter-sm max-w-md text-body-md text-light-on-surface-variant">
                {lang === "fr"
                  ? "Chaque intervention commence par la compréhension de vos besoins et se poursuit avec un périmètre défini ensemble."
                  : "Every engagement starts by understanding your needs and continues with a scope agreed together."}
              </p>
            </div>
            <ol className="grid gap-gutter-sm sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              {(lang === "fr"
                ? [
                    ["Comprendre", "Écouter vos objectifs, usages et contraintes."],
                    ["Recommander", "Présenter une approche adaptée à votre besoin."],
                    ["Construire", "Réaliser le périmètre validé ensemble."],
                    ["Accompagner", "Échanger sur la remise et le suivi utile."],
                  ]
                : [
                    ["Understand", "Listen to your goals, use cases and constraints."],
                    ["Recommend", "Present an approach suited to your needs."],
                    ["Build", "Deliver the scope agreed together."],
                    ["Support", "Discuss handover and any useful follow-up."],
                  ]
              ).map(([title, description], index) => (
                <li key={title} className="border border-warm-grey-border bg-light-surface-dim p-gutter-md">
                  <span className="font-mono text-label-sm text-primary-40">0{index + 1}</span>
                  <h3 className="mt-gutter-sm font-headline text-title-md text-light-on-surface">{title}</h3>
                  <p className="mt-2 text-body-sm text-light-on-surface-variant">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-warm-grey-border bg-light-surface-dim py-section-mobile lg:py-section">
        <div className="mx-auto max-w-4xl px-page-margin-mobile lg:px-page-margin">
          <h2 className="mb-gutter-lg font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">
            {lang === "fr" ? "Questions fréquentes" : "Frequently asked questions"}
          </h2>
          <div className="divide-y divide-warm-grey-border border-y border-warm-grey-border">
            {(lang === "fr"
              ? [
                  [
                    "Comment choisir le service adapté à mon besoin ?",
                    "Décrivez-nous votre activité, vos objectifs et vos contraintes. Nous commencerons par comprendre votre besoin avant de vous orienter.",
                  ],
                  [
                    "Puis-je demander une évaluation avant de choisir une solution ?",
                    "Oui. Une évaluation des besoins informatiques est proposée pour examiner la situation, les priorités et les options possibles.",
                  ],
                  [
                    "Les services sont-ils adaptés à mon budget ?",
                    "Nous échangeons sur votre budget avant de recommander un périmètre et des options adaptés.",
                  ],
                ]
              : [
                  [
                    "How do I choose the right service?",
                    "Tell us about your activity, goals and constraints. We will first understand your needs, then help identify a suitable service.",
                  ],
                  [
                    "Can I request an assessment before choosing a solution?",
                    "Yes. Our IT needs assessment reviews the situation, priorities and possible options.",
                  ],
                  [
                    "Can the services fit my budget?",
                    "We discuss your budget before recommending an appropriate scope and options.",
                  ],
                ]
            ).map(([question, answer]) => (
              <details key={question} className="group py-gutter-md">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-headline text-title-md text-light-on-surface">
                  {question}
                  <Icon name="expand_more" className="h-5 w-5 shrink-0 text-primary-40 transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-2 pr-gutter-lg text-body-md text-light-on-surface-variant">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="products"
        className="bg-light-surface-dim py-section-mobile lg:py-section border-b border-warm-grey-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-xl items-end">
            <TextReveal
              as="h2"
              text={t.services.productsTitle}
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface lg:col-span-6"
            />
            <Reveal className="font-body text-body-md text-light-on-surface-variant text-pretty lg:col-span-6">
              {t.services.productsSub}
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {PRODUCT_CATEGORIES.map((product) => (
              <StaggerItem key={product.id}>
                <article className="h-full border border-warm-grey-border bg-pure-white p-gutter-md flex flex-col gap-gutter-sm">
                  <Icon name={product.icon} className="w-7 h-7 text-primary-40" />
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {product.title[lang]}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {product.description[lang]}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-gutter-xl flex justify-center">
            <a
              href={COMPANY_CONTACT.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyan-sweep inline-flex items-center gap-gutter-xs min-h-[44px] bg-sky-cyan px-gutter-md py-gutter-sm font-label text-label-lg text-obsidian-black hover:bg-obsidian-black hover:text-pure-white transition-colors"
            >
              <span>{t.services.storeCta}</span>
              <Icon name="north_east" className="w-5 h-5" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
