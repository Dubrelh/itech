import type { DomainId, LocalizedText } from "./types";

export interface Client {
  id: string;
  name: LocalizedText;
  logo: string;
  domainTags: DomainId[];
  description: LocalizedText;
}

const relationshipPending: LocalizedText = {
  en: "Details of the work carried out are to be confirmed.",
  fr: "Les détails des interventions sont à confirmer.",
};

export const CLIENTS: Client[] = [
  { id: "port-autonome-de-douala", name: { en: "Port Autonome de Douala", fr: "Port Autonome de Douala" }, logo: "/images/partners/partner-logo-1.webp", domainTags: ["infrastructure"], description: { en: "Installation of two ZKTeco K40 biometric readers and enrolment of 60 people in one day.", fr: "Installation de deux lecteurs biométriques ZKTeco K40 et enregistrement de 60 personnes en une journée." } },
  { id: "ste-shamsa-distribution", name: { en: "STE SHAMSA Distribution", fr: "STE SHAMSA Distribution" }, logo: "/images/partners/partner-logo-2.webp", domainTags: [], description: relationshipPending },
  { id: "ma-es", name: { en: "MA-ES", fr: "MA-ES" }, logo: "/images/partners/partner-logo-3.webp", domainTags: [], description: relationshipPending },
  { id: "groupe-arkays-ste-ice", name: { en: "Groupe ARKAYS / STE ICE", fr: "Groupe ARKAYS / STE ICE" }, logo: "/images/partners/partner-logo-4.webp", domainTags: ["infrastructure"], description: { en: "Network maintenance and workstation connectivity across five structures.", fr: "Maintenance réseau et connexion des postes dans cinq structures." } },
  { id: "the-yard", name: { en: "The Yard", fr: "The Yard" }, logo: "", domainTags: ["infrastructure"], description: { en: "Installation and maintenance of 48 cameras, coordinated with the restaurant’s ongoing service.", fr: "Installation et maintenance de 48 caméras, en coordination avec le service de restauration en cours." } },
  { id: "naya-food", name: { en: "Naya Food", fr: "Naya Food" }, logo: "", domainTags: ["infrastructure"], description: { en: "Addition of 16 cameras to an existing 13-camera system across several buildings.", fr: "Ajout de 16 caméras à un système existant de 13 caméras sur plusieurs bâtiments." } },
  { id: "conford-cam", name: { en: "Conford Cam", fr: "Conford Cam" }, logo: "", domainTags: ["infrastructure"], description: { en: "Installation and maintenance of 32 cameras and an intrusion detection system.", fr: "Installation et maintenance de 32 caméras et d’un système anti-intrusion." } },
  { id: "sci-sisso", name: { en: "SCI SISSO", fr: "SCI SISSO" }, logo: "", domainTags: ["infrastructure"], description: { en: "Maintenance of 26 cameras, installation of 14 more, and network and internet maintenance.", fr: "Maintenance de 26 caméras, installation de 14 autres, et maintenance du réseau et de l’accès Internet." } },
  { id: "color-ceramica", name: { en: "Color Ceramica", fr: "Color Ceramica" }, logo: "", domainTags: ["infrastructure"], description: { en: "Camera and intrusion system services alongside internal network management and internet connectivity.", fr: "Services de vidéosurveillance et d’anti-intrusion, gestion du réseau interne et connexion Internet." } },
  {
    id: "client-to-identify",
    name: { en: "Client name to be confirmed", fr: "Nom du client à confirmer" },
    logo: "/images/partners/partner-logo-5.webp",
    domainTags: [],
    description: relationshipPending,
  },
  { id: "dangote", name: { en: "Dangote", fr: "Dangote" }, logo: "/images/partners/partner-Dangote.png", domainTags: [], description: relationshipPending },
  { id: "cte", name: { en: "CTE", fr: "CTE" }, logo: "/images/partners/partner-cte.jpg", domainTags: [], description: relationshipPending },
];

// TODO(content): confirm each client relationship and identify the client using partner-logo-5.webp.
