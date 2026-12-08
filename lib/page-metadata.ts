import type { Lang } from "@/data/types";
import { createPageMetadata } from "@/lib/metadata";

const pageCopy = {
  home: {
    en: {
      title: "IT and digital solutions in Cameroon",
      description:
        "Tailored IT and digital solutions for businesses and individuals in Cameroon.",
      path: "/",
    },
    fr: {
      title: "Solutions informatiques et numériques au Cameroun",
      description:
        "Des solutions informatiques et numériques adaptées aux entreprises et aux particuliers au Cameroun.",
      path: "/",
    },
  },
  about: {
    en: {
      title: "About i-tech",
      description:
        "Learn about i-tech services SARL, its approach, values and location in Douala, Cameroon.",
      path: "/about",
    },
    fr: {
      title: "À propos de i-tech",
      description:
        "Découvrez i-tech services SARL, son approche, ses valeurs et son siège à Douala, au Cameroun.",
      path: "/about",
    },
  },
  clients: {
    en: {
      title: "Clients and technology partners",
      description:
        "Explore the organizations served by i-tech and the technology brands it works with.",
      path: "/clients",
    },
    fr: {
      title: "Clients et partenaires technologiques",
      description:
        "Découvrez les organisations accompagnées par i-tech et les marques technologiques partenaires.",
      path: "/clients",
    },
  },
  contact: {
    en: {
      title: "Contact i-tech",
      description:
        "Contact i-tech services SARL in Douala about IT, infrastructure, software or digital services.",
      path: "/contact",
    },
    fr: {
      title: "Contacter i-tech",
      description:
        "Contactez i-tech services SARL à Douala pour vos besoins en informatique, logiciels et services numériques.",
      path: "/contact",
    },
  },
  services: {
    en: {
      title: "IT and digital services",
      description:
        "Explore i-tech services for IT infrastructure, software, digital presence and brand design.",
      path: "/services",
    },
    fr: {
      title: "Services informatiques et numériques",
      description:
        "Découvrez les services i-tech en infrastructures, logiciels, présence numérique et identité de marque.",
      path: "/services",
    },
  },
  works: {
    en: {
      title: "Selected works",
      description:
        "Browse documented project case studies from i-tech services SARL in Cameroon.",
      path: "/works",
    },
    fr: {
      title: "Réalisations",
      description:
        "Découvrez les études de cas documentées d’i-tech services SARL au Cameroun.",
      path: "/works",
    },
  },
  gallery: {
    en: {
      title: "Works gallery",
      description: "Browse the project gallery from i-tech services SARL.",
      path: "/works/gallery",
    },
    fr: {
      title: "Galerie des réalisations",
      description: "Parcourez la galerie de projets de i-tech services SARL.",
      path: "/works/gallery",
    },
  },
  privacy: {
    en: {
      title: "Privacy policy",
      description:
        "Privacy information for visitors and people contacting i-tech services SARL.",
      path: "/privacy",
    },
    fr: {
      title: "Politique de confidentialité",
      description:
        "Informations sur la confidentialité pour les visiteurs et les personnes qui contactent i-tech services SARL.",
      path: "/privacy",
    },
  },
  terms: {
    en: {
      title: "Terms of use",
      description: "Terms of use for the i-tech services SARL website.",
      path: "/terms",
    },
    fr: {
      title: "Conditions d’utilisation",
      description: "Conditions d’utilisation du site de i-tech services SARL.",
      path: "/terms",
    },
  },
} as const;

export type PageMetadataKey = keyof typeof pageCopy;

export function getPageMetadata(lang: Lang, page: PageMetadataKey) {
  return createPageMetadata({ lang, ...pageCopy[page][lang] });
}
