import type { DomainId, LocalizedText } from "./types";

export interface DomainDefinition {
  id: DomainId;
  letter: "A" | "B" | "C" | "D";
  slug: string;
  shortTitle: LocalizedText;
  fullTitle: LocalizedText;
  description: LocalizedText;
  tag: LocalizedText;
  image: string;
}

export const DOMAINS: DomainDefinition[] = [
  {
    id: "infrastructure",
    letter: "A",
    slug: "it-infrastructure",
    shortTitle: { en: "Infrastructure", fr: "Infrastructure" },
    fullTitle: {
      en: "IT Infrastructure, Hardware & Security",
      fr: "Infrastructure informatique, matériel et sécurité",
    },
    description: {
      en: "Equipment, networks, connectivity and electronic security.",
      fr: "Équipements, réseaux, connectivité et sécurité électronique.",
    },
    tag: { en: "Networks & security", fr: "Réseaux & sécurité" },
    image: "/images/service/it-infrastructure.jpg",
  },
  {
    id: "software",
    letter: "B",
    slug: "software-web",
    shortTitle: { en: "Software & Web", fr: "Logiciel & Web" },
    fullTitle: {
      en: "Software Engineering & Web Platforms",
      fr: "Développement logiciel et plateformes web",
    },
    description: {
      en: "Software, websites and digital services shaped around your needs.",
      fr: "Logiciels, sites web et services numériques adaptés à vos besoins.",
    },
    tag: { en: "Code & platforms", fr: "Code & plateformes" },
    image: "/images/service/software-web.jpg",
  },
  {
    id: "digital",
    letter: "C",
    slug: "digital-presence",
    shortTitle: { en: "Digital presence", fr: "Présence digitale" },
    fullTitle: {
      en: "Digital Presence & Community Management",
      fr: "Présence digitale et gestion de communauté",
    },
    description: {
      en: "Social pages, content and community support for your activity.",
      fr: "Pages sociales, contenus et accompagnement de communauté.",
    },
    tag: { en: "Content & community", fr: "Contenus & communauté" },
    image: "/images/service/digital-presence.jpg",
  },
  {
    id: "brand",
    letter: "D",
    slug: "brand-design",
    shortTitle: { en: "Brand & design", fr: "Marque & design" },
    fullTitle: {
      en: "Graphic Design & Brand Identity",
      fr: "Design graphique et identité de marque",
    },
    description: {
      en: "Visual identities and communication materials for your brand.",
      fr: "Identités visuelles et supports de communication pour votre marque.",
    },
    tag: { en: "Visual identity", fr: "Identité visuelle" },
    image: "/images/service/brand-design.jpg",
  },
];

export function getDomainById(id: DomainId) {
  return DOMAINS.find((domain) => domain.id === id);
}

export function getDomainBySlug(slug: string) {
  return DOMAINS.find((domain) => domain.slug === slug);
}
