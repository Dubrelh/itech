import type { LocalizedText } from "./types";

export interface ProductCategory {
  id: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "network-equipment",
    icon: "hub",
    title: { en: "Network equipment", fr: "Équipements réseau" },
    description: {
      en: "Networking equipment for business and home use.",
      fr: "Équipements réseau pour les entreprises et les particuliers.",
    },
  },
  {
    id: "computers",
    icon: "devices",
    title: { en: "Computers & peripherals", fr: "Ordinateurs & périphériques" },
    description: {
      en: "Computers and peripherals for different uses.",
      fr: "Ordinateurs et périphériques pour différents usages.",
    },
  },
  {
    id: "radio-equipment",
    icon: "wifi",
    title: { en: "Radio equipment", fr: "Équipements radio" },
    description: {
      en: "Radio equipment for connectivity.",
      fr: "Équipements radio pour la connectivité.",
    },
  },
  {
    id: "security-solutions",
    icon: "fingerprint",
    title: { en: "Security solutions", fr: "Solutions de sécurité" },
    description: {
      en: "Equipment for surveillance and access control.",
      fr: "Équipements de vidéosurveillance et de contrôle d’accès.",
    },
  },
];

// TODO(content): add verified product photography for each equipment category.
