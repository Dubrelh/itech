import type { DomainId, Lang, LocalizedText } from "./types";

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
}

export interface Project {
  slug: string;
  title: LocalizedText;
  client: LocalizedText;
  domain: DomainId;
  serviceSlugs: string[];
  year?: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  result?: LocalizedText;
  skills: Record<Lang, string[]>;
  images: ProjectImage[];
  link?: string;
}

const image = (
  file: string,
  enAlt: string,
  frAlt: string
): ProjectImage => ({
  src: `/images/projet/${file}`,
  alt: { en: enAlt, fr: frAlt },
});

export const PROJECTS: Project[] = [
  {
    slug: "port-autonome-douala-access-control",
    title: {
      en: "Biometric access control installation",
      fr: "Installation d’un contrôle d’accès biométrique",
    },
    client: {
      en: "Port Autonome de Douala",
      fr: "Port Autonome de Douala",
    },
    domain: "infrastructure",
    serviceSlugs: ["access-control", "it-needs-assessment"],
    summary: {
      en: "Installation of two ZKTeco K40 fingerprint readers, with 60 people registered in one day.",
      fr: "Installation de deux lecteurs d’empreintes ZKTeco K40 et enregistrement de 60 personnes en une journée.",
    },
    challenge: {
      en: "Install two biometric readers and register at least 50 people within a single day.",
      fr: "Installer deux lecteurs biométriques et enregistrer au moins 50 personnes en une seule journée.",
    },
    solution: {
      en: "i-tech installed two ZKTeco K40 fingerprint readers and carried out the user enrolment on site.",
      fr: "i-tech a installé deux lecteurs d’empreintes ZKTeco K40 et effectué l’enregistrement des utilisateurs sur site.",
    },
    result: {
      en: "The installation was completed and 60 people were registered in one day, exceeding the target of 50.",
      fr: "L’installation a été réalisée et 60 personnes ont été enregistrées en une journée, dépassant l’objectif de 50.",
    },
    skills: {
      en: ["Biometric access control", "ZKTeco K40 installation", "User enrolment"],
      fr: ["Contrôle d’accès biométrique", "Installation ZKTeco K40", "Enregistrement des utilisateurs"],
    },
    images: [
      image(
        "pad-lecteurs-zkteco-k40.jpeg",
        "i-tech technician carrying out an on-site equipment installation",
        "Technicien i-tech réalisant une installation de matériel sur site"
      ),
    ],
  },
  {
    slug: "ice-arkay-network-maintenance",
    title: {
      en: "Network maintenance across five structures",
      fr: "Maintenance réseau de cinq structures",
    },
    client: { en: "ICE ARKAY", fr: "ICE ARKAY" },
    domain: "infrastructure",
    serviceSlugs: ["network-design-administration"],
    summary: {
      en: "Network maintenance and workstation connectivity across five structures, with attention to network performance.",
      fr: "Maintenance du réseau et connexion des postes dans cinq structures, avec une attention portée aux performances.",
    },
    challenge: {
      en: "Maintain the network across five structures and connect the workstations while avoiding performance slowdowns.",
      fr: "Maintenir le réseau de cinq structures et connecter les postes en évitant les ralentissements.",
    },
    solution: {
      en: "The work focused on maintaining the network system and checking that the workstations could connect to the network across the five structures.",
      fr: "L’intervention a porté sur la maintenance du système réseau et la vérification de la connexion des postes dans les cinq structures.",
    },
    skills: {
      en: ["Network maintenance", "Workstation connectivity", "Multi-site support"],
      fr: ["Maintenance réseau", "Connexion des postes", "Support multi-sites"],
    },
    images: [
      image(
        "ice-arkay-maintenance-reseau.jpeg",
        "i-tech service technician uniform during a network service engagement",
        "Tenue d’un technicien i-tech pendant une intervention réseau"
      ),
    ],
  },
  {
    slug: "the-yard-cctv-installation",
    title: {
      en: "CCTV installation and maintenance at The Yard",
      fr: "Installation et maintenance de vidéosurveillance au The Yard",
    },
    client: { en: "The Yard", fr: "The Yard" },
    domain: "infrastructure",
    serviceSlugs: ["cctv-alarm-systems"],
    summary: {
      en: "Installation and maintenance of a 48-camera CCTV system, planned around the restaurant’s ongoing service.",
      fr: "Installation et maintenance d’un système de 48 caméras, organisées autour du service de restauration en cours.",
    },
    challenge: {
      en: "Carry out precise installation and maintenance work while the restaurant continued serving customers.",
      fr: "Réaliser les travaux d’installation et de maintenance avec précision sans perturber le service de restauration en cours.",
    },
    solution: {
      en: "The scope covered installation and maintenance of 48 cameras. Work was coordinated with the site’s restaurant activity in mind.",
      fr: "Le périmètre a couvert l’installation et la maintenance de 48 caméras. L’intervention a été organisée en tenant compte de l’activité de restauration du site.",
    },
    skills: {
      en: ["CCTV installation", "Camera maintenance", "Work coordination on an active site"],
      fr: ["Installation de vidéosurveillance", "Maintenance de caméras", "Coordination sur un site en activité"],
    },
    images: [
      image(
        "the-yard-installation-camera-01.jpeg",
        "i-tech technicians working on an installation at the site",
        "Techniciens i-tech en intervention sur le site"
      ),
      image(
        "the-yard-installation-camera-02.jpeg",
        "Technician routing and securing equipment cabling",
        "Technicien réalisant le passage et la fixation du câblage"
      ),
      image(
        "the-yard-installation-camera-03.jpeg",
        "Technician installing a camera beneath a roof structure",
        "Technicien installant une caméra sous une structure de toiture"
      ),
      image(
        "the-yard-supervision-video.jpeg",
        "Multi-camera surveillance view displayed on a monitor",
        "Vue de vidéosurveillance multi-caméras affichée sur un écran"
      ),
    ],
  },
  {
    slug: "naya-food-cctv-expansion",
    title: {
      en: "CCTV expansion across Naya Food buildings",
      fr: "Extension de la vidéosurveillance sur les bâtiments de Naya Food",
    },
    client: { en: "Naya Food", fr: "Naya Food" },
    domain: "infrastructure",
    serviceSlugs: ["cctv-alarm-systems", "inter-site-connectivity"],
    summary: {
      en: "Expansion of an existing 13-camera system with 16 additional cameras, including links between several buildings.",
      fr: "Extension d’un système existant de 13 caméras avec 16 caméras supplémentaires, dont la liaison entre plusieurs bâtiments.",
    },
    challenge: {
      en: "Connect camera coverage across several separate buildings while extending an existing system.",
      fr: "Relier la couverture vidéo de plusieurs bâtiments tout en étendant un système déjà en place.",
    },
    solution: {
      en: "i-tech added 16 cameras to the existing 13-camera installation and addressed connectivity between the buildings.",
      fr: "i-tech a ajouté 16 caméras à l’installation existante de 13 caméras et a traité la liaison entre les bâtiments.",
    },
    result: {
      en: "The camera installation was completed successfully, bringing the described system to 29 cameras in total.",
      fr: "L’installation des caméras a été réalisée avec succès, portant le système décrit à 29 caméras au total.",
    },
    skills: {
      en: ["CCTV expansion", "Multi-building connectivity", "Integration with an existing system"],
      fr: ["Extension de vidéosurveillance", "Liaison multi-bâtiments", "Intégration à un système existant"],
    },
    images: [
      image(
        "naya-food-installation-camera-01.jpeg",
        "Technician working at height during a camera installation",
        "Technicien intervenant en hauteur lors d’une installation de caméra"
      ),
      image(
        "naya-food-installation-camera-02.jpeg",
        "Camera installation work inside a large building",
        "Installation de caméras à l’intérieur d’un grand bâtiment"
      ),
      image(
        "naya-food-supervision-video.jpeg",
        "Camera feeds shown on a surveillance monitor",
        "Flux des caméras affichés sur un écran de vidéosurveillance"
      ),
    ],
  },
  {
    slug: "conford-cam-cctv-anti-intrusion",
    title: {
      en: "Video surveillance and intrusion detection for Conford Cam",
      fr: "Vidéosurveillance et anti-intrusion pour Conford Cam",
    },
    client: { en: "Conford Cam", fr: "Conford Cam" },
    domain: "infrastructure",
    serviceSlugs: ["cctv-alarm-systems", "access-control", "network-design-administration"],
    summary: {
      en: "Installation and maintenance of 32 cameras with an intrusion detection system and segmented camera access.",
      fr: "Installation et maintenance de 32 caméras avec un système anti-intrusion et une organisation segmentée des accès vidéo.",
    },
    challenge: {
      en: "Separate the six cameras intended for the guard from the full camera set managed by the general administrator.",
      fr: "Séparer les six caméras destinées au gardien de l’ensemble du parc géré par l’administrateur général.",
    },
    solution: {
      en: "The scope combined 32 cameras, an intrusion detection system and a network arrangement with a six-camera guard view and general administration for the full system.",
      fr: "Le périmètre a combiné 32 caméras, un système anti-intrusion et une organisation réseau avec une vue de six caméras pour le gardien et une administration générale de l’ensemble.",
    },
    skills: {
      en: ["CCTV installation and maintenance", "Intrusion detection", "Network segmentation"],
      fr: ["Installation et maintenance vidéo", "Détection anti-intrusion", "Segmentation réseau"],
    },
    images: [
      image(
        "conford-cam-supervision-video.jpeg",
        "Camera monitoring view for a secured site",
        "Vue de supervision vidéo d’un site sécurisé"
      ),
      image(
        "conford-cam-camera-installation.jpeg",
        "i-tech technician carrying out an indoor security installation",
        "Technicien i-tech réalisant une installation de sécurité en intérieur"
      ),
    ],
  },
  {
    slug: "sci-sisso-cctv-network",
    title: {
      en: "Camera and network services for SISO Residence",
      fr: "Vidéosurveillance et réseau pour la Résidence SISO",
    },
    client: { en: "SISO Residence", fr: "Résidence SISO" },
    domain: "infrastructure",
    serviceSlugs: ["cctv-alarm-systems", "network-design-administration", "internet-packages"],
    summary: {
      en: "Maintenance of 26 cameras, installation of 14 more, plus network and internet maintenance.",
      fr: "Maintenance de 26 caméras, installation de 14 supplémentaires, ainsi que maintenance du réseau et de l’accès Internet.",
    },
    challenge: {
      en: "Place the recording equipment on the seventh floor and provide a live camera view on the third floor.",
      fr: "Installer les enregistreurs au septième étage et renvoyer les images en direct au troisième étage.",
    },
    solution: {
      en: "The scope covered maintenance of 26 cameras, installation of 14 cameras, and maintenance of the network and internet access, with recording equipment located on the seventh floor and live viewing required on the third.",
      fr: "Le périmètre a couvert la maintenance de 26 caméras, l’installation de 14 caméras et la maintenance du réseau et de l’accès Internet, avec les enregistreurs au septième étage et le retour vidéo en direct demandé au troisième.",
    },
    skills: {
      en: ["Camera installation and maintenance", "Network maintenance", "Internet access support", "Multi-floor video distribution"],
      fr: ["Installation et maintenance de caméras", "Maintenance réseau", "Support d’accès Internet", "Distribution vidéo entre étages"],
    },
    images: [
      image(
        "sci-sisso-camera-installation-01.jpeg",
        "Camera installation on the exterior of a multi-storey building",
        "Installation de caméra sur la façade d’un bâtiment à plusieurs étages"
      ),
    ],
  },
  {
    slug: "color-ceramica-security-network",
    title: {
      en: "Security, network and internet services for Color Ceramica",
      fr: "Sécurité, réseau et Internet pour Color Ceramica",
    },
    client: { en: "Color Ceramica", fr: "Color Ceramica" },
    domain: "infrastructure",
    serviceSlugs: ["cctv-alarm-systems", "network-design-administration", "internet-packages"],
    summary: {
      en: "Camera and intrusion system installation and maintenance, network management and internet connectivity.",
      fr: "Installation et maintenance des caméras et du système anti-intrusion, gestion du réseau et connexion Internet.",
    },
    challenge: {
      en: "Support the organisation’s security systems alongside its internal network and internet connection.",
      fr: "Accompagner les dispositifs de sécurité de l’entreprise ainsi que son réseau interne et sa connexion Internet.",
    },
    solution: {
      en: "The service scope included camera and intrusion system installation and maintenance, internal network management, and internet connectivity.",
      fr: "Le périmètre de service a inclus l’installation et la maintenance des caméras et du système anti-intrusion, la gestion du réseau interne et la connexion Internet.",
    },
    skills: {
      en: ["Security system installation and maintenance", "Network administration", "Internet connectivity"],
      fr: ["Installation et maintenance de systèmes de sécurité", "Administration réseau", "Connectivité Internet"],
    },
    images: [
      image(
        "color-ceramica-camera-installation.jpeg",
        "Technician installing security equipment on a building",
        "Technicien installant du matériel de sécurité sur un bâtiment"
      ),
    ],
  },
  {
    slug: "shopitech-ecommerce-platform",
    title: {
      en: "ShopiTech e-commerce platform",
      fr: "Plateforme e-commerce ShopiTech",
    },
    client: { en: "ShopiTech", fr: "ShopiTech" },
    domain: "software",
    serviceSlugs: ["software-design-development", "online-hardware-store"],
    summary: {
      en: "An e-commerce platform for technology and other products, with a product catalogue, cart, local mobile payments and a management back office.",
      fr: "Une plateforme e-commerce de produits technologiques et d’autres catégories, avec catalogue, panier, paiements mobiles locaux et back-office de gestion.",
    },
    challenge: {
      en: "Integrate two payment aggregators and make their payment flows work seamlessly with the storefront and its management back office.",
      fr: "Intégrer deux agrégateurs de paiement et faire fonctionner leurs parcours en harmonie avec la boutique et son back-office.",
    },
    solution: {
      en: "Developed the ShopiTech storefront and its back-office platform for managing the shop. The customer journey includes product browsing, sign-in and cart flows, with payment integrations for MTN Mobile Money, Orange Money and other supported methods.",
      fr: "Développement de la boutique ShopiTech et de son back-office de gestion. Le parcours client comprend la consultation des produits, la connexion et le panier, avec des intégrations de paiement pour MTN Mobile Money, Orange Money et d’autres moyens pris en charge.",
    },
    result: {
      en: "The storefront, payment integrations and management back office work together as intended.",
      fr: "La boutique, les intégrations de paiement et le back-office fonctionnent ensemble comme prévu.",
    },
    skills: {
      en: [
        "E-commerce platform development",
        "Payment aggregator integration",
        "MTN Mobile Money and Orange Money",
        "Back-office development",
      ],
      fr: [
        "Développement de plateforme e-commerce",
        "Intégration d’agrégateurs de paiement",
        "MTN Mobile Money et Orange Money",
        "Développement de back-office",
      ],
    },
    images: [
      image(
        "shpitech-accueil.png",
        "ShopiTech e-commerce storefront homepage",
        "Page d’accueil de la boutique e-commerce ShopiTech"
      ),
      image(
        "shopitech-produits.png",
        "ShopiTech product catalogue",
        "Catalogue de produits ShopiTech"
      ),
      image(
        "shopitech-panier.png",
        "Shopping cart on the ShopiTech platform",
        "Panier d’achat sur la plateforme ShopiTech"
      ),
      image(
        "shopitech-connexion.png",
        "Customer sign-in page for ShopiTech",
        "Page de connexion client ShopiTech"
      ),
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
