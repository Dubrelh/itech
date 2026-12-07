// Types et donnees centralisees pour tout le site i-tech services SARL

export type Lang = "en" | "fr";

export type DomainKey = "infrastructure" | "software" | "digital" | "brand";

export const COMPANY_CONTACT = {
  address: "4730 Immeuble TAYOU",
  city: "Douala, Cameroun",
  phone: "+237 659 597 891",
  email: "contact@itechservices.cm",
  shopUrl: "https://www.shopitech.cm/",
  weekdays: "08:00 – 18:00 WAT",
  saturday: "09:00 – 15:00 WAT",
} as const;

export interface ProjectItem {
  id: string;
  title: string;
  domainKey: DomainKey;
  year: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  client: Record<Lang, string>;
  domainLabel: Record<Lang, string>;
  shortTag: Record<Lang, string>;
  homeCaption: Record<Lang, string>;
  tools: Record<Lang, string[]>;
  challenge: Record<Lang, string>;
  solution: Record<Lang, string>;
  result: Record<Lang, string>;
}

export interface ServiceItemData {
  id: string;
  icon: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
  description: Record<Lang, string>;
}

export interface ProductCategory {
  id: string;
  icon: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export interface ExpertiseHighlight {
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

// Liste complete des 6 projets presentes dans Works, Works Gallery et Home
export const PROJECTS: ProjectItem[] = [
  {
    id: "douala-port",
    title: "Douala Port Fiber Hub",
    domainKey: "infrastructure",
    year: "2025",
    image: "/images/work_douala_backbone.jpg",
    imageAlt: "Douala Fiber & Security Backbone data center",
    gallery: [
      "/images/work_security_cctv.jpg",
      "/images/work_douala_backbone.jpg",
      "/images/work_cloud_dashboard.jpg",
    ],
    client: {
      en: "CLIENT: DOUALA MARITIME LOGISTICS",
      fr: "CLIENT : DOUALA MARITIME LOGISTICS",
    },
    domainLabel: {
      en: "INFRASTRUCTURE · 2025",
      fr: "INFRASTRUCTURE · 2025",
    },
    shortTag: {
      en: "INFRASTRUCTURE",
      fr: "INFRASTRUCTURE",
    },
    homeCaption: {
      en: "DOMAIN A · INFRASTRUCTURE & SECURITY · 2025",
      fr: "DOMAINE A · INFRASTRUCTURE & SÉCURITÉ · 2025",
    },
    tools: {
      en: ["Cisco", "Fiber Optic", "CCTV", "Biometric Access", "VLAN", "UPS Redundancy"],
      fr: ["Cisco", "Fibre Optique", "CCTV", "Accès Biométrique", "VLAN", "Onduleurs"],
    },
    challenge: {
      en: "Fragmented copper cabling and frequent power interruptions slowed customs clearance across 14 maritime terminal buildings.",
      fr: "Un câblage cuivre fragmenté et des coupures électriques ralentissaient le dédouanement sur 14 bâtiments portuaires.",
    },
    solution: {
      en: "Deployed a 10Gbps single-mode fiber ring with Cisco core switching, redundant power, and centralized IP CCTV access control.",
      fr: "Déploiement d’une boucle fibre 10Gbps avec commutation Cisco, onduleurs redondants et vidéosurveillance IP centralisée.",
    },
    result: {
      en: "99.98% network uptime achieved in year one, cutting terminal data-sync latency by 72%.",
      fr: "99,98 % de disponibilité réseau dès la première année et latence réduite de 72 %.",
    },
  },
  {
    id: "cemac-pay",
    title: "CEMAC Pay Platform",
    domainKey: "software",
    year: "2025",
    image: "/images/work_cameroon_fintech.png",
    imageAlt: "Cameroon Enterprise Fintech Platform on laptop",
    gallery: [
      "/images/work_cloud_dashboard.jpg",
      "/images/work_cameroon_fintech.png",
      "/images/work_digital_campaign.jpg",
    ],
    client: {
      en: "CLIENT: TRANS-CEMAC FINTECH",
      fr: "CLIENT : TRANS-CEMAC FINTECH",
    },
    domainLabel: {
      en: "SOFTWARE · 2025",
      fr: "LOGICIEL & WEB · 2025",
    },
    shortTag: {
      en: "SOFTWARE",
      fr: "LOGICIEL",
    },
    homeCaption: {
      en: "DOMAIN B · SOFTWARE ENGINEERING & SEO · 2025",
      fr: "DOMAINE B · GÉNIE LOGICIEL & SEO · 2025",
    },
    tools: {
      en: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs", "Technical SEO", "Tailwind"],
      fr: ["Next.js", "TypeScript", "PostgreSQL", "APIs REST", "SEO Technique", "Tailwind"],
    },
    challenge: {
      en: "Merchants needed a unified bilingual portal to reconcile mobile money and bank settlements in real time.",
      fr: "Les marchands avaient besoin d’un portail bilingue unifié pour réconcilier Mobile Money et virements bancaires.",
    },
    solution: {
      en: "Engineered a modular Next.js web platform with sub-second ledger filtering, automated webhook reconciliation, and structured SEO.",
      fr: "Architecture Next.js modulaire avec filtrage instantané, webhooks automatisés et balisage SEO structuré.",
    },
    result: {
      en: "42,000+ monthly active merchant transactions processed with 99.95% API reliability.",
      fr: "Plus de 42 000 transactions marchandes mensuelles avec 99,95 % de fiabilité API.",
    },
  },
  {
    id: "yaounde-energy",
    title: "Yaoundé Energy Rebrand",
    domainKey: "brand",
    year: "2024",
    image: "/images/work_yaounde_identity.jpg",
    imageAlt: "Yaoundé Energy Group brand identity stationery",
    gallery: [
      "/images/work_yaounde_identity.jpg",
      "/images/work_digital_campaign.jpg",
      "/images/work_cameroon_fintech.png",
    ],
    client: {
      en: "CLIENT: EQUATORIAL SOLAR GROUP",
      fr: "CLIENT : EQUATORIAL SOLAR GROUP",
    },
    domainLabel: {
      en: "BRAND · 2024",
      fr: "DESIGN & MARQUE · 2024",
    },
    shortTag: {
      en: "BRAND",
      fr: "MARQUE",
    },
    homeCaption: {
      en: "DOMAIN D · BRAND IDENTITY & DIGITAL PRESENCE · 2024",
      fr: "DOMAINE D · IDENTITÉ DE MARQUE & DIGITAL · 2024",
    },
    tools: {
      en: ["Figma", "Brand Guidelines", "Print Collateral", "Motion Design", "Typography"],
      fr: ["Figma", "Charte Graphique", "Papeterie", "Motion Design", "Typographie"],
    },
    challenge: {
      en: "A rapidly expanding renewable energy provider lacked a cohesive corporate identity for institutional tenders.",
      fr: "Un acteur solaire en forte croissance manquait d’identité unifiée pour ses appels d’offres institutionnels.",
    },
    solution: {
      en: "Created a sharp geometric visual system, bilingual brand book, architectural signage, and executive pitch templates.",
      fr: "Création d’un système géométrique complet, guide de marque bilingue, signalétique et supports directionnels.",
    },
    result: {
      en: "Unified brand rollout across 4 regional offices and 3× increase in institutional RFP shortlists.",
      fr: "Déploiement sur 4 agences régionales et multiplication par 3 des présélections aux appels d’offres.",
    },
  },
  {
    id: "bonanjo-security",
    title: "Bonanjo Smart HQ",
    domainKey: "infrastructure",
    year: "2024",
    image: "/images/work_security_cctv.jpg",
    imageAlt: "Bonanjo Smart HQ security and access turnstiles",
    gallery: [
      "/images/work_douala_backbone.jpg",
      "/images/work_security_cctv.jpg",
      "/images/work_cloud_dashboard.jpg",
    ],
    client: {
      en: "CLIENT: BANQUE ATLANTIQUE CAMEROUN",
      fr: "CLIENT : BANQUE ATLANTIQUE CAMEROUN",
    },
    domainLabel: {
      en: "INFRASTRUCTURE · 2024",
      fr: "INFRASTRUCTURE · 2024",
    },
    shortTag: {
      en: "INFRASTRUCTURE",
      fr: "SÉCURITÉ IT",
    },
    homeCaption: {
      en: "DOMAIN A · INFRASTRUCTURE & SECURITY · 2024",
      fr: "DOMAINE A · INFRASTRUCTURE & SÉCURITÉ · 2024",
    },
    tools: {
      en: ["CCTV", "Access Control", "Cisco", "Structured Cabling", "Firewalls"],
      fr: ["CCTV", "Contrôle d’accès", "Cisco", "Câblage Structuré", "Pare-feu"],
    },
    challenge: {
      en: "A 9-story headquarters in Bonanjo required zero-trust physical and network security without disrupting daily operations.",
      fr: "Un siège de 9 étages à Bonanjo exigeait une sécurité physique et réseau zero-trust sans interruption.",
    },
    solution: {
      en: "Integrated badge-and-biometric turnstiles, 64 AI-assisted cameras, and segmented Wi-Fi 6E enterprise coverage.",
      fr: "Intégration de portiques biométriques, 64 caméras IP et couverture Wi-Fi 6E segmentée.",
    },
    result: {
      en: "Full ISO-aligned physical & network security certification delivered two weeks ahead of schedule.",
      fr: "Certification sécurité physique et réseau livrée avec deux semaines d’avance.",
    },
  },
  {
    id: "orange-partner",
    title: "Kribi Logistics Growth",
    domainKey: "digital",
    year: "2024",
    image: "/images/work_digital_campaign.jpg",
    imageAlt: "Kribi Logistics Growth digital campaign workspace",
    gallery: [
      "/images/work_digital_campaign.jpg",
      "/images/work_yaounde_identity.jpg",
      "/images/work_cloud_dashboard.jpg",
    ],
    client: {
      en: "CLIENT: KRIBI FREIGHT CORRIDOR",
      fr: "CLIENT : KRIBI FREIGHT CORRIDOR",
    },
    domainLabel: {
      en: "DIGITAL · 2024",
      fr: "PRÉSENCE DIGITALE · 2024",
    },
    shortTag: {
      en: "DIGITAL",
      fr: "DIGITAL",
    },
    homeCaption: {
      en: "DOMAIN C · DIGITAL PRESENCE · 2024",
      fr: "DOMAINE C · PRÉSENCE DIGITALE · 2024",
    },
    tools: {
      en: ["LinkedIn Strategy", "Bilingual Content", "Analytics", "Figma", "Community Ops"],
      fr: ["Stratégie LinkedIn", "Contenu Bilingue", "Analytics", "Community Ops"],
    },
    challenge: {
      en: "Low international visibility among European and Asian freight forwarders evaluating the Kribi deep-sea corridor.",
      fr: "Faible visibilité internationale auprès des transitaires européens et asiatiques.",
    },
    solution: {
      en: "Launched an editorial EN/FR digital presence program, executive thought-leadership cadence, and monthly reporting.",
      fr: "Programme éditorial EN/FR sur LinkedIn, prise de parole dirigeante et reporting mensuel.",
    },
    result: {
      en: "+210% qualified B2B inbound inquiries over two quarters.",
      fr: "+210 % de demandes entrantes B2B qualifiées sur deux trimestres.",
    },
  },
  {
    id: "camair-seo",
    title: "Atlas Analytics & SEO",
    domainKey: "software",
    year: "2023",
    image: "/images/work_cloud_dashboard.jpg",
    imageAlt: "Atlas Analytics & SEO dashboard",
    gallery: [
      "/images/work_cloud_dashboard.jpg",
      "/images/work_cameroon_fintech.png",
      "/images/work_digital_campaign.jpg",
    ],
    client: {
      en: "CLIENT: ATLAS HOSPITALITY CAMEROON",
      fr: "CLIENT : ATLAS HOSPITALITY CAMEROON",
    },
    domainLabel: {
      en: "SOFTWARE · 2023",
      fr: "LOGICIEL & SEO · 2023",
    },
    shortTag: {
      en: "SOFTWARE",
      fr: "LOGICIEL & SEO",
    },
    homeCaption: {
      en: "DOMAIN B · SOFTWARE & SEO · 2023",
      fr: "DOMAINE B · LOGICIEL & SEO · 2023",
    },
    tools: {
      en: ["Next.js", "Technical SEO", "Schema.org", "Core Web Vitals", "Figma"],
      fr: ["Next.js", "SEO Technique", "Schema.org", "Core Web Vitals", "Figma"],
    },
    challenge: {
      en: "Slow legacy booking pages and missing bilingual structured data caused high drop-off on mobile.",
      fr: "Pages de réservation lentes et absence de données structurées bilingues sur mobile.",
    },
    solution: {
      en: "Rebuilt the booking web platform with edge caching, French/English hreflang architecture, and 99 Lighthouse scores.",
      fr: "Refonte avec mise en cache edge, architecture hreflang FR/EN et score Lighthouse 99.",
    },
    result: {
      en: "+145% organic search traffic and 38% faster mobile checkout completion.",
      fr: "+145 % de trafic organique et tunnels mobiles 38 % plus rapides.",
    },
  },
];

// Services du Domaine A : Infrastructure IT, Materiel & Securite (9 cartes)
export const DOMAIN_A_SERVICES: ServiceItemData[] = [
  {
    id: "a-hardware",
    icon: "devices",
    title: {
      en: "IT equipment sales & maintenance",
      fr: "Vente & maintenance matériel IT",
    },
    description: {
      en: "Enterprise workstations, servers, and preventive SLA maintenance.",
      fr: "Postes professionnels, serveurs et maintenance préventive sous SLA.",
    },
  },
  {
    id: "a-cctv",
    icon: "videocam",
    title: {
      en: "CCTV & alarms",
      fr: "Vidéosurveillance CCTV & alarmes",
    },
    description: {
      en: "HD IP surveillance, thermal perimeter detection, and instant alerts.",
      fr: "Surveillance IP HD, détection périmétrique et alertes instantanées.",
    },
  },
  {
    id: "a-access",
    icon: "fingerprint",
    title: {
      en: "Access control",
      fr: "Contrôle d'accès biométrique",
    },
    description: {
      en: "Biometric turnstiles, RFID badges, and audited entry logs.",
      fr: "Portiques biométriques, badges RFID et journaux d’accès audités.",
    },
  },
  {
    id: "a-network",
    icon: "hub",
    title: {
      en: "Network design & administration",
      fr: "Architecture & administration réseau",
    },
    description: {
      en: "Cisco switching, VLAN segmentation, firewalls, and 24/7 monitoring.",
      fr: "Commutation Cisco, segmentation VLAN, pare-feu et supervision 24/7.",
    },
  },
  {
    id: "a-cabling",
    icon: "cable",
    title: {
      en: "Structured cabling",
      fr: "Câblage structuré & fibre optique",
    },
    description: {
      en: "Cat6A and single-mode fiber cabling certified for multi-floor HQs.",
      fr: "Câblage Cat6A et fibre optique certifiés pour sièges multi-étages.",
    },
  },
  {
    id: "a-gps",
    icon: "location_on",
    title: {
      en: "GPS tracking",
      fr: "Géolocalisation & suivi GPS",
    },
    description: {
      en: "Real-time fleet telemetry, geofencing, and fuel-route reporting.",
      fr: "Télémétrie de flotte en temps réel, géorepérage et suivi carburant.",
    },
  },
  {
    id: "a-intersite",
    icon: "settings_ethernet",
    title: {
      en: "Inter-site connectivity",
      fr: "Interconnexion inter-sites",
    },
    description: {
      en: "Encrypted VPN tunnels and point-to-point links across cities.",
      fr: "Tunnels VPN chiffrés et liaisons point-à-point entre agences.",
    },
  },
  {
    id: "a-internet",
    icon: "wifi",
    title: {
      en: "Internet packages",
      fr: "Forfaits Internet dédiés",
    },
    description: {
      en: "Dedicated symmetrical business fiber with failover redundancy.",
      fr: "Fibre entreprise symétrique dédiée avec bascule redondante.",
    },
  },
  {
    id: "a-store",
    icon: "shopping_bag",
    title: {
      en: "Online hardware store",
      fr: "Boutique matériel en ligne",
    },
    description: {
      en: "Direct procurement of certified routers, UPS units, and laptops.",
      fr: "Approvisionnement direct en routeurs certifiés, onduleurs et PC.",
    },
  },
];

// Services du Domaine B : Genie Logiciel & Web (4 cartes)
export const DOMAIN_B_SERVICES: ServiceItemData[] = [
  {
    id: "b-software",
    icon: "code",
    title: {
      en: "Software design & development",
      fr: "Conception & développement logiciel",
    },
    description: {
      en: "Custom web portals, mobile apps, and scalable cloud APIs.",
      fr: "Portails web sur mesure, applications mobiles et API cloud.",
    },
  },
  {
    id: "b-analysis",
    icon: "architecture",
    title: {
      en: "Needs analysis",
      fr: "Analyse des besoins & cahier des charges",
    },
    description: {
      en: "Technical audits, functional specs, and system roadmaps.",
      fr: "Audits techniques, spécifications fonctionnelles et feuilles de route.",
    },
  },
  {
    id: "b-maintenance",
    icon: "build",
    title: {
      en: "Maintenance",
      fr: "Maintenance applicative & TMA",
    },
    description: {
      en: "Security patching, backups, and continuous performance tuning.",
      fr: "Correctifs de sécurité, sauvegardes et optimisation continue.",
    },
  },
  {
    id: "b-seo",
    icon: "travel_explore",
    title: {
      en: "SEO",
      fr: "Référencement naturel & SEO technique",
    },
    description: {
      en: "Technical search optimization, bilingual schema, and Core Web Vitals.",
      fr: "Optimisation technique, balisage bilingue et Core Web Vitals.",
    },
  },
];

// Services du Domaine C : Presence Digitale (3 cartes)
export const DOMAIN_C_SERVICES: ServiceItemData[] = [
  {
    id: "c-social",
    icon: "share",
    title: {
      en: "Social media pages",
      fr: "Gestion des pages sociales",
    },
    description: {
      en: "Channel setup, editorial calendars, and executive LinkedIn positioning.",
      fr: "Configuration des canaux, calendriers éditoriaux et prise de parole LinkedIn.",
    },
  },
  {
    id: "c-content",
    icon: "edit_note",
    title: {
      en: "Content creation",
      fr: "Création de contenu éditorial",
    },
    description: {
      en: "Bilingual copywriting, short-form reels, and campaign carousels.",
      fr: "Rédaction bilingue, formats courts et carrousels de campagne.",
    },
  },
  {
    id: "c-community",
    icon: "forum",
    title: {
      en: "Community management",
      fr: "Community management & modération",
    },
    description: {
      en: "Daily moderation, response SLAs, and monthly engagement analytics.",
      fr: "Modération quotidienne, SLA de réponse et rapports d’engagement.",
    },
  },
];

// Services du Domaine D : Design Graphique & Marque (4 planches)
export const DOMAIN_D_SERVICES: ServiceItemData[] = [
  {
    id: "d-guidelines",
    icon: "palette",
    title: {
      en: "Brand guidelines",
      fr: "Chartes graphiques & guidelines",
    },
    description: {
      en: "Comprehensive typography, color, and grid rulebooks for teams.",
      fr: "Règles complètes de typographie, couleurs et grilles pour vos équipes.",
    },
  },
  {
    id: "d-logo",
    icon: "shapes",
    title: {
      en: "Logo design",
      fr: "Création de logotype",
    },
    description: {
      en: "Distinctive geometric wordmarks and scalable vector emblems.",
      fr: "Logotypes géométriques distinctifs et emblèmes vectoriels.",
    },
  },
  {
    id: "d-identity",
    icon: "layers",
    title: {
      en: "Brand image",
      fr: "Image de marque & papeterie",
    },
    description: {
      en: "Art direction, corporate stationery, and executive presentation decks.",
      fr: "Direction artistique, papeterie d’entreprise et supports exécutifs.",
    },
  },
  {
    id: "d-marketing",
    icon: "campaign",
    title: {
      en: "Marketing visuals",
      fr: "Visuels marketing & campagnes",
    },
    description: {
      en: "Campaign key visuals, trade-show displays, and digital ad suites.",
      fr: "Visuels clés de campagne, stands salons et déclinaisons digitales.",
    },
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "network-equipment",
    icon: "hub",
    title: { en: "Network equipment", fr: "Équipements réseau" },
    description: {
      en: "Routers, switches, Wi-Fi access points and professional telecommunications equipment.",
      fr: "Routeurs, switches, points d’accès Wi-Fi et équipements de télécommunication professionnels.",
    },
  },
  {
    id: "computers",
    icon: "devices",
    title: { en: "Computers & peripherals", fr: "Ordinateurs & périphériques" },
    description: {
      en: "Computers, printers and accessories for businesses and individuals.",
      fr: "Ordinateurs, imprimantes et accessoires pour professionnels et particuliers.",
    },
  },
  {
    id: "radio-equipment",
    icon: "wifi",
    title: { en: "Radio equipment", fr: "Équipements radio" },
    description: {
      en: "Radio internet equipment for urban and rural connectivity.",
      fr: "Équipements pour l’accès Internet par radio en zone urbaine et rurale.",
    },
  },
  {
    id: "security-equipment",
    icon: "fingerprint",
    title: { en: "Security solutions", fr: "Sécurité informatique" },
    description: {
      en: "Protection and surveillance solutions for IT infrastructure.",
      fr: "Solutions de protection et de surveillance pour sécuriser les infrastructures informatiques.",
    },
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: "douala-maritime",
    name: "Port Autonome de Douala",
    logo: "/images/partners/partner-logo-1.webp",
    description: {
      en: "Ongoing support for port-site network infrastructure and electronic security requirements.",
      fr: "Accompagnement des besoins en infrastructure réseau et sécurité électronique des sites portuaires.",
    },
  },
  {
    id: "trans-cemac",
    name: "STE SHAMSA Distribution",
    logo: "/images/partners/partner-logo-2.webp",
    description: {
      en: "Digital support tailored to distribution operations, including web tools and business-system integration.",
      fr: "Accompagnement numérique adapté aux opérations de distribution, avec des outils web et l’intégration de services métier.",
    },
  },
  {
    id: "equatorial-solar",
    name: "MA-ES",
    logo: "/images/partners/partner-logo-3.webp",
    description: {
      en: "Support for brand identity and communication materials across the company's energy services.",
      fr: "Accompagnement en identité de marque et supports de communication pour les activités de services énergétiques.",
    },
  },
  {
    id: "banque-atlantique",
    name: "Group ARKAYS / STE ICE",
    logo: "/images/partners/partner-logo-4.webp",
    description: {
      en: "IT infrastructure and site-security support aligned with the group's operational requirements.",
      fr: "Accompagnement en infrastructure IT et sécurité des sites, adapté aux besoins opérationnels du groupe.",
    },
  },
  {
    id: "kribi-corridor",
    name: "Logo client",
    logo: "/images/partners/partner-logo-5.webp",
    description: {
      en: "Digital-presence support and bilingual communications adapted to the organization's activities.",
      fr: "Accompagnement de la présence digitale et des communications bilingues selon les activités de l’organisation.",
    },
  },
  {
    id: "dahua",
    name: "Dahua",
    logo: "/images/partners/partner-dahua.png",
    description: {
      en: "Support for electronic security and surveillance requirements, tailored to the client's sites.",
      fr: "Accompagnement des besoins en sécurité électronique et vidéosurveillance, adapté aux sites du client.",
    },
  },
  {
    id: "hikvision",
    name: "Hikvision",
    logo: "/images/partners/partner-hikvision.png",
    description: {
      en: "Technology services for surveillance and security installations, adapted to operational needs.",
      fr: "Services technologiques pour les installations de surveillance et de sécurité, adaptés aux besoins opérationnels.",
    },
  },
  {
    id: "sinotrack",
    name: "SinoTrack",
    logo: "/images/partners/partener-sinoTrack.png",
    description: {
      en: "Support for GPS tracking and connected-fleet monitoring requirements.",
      fr: "Accompagnement des besoins de géolocalisation GPS et de suivi de flotte connectée.",
    },
  },
  {
    id: "tp-link",
    name: "TP-Link",
    logo: "/images/partners/partner-TpLink.png",
    description: {
      en: "Network and connectivity solutions supporting the client's day-to-day operations.",
      fr: "Solutions réseau et connectivité au service des activités quotidiennes du client.",
    },
  },
  {
    id: "tenda",
    name: "Tenda",
    logo: "/images/partners/partner-Tenda.png",
    description: {
      en: "Network coverage and connectivity support adapted to the client's sites.",
      fr: "Accompagnement en couverture réseau et connectivité, adapté aux sites du client.",
    },
  },
  {
    id: "dangote",
    name: "Dangote",
    logo: "/images/partners/partner-Dangote.png",
    description: {
      en: "Technology support aligned with the organization's infrastructure and operational requirements.",
      fr: "Accompagnement technologique adapté aux besoins opérationnels et d’infrastructure de l’organisation.",
    },
  },
  {
    id: "cte",
    name: "CTE",
    logo: "/images/partners/partner-cte.jpg",
    description: {
      en: "IT equipment and support solutions tailored to the client's business needs.",
      fr: "Solutions d’équipements informatiques et d’assistance adaptées aux besoins métier du client.",
    },
  },
];

export const EXPERTISE_HIGHLIGHTS: ExpertiseHighlight[] = [
  {
    title: { en: "Certified installations", fr: "Installations certifiées" },
    description: {
      en: "Installations carried out by qualified technicians to professional standards.",
      fr: "Des installations réalisées par des techniciens qualifiés selon les normes professionnelles.",
    },
  },
  {
    title: { en: "Responsive support", fr: "Support réactif" },
    description: {
      en: "Available technical support to resolve incidents efficiently.",
      fr: "Un support technique disponible pour résoudre efficacement les incidents.",
    },
  },
  {
    title: { en: "Quality equipment", fr: "Équipements de qualité" },
    description: {
      en: "Carefully selected equipment for performance and durability.",
      fr: "Des équipements sélectionnés pour leur performance et leur durabilité.",
    },
  },
  {
    title: { en: "Tailored solutions", fr: "Solutions sur mesure" },
    description: {
      en: "Services adapted to each customer's needs and budget.",
      fr: "Des solutions adaptées aux besoins spécifiques et au budget de chacun.",
    },
  },
];
