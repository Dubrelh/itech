import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DOMAINS, getDomainBySlug } from "@/data/domains";
import { SERVICES } from "@/data/services";
import { isLang } from "@/data/types";
import { getPageMetadata } from "@/lib/page-metadata";
import ContactClient from "./ContactClient";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    domain?: string | string[];
    service?: string | string[];
  }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  return getPageMetadata(locale, "contact");
}

async function ContactPageContent({
  searchParams,
}: Pick<ContactPageProps, "searchParams">) {
  const { domain, service } = await searchParams;
  const requestedDomain = Array.isArray(domain) ? domain[0] : domain;
  const requestedService = Array.isArray(service) ? service[0] : service;
  const requestedDomainDefinition =
    getDomainBySlug(requestedDomain ?? "") ??
    DOMAINS.find(
      (item) =>
        item.id === requestedDomain || item.letter === requestedDomain
    );
  const initialDomainId = requestedDomainDefinition?.id ?? null;
  const selectedService = SERVICES.find(
    (item) =>
      item.slug === requestedService &&
      (!initialDomainId || item.domainId === initialDomainId)
  );

  return (
    <ContactClient
      initialDomainId={initialDomainId}
      initialServiceSlug={selectedService?.slug}
    />
  );
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <Suspense fallback={<ContactClient initialDomainId={null} />}>
      <ContactPageContent searchParams={searchParams} />
    </Suspense>
  );
}
