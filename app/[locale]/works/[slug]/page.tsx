import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedLink } from "@/components/LocalizedLink";
import { Icon } from "@/components/Icon";
import { ImageReveal, Reveal, Stagger, StaggerItem, TextReveal } from "@/components/motion";
import { DOMAINS, getDomainById } from "@/data/domains";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { isLang } from "@/data/types";
import { SITE_URL, createPageMetadata } from "@/lib/metadata";

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

const pageCopy = {
  en: {
    home: "Home",
    works: "Works",
    challenge: "The challenge",
    solution: "The approach",
    result: "Outcome",
    services: "Services involved",
    relatedServices: "Related services",
    nextProject: "Next project",
    skills: "Work included",
    client: "Client",
  },
  fr: {
    home: "Accueil",
    works: "Réalisations",
    challenge: "Le défi",
    solution: "L’approche",
    result: "Résultat",
    services: "Services concernés",
    relatedServices: "Services associés",
    nextProject: "Projet suivant",
    skills: "Interventions réalisées",
    client: "Client",
  },
} as const;

export function generateStaticParams() {
  return PROJECTS.length
    ? PROJECTS.map((project) => ({ slug: project.slug }))
    : [{ slug: "__no-verified-projects__" }];
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLang(locale)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return createPageMetadata({
    lang: locale,
    path: `/works/${project.slug}`,
    title: project.title[locale],
    description: project.summary[locale],
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  if (!isLang(locale)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const copy = pageCopy[locale];
  const domain = getDomainById(project.domain);
  const canonical = new URL(
    `/${locale}/works/${project.slug}`,
    SITE_URL
  ).toString();
  const relatedServices = project.serviceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service) => service !== undefined);
  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.home,
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: copy.works,
        item: `${SITE_URL}/${locale}/works`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title[locale],
        item: canonical,
      },
    ],
  };

  return (
    <main className="flex-1 bg-light-surface text-light-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />
      {project.images[0] && (
        <ImageReveal
          immediate
          className="relative mx-auto aspect-[16/9] w-[calc(100%-3rem)] max-w-[1280px] overflow-hidden bg-light-surface-dim lg:aspect-[21/9] lg:w-[calc(100%-8rem)]"
        >
          <Image
            src={project.images[0].src}
            alt={project.images[0].alt[locale]}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </ImageReveal>
      )}
      <article className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
        <nav aria-label="Breadcrumb" className="mb-gutter-xl font-label text-label-md">
          <LocalizedLink href="/">{copy.home}</LocalizedLink>
          <span aria-hidden="true"> / </span>
          <LocalizedLink href="/works">{copy.works}</LocalizedLink>
        </nav>

        <header className="max-w-4xl">
          <p className="font-mono text-label-sm uppercase text-primary-40">
          {domain?.shortTitle[locale] ?? copy.client}
          </p>
          <TextReveal
            as="h1"
            mode="words"
            text={project.title[locale]}
            immediate
            className="mt-gutter-sm font-display text-display-lg-mobile lg:text-display-lg"
          />
          <Reveal immediate delay={0.12}>
            <p className="mt-gutter-md text-body-lg text-light-on-surface-variant">
              {project.summary[locale]}
            </p>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <dl className="mt-gutter-lg grid gap-gutter-md border-y border-warm-grey-border py-gutter-md">
              <div>
                <dt className="font-mono text-label-sm uppercase text-warm-grey-muted">
                  {copy.client}
                </dt>
                <dd className="mt-1 font-headline text-title-md">{project.client[locale]}</dd>
              </div>
            </dl>
          </Reveal>
        </header>

        <Stagger className="mt-section">
          <dl className={`grid gap-gutter-xl border-t border-warm-grey-border pt-gutter-xl ${project.result ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {[
              [copy.challenge, project.challenge[locale]],
              [copy.solution, project.solution[locale]],
              ...(project.result
                ? [[copy.result, project.result[locale]] as const]
                : []),
            ].map(([heading, content]) => (
              <div key={heading}>
                <dt className="font-headline text-title-lg">{heading}</dt>
                <dd className="mt-gutter-xs text-body-md text-light-on-surface-variant">
                  {content}
                </dd>
              </div>
            ))}
          </dl>
        </Stagger>

        {project.images.length > 1 && (
          <section className="mt-section" aria-label={locale === "fr" ? "Galerie du projet" : "Project gallery"}>
            <Stagger className="grid gap-gutter-md md:grid-cols-2">
              {project.images.slice(1).map((photo) => (
                <StaggerItem key={photo.src} className="min-w-0">
                  <figure>
                    <ImageReveal className="relative aspect-[2/1] overflow-hidden bg-light-surface-dim">
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    </ImageReveal>
                    <Reveal>
                      <figcaption className="mt-2 text-body-sm text-light-on-surface-variant">
                        {photo.alt[locale]}
                      </figcaption>
                    </Reveal>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        )}

        <Reveal className="mt-section border-t border-warm-grey-border pt-gutter-xl">
          <h2 className="font-headline text-headline-md">{copy.skills}</h2>
          <Stagger className="mt-gutter-md flex flex-wrap gap-2">
            {project.skills[locale].map((skill) => (
              <StaggerItem key={skill}>
                <span className="inline-flex min-h-[36px] items-center border border-warm-grey-border bg-pure-white px-gutter-sm py-2 font-mono text-label-sm">
                  {skill}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <Reveal className="mt-section border-t border-warm-grey-border pt-gutter-xl">
          <h2 className="font-headline text-headline-md">{copy.services}</h2>
          <Stagger className="mt-gutter-md flex flex-wrap gap-gutter-sm">
            {relatedServices.map((service) => {
              const serviceDomain = DOMAINS.find(
                (item) => item.id === service.domainId
              );
              return (
                <StaggerItem key={service.slug}>
                  <div>
                  <LocalizedLink
                    href={`/services/${service.domainSlug}/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white px-gutter-sm font-label text-label-md hover:border-sky-cyan hover:text-primary-40"
                  >
                    {service.title[locale]}
                  </LocalizedLink>
                  {serviceDomain && (
                    <span className="sr-only">{serviceDomain.fullTitle[locale]}</span>
                  )}
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Reveal>

        {nextProject && nextProject.slug !== project.slug && (
          <Reveal className="mt-section border-t border-warm-grey-border pt-gutter-xl">
            <p className="font-mono text-label-sm uppercase text-primary-40">{copy.nextProject}</p>
            <LocalizedLink
              href={`/works/${nextProject.slug}`}
              className="group mt-gutter-sm inline-flex items-center gap-gutter-sm font-display text-headline-lg-mobile hover:text-primary-40 lg:text-headline-lg"
            >
              <Icon
                name="arrow_forward"
                className="h-6 w-6 shrink-0 text-sky-cyan transition-transform duration-300 group-hover:translate-x-1"
              />
              {nextProject.title[locale]}
            </LocalizedLink>
          </Reveal>
        )}
      </article>
    </main>
  );
}
