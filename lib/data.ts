import { COMPANY_CONTACT, EXPERTISE_HIGHLIGHTS } from "@/data/company";
import { CLIENTS, type Client } from "@/data/clients";
import { type DomainId } from "@/data/types";
import { getDomainById } from "@/data/domains";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { PROJECTS as PROJECT_RECORDS } from "@/data/projects";
import { SERVICES } from "@/data/services";

export type { Lang } from "@/data/types";
export type DomainKey = DomainId;
export { COMPANY_CONTACT, CLIENTS, EXPERTISE_HIGHLIGHTS, PRODUCT_CATEGORIES };
export type ClientItem = Client;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
export type ExpertiseHighlight = (typeof EXPERTISE_HIGHLIGHTS)[number];

export interface ProjectItem {
  id: string;
  title: Record<"en" | "fr", string>;
  domainKey: DomainKey;
  year?: Record<"en" | "fr", string>;
  image: string;
  imageAlt: Record<"en" | "fr", string>;
  gallery: { src: string; alt: Record<"en" | "fr", string> }[];
  client: Record<"en" | "fr", string>;
  domainLabel: Record<"en" | "fr", string>;
  shortTag: Record<"en" | "fr", string>;
  homeCaption: Record<"en" | "fr", string>;
  tools: Record<"en" | "fr", string[]>;
  challenge: Record<"en" | "fr", string>;
  solution: Record<"en" | "fr", string>;
  result?: Record<"en" | "fr", string>;
}

export const PROJECTS: ProjectItem[] = PROJECT_RECORDS.map((project) => ({
  id: project.slug,
  title: project.title,
  domainKey: project.domain,
  year: project.year,
  image: project.images[0]?.src ?? "",
  imageAlt: project.images[0]?.alt ?? project.title,
  gallery: project.images,
  client: project.client,
  domainLabel: {
    en: getDomainById(project.domain)?.shortTitle.en ?? project.domain,
    fr: getDomainById(project.domain)?.shortTitle.fr ?? project.domain,
  },
  shortTag: {
    en: getDomainById(project.domain)?.shortTitle.en ?? project.domain,
    fr: getDomainById(project.domain)?.shortTitle.fr ?? project.domain,
  },
  homeCaption: { en: project.summary.en, fr: project.summary.fr },
  tools: project.skills,
  challenge: project.challenge,
  solution: project.solution,
  result: project.result,
}));

export interface ServiceItemData {
  id: string;
  icon: string;
  title: Record<"en" | "fr", string>;
  description: Record<"en" | "fr", string>;
  domainSlug: string;
  ctaType: "quote" | "assessment" | "request";
  ctaLabel: Record<"en" | "fr", string>;
}

function getLegacyServices(domainId: DomainId): ServiceItemData[] {
  return SERVICES.filter((item) => item.domainId === domainId).map((item) => ({
    id: item.slug,
    icon: item.icon,
    title: item.title,
    description: item.oneLiner,
    domainSlug: item.domainSlug,
    ctaType: item.ctaType,
    ctaLabel: item.ctaLabel,
  }));
}

export const DOMAIN_A_SERVICES = getLegacyServices("infrastructure");
export const DOMAIN_B_SERVICES = getLegacyServices("software");
export const DOMAIN_C_SERVICES = getLegacyServices("digital");
export const DOMAIN_D_SERVICES = getLegacyServices("brand");
