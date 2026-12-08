import type { LocalizedText } from "./types";

export const COMPANY_NAME = "i-tech services SARL";
export const BRAND_NAME = "i-tech";

export const COMPANY_PHILOSOPHY: LocalizedText = {
  en: "Understand before building.",
  fr: "Comprendre avant de construire.",
};

export const COMPANY_CONTACT = {
  address: "4730 Immeuble TAYOU",
  city: "Douala, Cameroon",
  phone: "+237 659 597 891",
  email: "contact@itechservices.cm",
  shopUrl: "https://www.shopitech.cm/",
} as const;

export const BUSINESS_METRICS = [
  {
    id: "experience",
    value: null,
    label: { en: "Years of experience", fr: "Années d’expérience" },
  },
  {
    id: "clients",
    value: null,
    label: { en: "Clients served", fr: "Clients accompagnés" },
  },
  {
    id: "solutions",
    value: null,
    label: { en: "Solutions deployed", fr: "Solutions déployées" },
  },
] as const;

export const EXPERTISE_HIGHLIGHTS = [
  {
    title: { en: "Qualified installations", fr: "Installations qualifiées" },
    description: {
      en: "Work carried out by qualified technicians to professional standards.",
      fr: "Des travaux réalisés par des techniciens qualifiés selon les standards professionnels.",
    },
  },
  {
    title: { en: "Responsive support", fr: "Support réactif" },
    description: {
      en: "Technical support to help address incidents.",
      fr: "Un support technique pour aider à traiter les incidents.",
    },
  },
  {
    title: { en: "Selected equipment", fr: "Équipements sélectionnés" },
    description: {
      en: "Equipment selected to suit the intended use.",
      fr: "Des équipements sélectionnés selon l’usage prévu.",
    },
  },
  {
    title: { en: "Tailored solutions", fr: "Solutions adaptées" },
    description: {
      en: "Services adapted to each customer's needs and budget.",
      fr: "Des services adaptés aux besoins et au budget de chaque client.",
    },
  },
] as const;

// TODO(content): confirm real values for years of experience, clients served and solutions deployed.
// TODO(content): provide opening hours and social account URLs before displaying them.
// TODO(content): confirm any qualification or certification claims before adding proof points.
