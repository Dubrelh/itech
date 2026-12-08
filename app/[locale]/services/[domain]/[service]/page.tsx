import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";
import { COMPANY_CONTACT, COMPANY_NAME } from "@/data/company";
import { getDomainBySlug } from "@/data/domains";
import { SERVICES, getServiceByRoute } from "@/data/services";
import { isLang } from "@/data/types";
import { SITE_URL, createPageMetadata } from "@/lib/metadata";

interface ServicePageProps {
  params: Promise<{ locale: string; domain: string; service: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    domain: service.domainSlug,
    service: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale, domain, service: serviceSlug } = await params;
  if (!isLang(locale)) notFound();

  const service = getServiceByRoute(domain, serviceSlug);
  if (!service) notFound();

  return createPageMetadata({
    lang: locale,
    path: `/services/${domain}/${service.slug}`,
    title: service.title[locale],
    description: service.oneLiner[locale],
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale, domain: domainSlug, service: serviceSlug } = await params;
  if (!isLang(locale)) notFound();

  const service = getServiceByRoute(domainSlug, serviceSlug);
  const domain = getDomainBySlug(domainSlug);
  if (!service || !domain) notFound();

  const canonical = new URL(
    `/${locale}/services/${domainSlug}/${service.slug}`,
    SITE_URL
  ).toString();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title[locale],
      description: service.oneLiner[locale],
      serviceType: domain.fullTitle[locale],
      url: canonical,
      provider: {
        "@type": "LocalBusiness",
        name: COMPANY_NAME,
        telephone: COMPANY_CONTACT.phone,
        email: COMPANY_CONTACT.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY_CONTACT.address,
          addressLocality: "Douala",
          addressCountry: "CM",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: locale === "fr" ? "Accueil" : "Home",
          item: `${SITE_URL}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/${locale}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: domain.fullTitle[locale],
          item: `${SITE_URL}/${locale}/services#domain-${domain.letter.toLowerCase()}`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: service.title[locale],
          item: canonical,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faq.map((item) => ({
        "@type": "Question",
        name: item.question[locale],
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer[locale],
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ServiceDetailClient service={service} domain={domain} />
    </>
  );
}
