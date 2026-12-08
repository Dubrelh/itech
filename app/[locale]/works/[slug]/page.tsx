import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedLink } from "@/components/LocalizedLink";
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
    yearPending: "Year to be confirmed",
    project: "Project",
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
    yearPending: "Année à confirmer",
    project: "Projet",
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
        <div className="relative aspect-[16/9] w-full bg-light-surface-dim lg:aspect-[21/9]">
          <Image
            src={project.images[0].src}
            alt={project.images[0].alt[locale]}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}
      <article className="mx-auto max-w-[1440px] px-page-margin-mobile py-section-mobile lg:px-page-margin lg:py-section">
        <nav aria-label="Breadcrumb" className="mb-gutter-xl font-label text-label-md">
          <LocalizedLink href="/">{copy.home}</LocalizedLink>
          <span aria-hidden="true"> / </span>
          <LocalizedLink href="/works">{copy.works}</LocalizedLink>
        </nav>

        <header className="max-w-4xl">
          <p className="font-mono text-label-sm uppercase text-primary-40">
            {domain?.shortTitle[locale] ?? copy.project}
          </p>
          <h1 className="mt-gutter-sm font-display text-display-lg-mobile lg:text-display-lg">
            {project.title[locale]}
          </h1>
          <p className="mt-gutter-md text-body-lg text-light-on-surface-variant">
            {project.summary[locale]}
          </p>
          <dl className="mt-gutter-lg grid gap-gutter-md border-y border-warm-grey-border py-gutter-md sm:grid-cols-2">
            <div>
              <dt className="font-mono text-label-sm uppercase text-warm-grey-muted">
                {copy.project}
              </dt>
              <dd className="mt-1 font-headline text-title-md">{project.client[locale]}</dd>
            </div>
            <div>
              <dt className="font-mono text-label-sm uppercase text-warm-grey-muted">
                {locale === "fr" ? "Année" : "Year"}
              </dt>
              <dd className="mt-1 font-headline text-title-md">
                {project.year[locale] === "Year to be confirmed" ||
                project.year[locale] === "Année à confirmer"
                  ? copy.yearPending
                  : project.year[locale]}
              </dd>
            </div>
          </dl>
        </header>

        <dl className="mt-section grid gap-gutter-xl border-t border-warm-grey-border pt-gutter-xl md:grid-cols-3">
          {(
            [
              [copy.challenge, project.challenge[locale]],
              [copy.solution, project.solution[locale]],
              [copy.result, project.result[locale]],
            ] as const
          ).map(([heading, content]) => (
            <div key={heading}>
              <dt className="font-headline text-title-lg">{heading}</dt>
              <dd className="mt-gutter-xs text-body-md text-light-on-surface-variant">
                {content}
              </dd>
            </div>
          ))}
        </dl>

        {project.images.length > 1 && (
          <section className="mt-section" aria-label={locale === "fr" ? "Galerie du projet" : "Project gallery"}>
            <div className="grid gap-gutter-md md:grid-cols-2">
              {project.images.slice(1).map((photo, index) => (
                <figure
                  key={photo.src}
                  className={index === 0 ? "md:col-span-2" : ""}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-light-surface-dim">
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-body-sm text-light-on-surface-variant">
                    {photo.alt[locale]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="mt-section border-t border-warm-grey-border pt-gutter-xl">
          <h2 className="font-headline text-headline-md">{copy.skills}</h2>
          <ul className="mt-gutter-md flex flex-wrap gap-2">
            {project.skills[locale].map((skill) => (
              <li
                key={skill}
                className="border border-warm-grey-border bg-pure-white px-gutter-sm py-2 font-mono text-label-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-section border-t border-warm-grey-border pt-gutter-xl">
          <h2 className="font-headline text-headline-md">{copy.services}</h2>
          <ul className="mt-gutter-md flex flex-wrap gap-gutter-sm">
            {relatedServices.map((service) => {
              const serviceDomain = DOMAINS.find(
                (item) => item.id === service.domainId
              );
              return (
                <li key={service.slug}>
                  <LocalizedLink
                    href={`/services/${service.domainSlug}/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center border border-warm-grey-border bg-pure-white px-gutter-sm font-label text-label-md hover:border-sky-cyan hover:text-primary-40"
                  >
                    {service.title[locale]}
                  </LocalizedLink>
                  {serviceDomain && (
                    <span className="sr-only">{serviceDomain.fullTitle[locale]}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {nextProject && nextProject.slug !== project.slug && (
          <section className="mt-section border-t border-warm-grey-border pt-gutter-xl">
            <p className="font-mono text-label-sm uppercase text-primary-40">{copy.nextProject}</p>
            <LocalizedLink
              href={`/works/${nextProject.slug}`}
              className="mt-gutter-sm inline-flex items-center gap-gutter-sm font-display text-headline-lg-mobile hover:text-primary-40 lg:text-headline-lg"
            >
              {nextProject.title[locale]}
            </LocalizedLink>
          </section>
        )}
      </article>
    </main>
  );
}
