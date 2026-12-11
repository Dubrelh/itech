import type { DomainId, LocalizedText } from "./types";

export type ServiceCtaType = "quote" | "assessment" | "request";

export type ServiceSlug =
  | "it-needs-assessment"
  | "it-equipment-sales-maintenance"
  | "cctv-alarm-systems"
  | "access-control"
  | "network-design-administration"
  | "structured-cabling"
  | "gps-tracking"
  | "inter-site-connectivity"
  | "internet-packages"
  | "online-hardware-store"
  | "software-design-development"
  | "needs-analysis-architecture"
  | "software-maintenance-support"
  | "seo-digital-visibility"
  | "social-media-pages"
  | "content-creation"
  | "community-management"
  | "brand-guidelines"
  | "logo-design"
  | "brand-image"
  | "marketing-visuals";

export interface ServiceProcessStep {
  title: LocalizedText;
  description: LocalizedText;
  questions?: LocalizedText[];
}

export interface ServiceReason {
  title: LocalizedText;
  description: LocalizedText;
  proof?: { label: LocalizedText; href: string };
}

export interface ServiceFAQ {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceDefinition {
  slug: ServiceSlug;
  domainId: DomainId;
  domainSlug: string;
  order: number;
  icon: string;
  title: LocalizedText;
  oneLiner: LocalizedText;
  philosophy: LocalizedText;
  forWhom: LocalizedText[];
  whatYouGet: LocalizedText[];
  process: ServiceProcessStep[];
  whyUs: ServiceReason[];
  brands: string[];
  tools: string[];
  relatedProjectSlugs: string[];
  faq: ServiceFAQ[];
  relatedServiceSlugs: ServiceSlug[];
  ctaType: ServiceCtaType;
  ctaLabel: LocalizedText;
}

type ServiceBase = Omit<
  ServiceDefinition,
  | "philosophy"
  | "forWhom"
  | "whatYouGet"
  | "process"
  | "whyUs"
  | "brands"
  | "tools"
  | "relatedProjectSlugs"
  | "faq"
  | "relatedServiceSlugs"
>;

interface ServiceDetailSeed {
  philosophy: LocalizedText;
  outputs: LocalizedText;
  specificReason: ServiceReason;
  brands?: string[];
  tools?: string[];
}

const text = (en: string, fr: string): LocalizedText => ({ en, fr });

function service(
  slug: ServiceSlug,
  domainId: DomainId,
  domainSlug: string,
  order: number,
  icon: string,
  enTitle: string,
  frTitle: string,
  enLine: string,
  frLine: string,
  ctaType: ServiceCtaType = "request"
): ServiceBase {
  return {
    slug,
    domainId,
    domainSlug,
    order,
    icon,
    title: text(enTitle, frTitle),
    oneLiner: text(enLine, frLine),
    ctaType,
    ctaLabel: text(
      ctaType === "assessment"
        ? "Book an assessment"
        : ctaType === "quote"
          ? "Get a quote"
          : "Request this service",
      ctaType === "assessment"
        ? "Demander une évaluation"
        : ctaType === "quote"
          ? "Demander un devis"
          : "Demander ce service"
    ),
  };
}

const serviceBase: ServiceBase[] = [
  service("it-needs-assessment", "infrastructure", "it-infrastructure", 1, "fact_check", "IT needs assessment", "Évaluation des besoins informatiques", "Review your needs before choosing equipment or services.", "Faisons le point sur vos besoins avant de choisir des équipements ou services.", "assessment"),
  service("it-equipment-sales-maintenance", "infrastructure", "it-infrastructure", 2, "devices", "IT equipment sales & maintenance", "Vente et maintenance de matériel informatique", "Choose equipment and arrange support around your use.", "Choisissez votre matériel et son accompagnement selon vos usages.", "quote"),
  service("cctv-alarm-systems", "infrastructure", "it-infrastructure", 3, "videocam", "CCTV & alarm systems", "Vidéosurveillance et alarmes", "Plan a security system after reviewing your premises.", "Définissons un système de sécurité après analyse de vos locaux.", "assessment"),
  service("access-control", "infrastructure", "it-infrastructure", 4, "fingerprint", "Access control", "Contrôle d’accès", "Set access rules to suit your organisation.", "Définissons des règles d’accès adaptées à votre organisation.", "assessment"),
  service("network-design-administration", "infrastructure", "it-infrastructure", 5, "hub", "Network design & administration", "Conception et administration réseau", "Plan and maintain the wired and wireless network you need.", "Concevons et maintenons le réseau filaire ou sans fil dont vous avez besoin.", "assessment"),
  service("structured-cabling", "infrastructure", "it-infrastructure", 6, "cable", "Structured cabling", "Câblage structuré", "Organise the cabling needed for your premises and equipment.", "Organisons le câblage nécessaire à vos locaux et équipements.", "quote"),
  service("gps-tracking", "infrastructure", "it-infrastructure", 7, "location_on", "GPS tracking", "Suivi GPS", "Choose a tracking setup for your vehicles or equipment.", "Choisissez une solution de suivi adaptée à vos véhicules ou équipements.", "quote"),
  service("inter-site-connectivity", "infrastructure", "it-infrastructure", 8, "settings_ethernet", "Inter-site connectivity", "Interconnexion de sites", "Connect your sites using an approach suited to the terrain.", "Relions vos sites avec une solution adaptée au terrain.", "assessment"),
  service("internet-packages", "infrastructure", "it-infrastructure", 9, "wifi", "Internet packages", "Forfaits Internet", "Explore connectivity options for urban and rural locations.", "Étudions les options de connectivité en zone urbaine ou rurale.", "quote"),
  service("online-hardware-store", "infrastructure", "it-infrastructure", 10, "shopping_bag", "Online hardware store", "Boutique de matériel en ligne", "Browse equipment categories and order through the online store.", "Parcourez les catégories et commandez sur la boutique en ligne."),
  service("software-design-development", "software", "software-web", 1, "code", "Software design & development", "Conception et développement logiciel", "Clarify the requirements before software is designed and built.", "Clarifions les besoins avant de concevoir et développer le logiciel.", "quote"),
  service("needs-analysis-architecture", "software", "software-web", 2, "architecture", "Needs analysis & architecture", "Analyse des besoins et architecture", "Turn an initial idea into clear requirements and a technical plan.", "Transformons une idée en besoins clairs et en plan technique.", "assessment"),
  service("software-maintenance-support", "software", "software-web", 3, "build", "Software maintenance & support", "Maintenance et support logiciel", "Plan updates and support for an existing application.", "Planifions les mises à jour et le support d’une application existante."),
  service("seo-digital-visibility", "software", "software-web", 4, "travel_explore", "SEO & digital visibility", "SEO et visibilité numérique", "Improve technical and on-page foundations for search.", "Améliorons les fondations techniques et éditoriales du référencement.", "assessment"),
  service("social-media-pages", "digital", "digital-presence", 1, "share", "Social media pages", "Pages sur les réseaux sociaux", "Set up or improve social pages around your brand and goals.", "Créons ou améliorons vos pages sociales selon votre marque et vos objectifs."),
  service("content-creation", "digital", "digital-presence", 2, "edit_note", "Content creation", "Création de contenu", "Plan and create content for your audience and channels.", "Planifions et créons des contenus pour votre audience et vos canaux.", "quote"),
  service("community-management", "digital", "digital-presence", 3, "forum", "Community management", "Gestion de communauté", "Organise moderation and responses across your social channels.", "Organisons la modération et les réponses sur vos canaux sociaux."),
  service("brand-guidelines", "brand", "brand-design", 1, "palette", "Brand guidelines", "Charte graphique", "Set clear visual rules for consistent brand use.", "Définissons des règles visuelles pour une marque cohérente.", "quote"),
  service("logo-design", "brand", "brand-design", 2, "shapes", "Logo design", "Création de logo", "Develop a logo concept based on your identity and audience.", "Développons un logo fondé sur votre identité et votre audience.", "quote"),
  service("brand-image", "brand", "brand-design", 3, "layers", "Brand image", "Image de marque", "Align visual communication with your brand and market.", "Alignons votre communication visuelle sur votre marque et votre marché.", "quote"),
  service("marketing-visuals", "brand", "brand-design", 4, "campaign", "Marketing visuals", "Visuels marketing", "Create print and digital materials aligned with your brand.", "Créons des supports imprimés et numériques cohérents avec votre marque.", "quote"),
];

const details = {
  "it-needs-assessment": {
    philosophy: text("We review your current IT environment, priorities and budget before recommending a purchase or change.", "Nous examinons votre environnement informatique, vos priorités et votre budget avant de recommander un achat ou un changement."),
    outputs: text("Review of current IT needs|Prioritised written recommendations|Options matched to your budget|Clear next steps before spending", "État des besoins informatiques|Recommandations écrites et priorisées|Options adaptées à votre budget|Étapes suivantes avant toute dépense"),
    specificReason: { title: text("Clarity before spending", "De la clarté avant d’investir"), description: text("An independent review helps you compare what you need with what you already have. Written recommendations help prioritise spending and avoid unsuitable equipment.", "Un regard indépendant aide à comparer vos besoins avec vos équipements actuels. Des recommandations écrites permettent de prioriser les dépenses et d’éviter un matériel inadapté.") },
  },
  "it-equipment-sales-maintenance": {
    philosophy: text("We first understand how you use your equipment, then help you choose and maintain suitable devices.", "Nous commençons par comprendre vos usages, puis nous vous aidons à choisir et entretenir des équipements adaptés."),
    outputs: text("Advice based on intended use|Equipment options to review|Purchase coordination|Maintenance and support options", "Conseils selon les usages prévus|Options de matériel à étudier|Accompagnement à l’achat|Possibilités de maintenance et de support"),
    specificReason: { title: text("Support beyond purchase", "Un accompagnement après l’achat"), description: text("Discuss equipment, setup and maintenance with one IT service provider. Recommendations are matched to your actual use and budget.", "Échangez sur le matériel, sa configuration et son entretien avec un même prestataire informatique. Les recommandations tiennent compte de vos usages et de votre budget.") },
  },
  "cctv-alarm-systems": {
    philosophy: text("We walk through your premises, identify the areas and risks to consider, then plan the camera and alarm system.", "Nous visitons vos locaux, identifions les zones et les risques à prendre en compte, puis planifions la vidéosurveillance et l’alarme."),
    outputs: text("Review of premises and coverage needs|Camera and alarm system proposal|Installation and configuration scope|Guidance on system use and support", "Étude des locaux et des besoins de couverture|Proposition de vidéosurveillance et d’alarme|Périmètre d’installation et de configuration|Conseils d’utilisation et de support"),
    specificReason: { title: text("Plan for the site", "Une étude adaptée aux locaux"), description: text("A site review helps identify potential blind spots before equipment is selected. Dahua and Hikvision options can be considered alongside installation and support needs.", "Une visite aide à repérer les angles morts potentiels avant le choix du matériel. Les options Dahua et Hikvision peuvent être étudiées avec les besoins d’installation et de support.") },
    brands: ["Dahua", "Hikvision"],
  },
  "access-control": {
    philosophy: text("We learn how people move through your organisation before defining access rules and equipment.", "Nous étudions les déplacements au sein de votre organisation avant de définir les règles d’accès et le matériel."),
    outputs: text("Review of access points and routines|Access rules to consider|Equipment and installation scope|Support and maintenance options", "Étude des points d’accès et des usages|Règles d’accès à étudier|Périmètre matériel et installation|Possibilités de support et de maintenance"),
    specificReason: { title: text("Rules shaped around your organisation", "Des règles adaptées à votre organisation"), description: text("Access levels can be planned around how your premises are used. The setup can be discussed alongside CCTV or alarms for a coherent security approach.", "Les niveaux d’accès peuvent être définis selon l’usage de vos locaux. Le dispositif peut être étudié avec la vidéosurveillance ou l’alarme pour une approche de sécurité cohérente.") },
    brands: ["Dahua", "Hikvision"],
  },
  "network-design-administration": {
    philosophy: text("We assess users, connected equipment, sites and constraints before planning the wired and wireless network.", "Nous évaluons les utilisateurs, les équipements connectés, les sites et les contraintes avant de planifier le réseau filaire et sans fil."),
    outputs: text("Review of network needs and existing setup|Wired and wireless design options|Switch, router and access-point configuration scope|Administration and maintenance plan", "Étude des besoins réseau et de l’existant|Options de conception filaire et sans fil|Périmètre de configuration des commutateurs, routeurs et points d’accès|Plan d’administration et de maintenance"),
    specificReason: { title: text("Designed for current use and growth", "Conçu pour les usages actuels et futurs"), description: text("We plan a network around your current needs and the changes you anticipate. Switches, routers and access points can be configured with ongoing administration in mind.", "Nous concevons le réseau selon vos besoins actuels et les évolutions envisagées. Les commutateurs, routeurs et points d’accès sont configurés en tenant compte de l’administration à venir.") },
    brands: ["TP-Link", "Tenda"],
  },
  "structured-cabling": {
    philosophy: text("We review your premises, endpoints and equipment layout before planning routes and cable organisation.", "Nous étudions vos locaux, les points de raccordement et l’emplacement des équipements avant de planifier les parcours et l’organisation des câbles."),
    outputs: text("Review of rooms and connection points|Cable route and layout plan|Organised, labelled installation scope|Handover notes for future changes", "Étude des locaux et des points de raccordement|Plan des parcours de câbles|Périmètre d’installation organisé et identifié|Notes de remise pour les évolutions futures"),
    specificReason: { title: text("An organised foundation", "Une base organisée"), description: text("A clearly laid out and labelled installation makes connections easier to identify. Neat routing can simplify later changes and equipment upgrades.", "Une installation organisée et identifiée facilite le repérage des connexions. Des parcours soignés peuvent simplifier les évolutions et les ajouts d’équipements.") },
  },
  "gps-tracking": {
    philosophy: text("We understand what you need to track, how the vehicle or equipment is used and who needs access to the information.", "Nous déterminons ce que vous souhaitez suivre, comment le véhicule ou l’équipement est utilisé et qui doit accéder aux informations."),
    outputs: text("Review of vehicles or equipment to track|Tracking device options|Installation and setup scope|User onboarding and support options", "Étude des véhicules ou équipements à suivre|Options de dispositifs de suivi|Périmètre d’installation et de configuration|Prise en main et possibilités de support"),
    specificReason: { title: text("A setup matched to the asset", "Un dispositif adapté aux équipements"), description: text("We help select a tracking setup for your vehicles or equipment. SinoTrack devices are among the available brand options, with configuration and onboarding discussed as part of the scope.", "Nous vous aidons à choisir un dispositif de suivi pour vos véhicules ou équipements. Les appareils SinoTrack font partie des marques disponibles; la configuration et la prise en main sont étudiées dans le périmètre."),
    },
    brands: ["SinoTrack"],
  },
  "inter-site-connectivity": {
    philosophy: text("We assess the sites, terrain and budget before comparing wired and wireless ways to connect them.", "Nous évaluons les sites, le terrain et le budget avant de comparer les solutions filaires et sans fil."),
    outputs: text("Review of sites and connectivity needs|Wired and wireless options|Link design and installation scope|Monitoring and support requirements", "Étude des sites et des besoins de connectivité|Options filaires et sans fil|Conception du lien et périmètre d’installation|Besoins de supervision et de support"),
    specificReason: { title: text("One plan for connected sites", "Un plan cohérent pour relier les sites"), description: text("The connection method is considered against the terrain and available budget. Planning the link as a whole helps clarify installation and ongoing monitoring needs.", "Le mode de connexion est étudié selon le terrain et le budget disponible. La planification de l’ensemble du lien aide à clarifier l’installation et les besoins de supervision.") },
    brands: ["TP-Link", "Tenda"],
  },
  "internet-packages": {
    philosophy: text("We first consider the location, coverage options and how the connection will be used.", "Nous prenons d’abord en compte la localisation, les options de couverture et les usages de la connexion."),
    outputs: text("Review of location and connectivity needs|Urban or rural options to compare|Radio equipment and installation scope|Local support requirements", "Étude de la localisation et des besoins|Options urbaines ou rurales à comparer|Périmètre matériel radio et installation|Besoins de support local"),
    specificReason: { title: text("Options for different locations", "Des options selon les localisations"), description: text("We review connectivity options for urban and rural areas, including radio equipment where relevant. The recommendation considers your location, use and budget.", "Nous étudions les options de connectivité en zone urbaine ou rurale, y compris les équipements radio si nécessaire. La recommandation tient compte de votre localisation, de vos usages et de votre budget.") },
  },
  "online-hardware-store": {
    philosophy: text("We start with what you need the equipment to do, then help you find the relevant categories in the online store.", "Nous commençons par comprendre l’usage recherché, puis nous vous aidons à trouver les catégories adaptées dans la boutique en ligne."),
    outputs: text("Access to network equipment categories|Computers and peripheral categories|Radio and security equipment categories|Purchase path through the online store", "Accès aux catégories de matériel réseau|Catégories d’ordinateurs et de périphériques|Catégories de matériel radio et de sécurité|Parcours d’achat sur la boutique en ligne"),
    specificReason: { title: text("Advice from an IT service provider", "Les conseils d’un prestataire informatique"), description: text("The online catalogue covers networking, computers and peripherals, radio and security equipment. You can discuss product choices with technicians familiar with installation and use.", "Le catalogue en ligne couvre le réseau, les ordinateurs et périphériques, la radio et la sécurité. Vous pouvez échanger sur les choix de matériel avec des techniciens qui connaissent l’installation et les usages.") },
    brands: ["Dahua", "Hikvision", "SinoTrack", "TP-Link", "Tenda"],
  },
  "software-design-development": {
    philosophy: text("We clarify user needs, requirements and architecture before writing software.", "Nous clarifions les besoins des utilisateurs, les exigences et l’architecture avant de développer le logiciel."),
    outputs: text("Requirements discussion and scope|Technical architecture proposal|Software design and development scope|Documentation and handover considerations", "Échange sur les besoins et le périmètre|Proposition d’architecture technique|Périmètre de conception et de développement|Documentation et modalités de remise"),
    specificReason: { title: text("Requirements before code", "Les besoins avant le code"), description: text("We clarify the requirements and architecture before implementation. The project can use a modern stack such as Next.js and TypeScript, with SEO and maintainability considered in the design.", "Nous clarifions les besoins et l’architecture avant la réalisation. Le projet peut s’appuyer sur une stack moderne comme Next.js et TypeScript, en tenant compte du référencement et de la maintenabilité.") },
    tools: ["Next.js", "TypeScript", "SEO"],
  },
  "needs-analysis-architecture": {
    philosophy: text("We listen to the idea, clarify its users and constraints, and turn it into requirements before development.", "Nous écoutons votre idée, clarifions ses utilisateurs et ses contraintes, puis la traduisons en exigences avant le développement."),
    outputs: text("Stakeholder and user needs review|Functional requirements outline|Technical architecture options|Prioritised next steps for development", "Étude des besoins des parties prenantes et des utilisateurs|Trame des exigences fonctionnelles|Options d’architecture technique|Étapes priorisées pour le développement"),
    specificReason: { title: text("Clarity before development", "De la clarté avant le développement"), description: text("Turning an initial idea into clear requirements makes decisions easier to discuss. A considered architecture can reduce avoidable rework and leave room for future needs.", "Transformer une idée en exigences claires facilite les décisions. Une architecture réfléchie peut limiter les reprises évitables et laisser de la place aux besoins futurs.") },
    tools: ["Requirements analysis", "Architecture"],
  },
  "software-maintenance-support": {
    philosophy: text("We first review the application, its current issues and how it is used before planning maintenance.", "Nous examinons d’abord l’application, ses difficultés actuelles et ses usages avant de planifier la maintenance."),
    outputs: text("Review of application status and issues|Maintenance priorities|Updates and performance work scope|Support and follow-up options", "Étude de l’état de l’application et des problèmes|Priorités de maintenance|Périmètre des mises à jour et de la performance|Possibilités de support et de suivi"),
    specificReason: { title: text("Maintenance based on the application", "Une maintenance adaptée à l’application"), description: text("We review the current system before recommending bug fixes, updates or performance work. The support scope is discussed against your application and operational needs.", "Nous examinons le système existant avant de recommander des corrections, mises à jour ou optimisations. Le périmètre de support est discuté selon votre application et vos besoins opérationnels.") },
    tools: ["Next.js", "TypeScript"],
  },
  "seo-digital-visibility": {
    philosophy: text("We review the website, its content structure and the audiences it needs to reach before recommending SEO work.", "Nous examinons le site, la structure de son contenu et les publics à atteindre avant de recommander un travail SEO."),
    outputs: text("Technical and on-page review|Content structure recommendations|Structured data considerations|Search visibility action plan", "Étude technique et éditoriale|Recommandations sur la structure du contenu|Éléments de données structurées à étudier|Plan d’action pour la visibilité dans les recherches"),
    specificReason: { title: text("SEO built into the foundations", "Le référencement intégré aux fondations"), description: text("Technical and on-page SEO can be considered together with speed, structured data and content structure. We account for the needs of Cameroonian markets and bilingual audiences.", "Le SEO technique et éditorial peut être étudié avec la vitesse, les données structurées et la structure des contenus. Nous tenons compte des publics camerounais et bilingues.") },
    tools: ["SEO", "Structured data"],
  },
  "social-media-pages": {
    philosophy: text("We clarify your audience, goals and existing brand before setting up or improving social media pages.", "Nous clarifions votre audience, vos objectifs et votre marque avant de créer ou d’améliorer vos pages sociales."),
    outputs: text("Review of audience and goals|Page setup or optimisation scope|Profile information and brand alignment|Guidance for consistent page use", "Étude de l’audience et des objectifs|Périmètre de création ou d’optimisation|Informations de profil et cohérence de marque|Conseils pour une utilisation cohérente des pages"),
    specificReason: { title: text("Goals before posting", "Des objectifs avant les publications"), description: text("Page setup and optimisation begin with your brand and audience. Clarifying goals first helps shape a consistent presence rather than posting without direction.", "La création et l’optimisation des pages commencent par votre marque et votre audience. Clarifier les objectifs aide à construire une présence cohérente plutôt qu’à publier sans direction.") },
  },
  "content-creation": {
    philosophy: text("We understand your audience, channels and brand voice before planning or producing content.", "Nous comprenons votre audience, vos canaux et le ton de votre marque avant de planifier ou produire des contenus."),
    outputs: text("Audience and channel review|Editorial plan outline|Agreed copy and visual content|Brand voice and language guidance", "Étude de l’audience et des canaux|Trame de plan éditorial|Textes et visuels définis ensemble|Conseils de ton et de langue de marque"),
    specificReason: { title: text("One content workflow", "Un même flux de création"), description: text("Planning, copy and visuals can be discussed together around your audience. The approach helps keep content aligned with your brand and can support bilingual communication when needed.", "La planification, les textes et les visuels peuvent être élaborés ensemble autour de votre audience. Cette approche aide à garder les contenus cohérents avec votre marque et peut intégrer une communication bilingue si besoin.") },
  },
  "community-management": {
    philosophy: text("We learn how your audience communicates and what enquiries matter before agreeing a moderation and response approach.", "Nous étudions les échanges de votre audience et les demandes importantes avant de définir une approche de modération et de réponse."),
    outputs: text("Review of channels and audience needs|Moderation and response guidelines|Enquiry handling workflow|Reporting and support scope", "Étude des canaux et des besoins de l’audience|Consignes de modération et de réponse|Organisation du traitement des demandes|Périmètre de suivi et de support"),
    specificReason: { title: text("Clear handling for conversations", "Une gestion claire des échanges"), description: text("A moderation approach can define how comments and enquiries are handled across your channels. Response expectations and escalation needs are discussed before the scope is agreed.", "Une approche de modération peut définir le traitement des commentaires et demandes sur vos canaux. Les attentes de réponse et les besoins d’escalade sont discutés avant de convenir du périmètre.") },
  },
  "brand-guidelines": {
    philosophy: text("We understand your business, audience and current identity before setting visual rules.", "Nous comprenons votre activité, votre audience et votre identité actuelle avant de définir des règles visuelles."),
    outputs: text("Review of brand and audience|Colour and typography guidance|Logo and visual-use rules|Guidelines for print and digital consistency", "Étude de la marque et de l’audience|Conseils de couleurs et de typographie|Règles d’utilisation du logo et des visuels|Recommandations de cohérence imprimée et numérique"),
    specificReason: { title: text("Consistency grounded in your identity", "Une cohérence fondée sur votre identité"), description: text("We begin by understanding your business and audience. Clear guidance for colour, typography and visual use can help your team apply the identity consistently.", "Nous commençons par comprendre votre activité et votre audience. Des règles claires sur les couleurs, la typographie et les usages aident votre équipe à appliquer l’identité de façon cohérente.") },
  },
  "logo-design": {
    philosophy: text("We discuss your identity, audience and intended uses before developing a logo concept.", "Nous échangeons sur votre identité, votre audience et les usages prévus avant de développer un concept de logo."),
    outputs: text("Identity and audience discussion|Logo concept direction|Files prepared for agreed uses|Basic usage and handover guidance", "Échange sur l’identité et l’audience|Piste de concept pour le logo|Fichiers préparés pour les usages convenus|Conseils d’utilisation et modalités de remise"),
    specificReason: { title: text("A concept rooted in your identity", "Un concept ancré dans votre identité"), description: text("The design starts from what your organisation needs to communicate. Deliverables can be prepared for the print and digital uses agreed in the brief.", "La création part de ce que votre organisation souhaite communiquer. Les livrables peuvent être préparés pour les usages imprimés et numériques définis dans le brief.") },
  },
  "brand-image": {
    philosophy: text("We review how your brand appears across its touchpoints before proposing a coherent direction.", "Nous étudions la manière dont votre marque apparaît sur ses différents supports avant de proposer une direction cohérente."),
    outputs: text("Review of current brand touchpoints|Positioning and visual direction|Communication consistency recommendations|Agreed identity and digital scope", "Étude des points de contact actuels|Positionnement et direction visuelle|Recommandations de cohérence de communication|Périmètre convenu pour l’identité et le numérique"),
    specificReason: { title: text("A connected brand presence", "Une présence de marque cohérente"), description: text("We consider how your identity works across the places customers encounter it. One team can connect brand, graphic design and digital services when the scope calls for it.", "Nous étudions la manière dont votre identité s’exprime sur les différents points de contact. Une même équipe peut relier identité, design graphique et services numériques selon le périmètre.") },
  },
  "marketing-visuals": {
    philosophy: text("We clarify the message, audience, channel and required formats before designing campaign materials.", "Nous clarifions le message, l’audience, le canal et les formats nécessaires avant de créer les supports de communication."),
    outputs: text("Message and audience brief|Print or digital visual concepts|Formats prepared for agreed channels|Brand-aligned handover files", "Brief sur le message et l’audience|Concepts de visuels imprimés ou numériques|Formats préparés pour les canaux convenus|Fichiers de remise cohérents avec la marque"),
    specificReason: { title: text("Ready for the intended channel", "Adaptés aux canaux prévus"), description: text("Banners, print materials and digital collateral are planned around your brand and intended use. The required formats are agreed before production.", "Les bannières et supports imprimés ou numériques sont conçus selon votre marque et l’usage prévu. Les formats nécessaires sont définis avant la production.") },
  },
} satisfies Record<ServiceSlug, ServiceDetailSeed>;

const projectsByService: Partial<Record<ServiceSlug, string[]>> = {
  "access-control": ["port-autonome-douala-access-control"],
  "network-design-administration": [
    "ice-arkay-network-maintenance",
    "sci-sisso-cctv-network",
    "color-ceramica-security-network",
  ],
  "cctv-alarm-systems": [
    "the-yard-cctv-installation",
    "naya-food-cctv-expansion",
    "conford-cam-cctv-anti-intrusion",
    "sci-sisso-cctv-network",
    "color-ceramica-security-network",
  ],
  "inter-site-connectivity": ["naya-food-cctv-expansion"],
  "internet-packages": [
    "sci-sisso-cctv-network",
    "color-ceramica-security-network",
  ],
  "software-design-development": ["shopitech-ecommerce-platform"],
  "online-hardware-store": ["shopitech-ecommerce-platform"],
};

const domainAudience: Record<DomainId, LocalizedText[]> = {
  infrastructure: [
    text("Individuals and organisations working with IT equipment, networks or security.", "Particuliers et organisations concernés par le matériel, les réseaux ou la sécurité informatique."),
    text("Teams planning to equip, connect or maintain a site.", "Équipes qui souhaitent équiper, connecter ou maintenir un site."),
    text("Customers looking for recommendations adapted to their use and budget.", "Clients à la recherche de recommandations adaptées à leurs usages et à leur budget."),
  ],
  software: [
    text("Teams planning or improving software, websites or web platforms.", "Équipes qui souhaitent concevoir ou faire évoluer un logiciel, un site ou une plateforme web."),
    text("Organisations needing clearer requirements before development.", "Organisations qui souhaitent clarifier leurs besoins avant le développement."),
    text("Customers looking for software support or search visibility improvements.", "Clients qui recherchent un support logiciel ou une meilleure visibilité dans les recherches."),
  ],
  digital: [
    text("Businesses creating or improving social media pages.", "Entreprises qui créent ou améliorent leurs pages sur les réseaux sociaux."),
    text("Teams planning content or customer conversations across social channels.", "Équipes qui planifient des contenus ou des échanges avec leur audience sur les réseaux sociaux."),
    text("Customers who want communication shaped around their audience and budget.", "Clients qui souhaitent adapter leur communication à leur audience et à leur budget."),
  ],
  brand: [
    text("Organisations building or refining their visual identity.", "Organisations qui créent ou font évoluer leur identité visuelle."),
    text("Teams preparing consistent print and digital communication.", "Équipes qui préparent une communication cohérente sur supports imprimés et numériques."),
    text("Customers seeking design aligned with their audience and budget.", "Clients qui recherchent un design adapté à leur audience et à leur budget."),
  ],
};

const processQuestions: Record<DomainId, LocalizedText[]> = {
  infrastructure: [
    text("What do you need this service to solve?", "Quel besoin souhaitez-vous résoudre avec ce service ?"),
    text("Which equipment, sites or constraints should we consider?", "Quels équipements, sites ou contraintes devons-nous prendre en compte ?"),
    text("What objectives and budget should guide the recommendation?", "Quels objectifs et quel budget doivent guider la recommandation ?"),
  ],
  software: [
    text("What should the software or website help users do?", "Que doit permettre le logiciel ou le site à ses utilisateurs ?"),
    text("Which existing systems or technical constraints should we consider?", "Quels systèmes existants ou contraintes techniques devons-nous prendre en compte ?"),
    text("What scope and budget should guide the plan?", "Quel périmètre et quel budget doivent guider le plan ?"),
  ],
  digital: [
    text("Who do you want to reach, and on which channels?", "Qui souhaitez-vous atteindre et sur quels canaux ?"),
    text("What content or page setup is already in place?", "Quels contenus ou quelles pages existent déjà ?"),
    text("What goals and budget should shape the work?", "Quels objectifs et quel budget doivent orienter le travail ?"),
  ],
  brand: [
    text("What should your brand communicate?", "Que doit communiquer votre marque ?"),
    text("Where will the visual identity or materials be used?", "Où l’identité visuelle ou les supports seront-ils utilisés ?"),
    text("Which audience and budget should shape the design?", "Quelle audience et quel budget doivent guider la création ?"),
  ],
};

function buildService(
  base: ServiceBase,
  seed: ServiceDetailSeed,
  relatedServiceSlugs: ServiceSlug[]
): ServiceDefinition {
  const deliverables = {
    en: seed.outputs.en.split("|").map((item) => item.trim()),
    fr: seed.outputs.fr.split("|").map((item) => item.trim()),
  };
  const steps: ServiceProcessStep[] = [
    {
      title: text("Understand", "Comprendre"),
      description: {
        en: `We agree on the intended outcome, key users and constraints for ${base.title.en.toLowerCase()} before setting the next steps.`,
        fr: `Nous précisons les résultats attendus, les utilisateurs concernés et les contraintes à prendre en compte pour « ${base.title.fr} » avant d’établir les prochaines étapes.`,
      },
      questions: [
        {
          en: `What do you need from the ${base.title.en.toLowerCase()} service?`,
          fr: `Quel besoin souhaitez-vous résoudre grâce au service « ${base.title.fr} » ?`,
        },
        ...processQuestions[base.domainId].slice(1),
      ],
    },
    {
      title: text("Recommend", "Recommander"),
      description: {
        en: `We review options for the ${base.title.en.toLowerCase()} service and recommend a scope adapted to your objectives and budget.`,
        fr: `Nous étudions différentes options pour le service « ${base.title.fr} » et recommandons un périmètre adapté à vos objectifs et à votre budget.`,
      },
    },
    {
      title: text("Build", "Construire"),
      description: {
        en: `We deliver the agreed work for this service and explain the scope before it begins.`,
        fr: `Nous réalisons le travail convenu pour le service « ${base.title.fr} » et expliquons le périmètre avant son démarrage.`,
      },
    },
    {
      title: text("Support", "Accompagner"),
      description: text(
        "We discuss handover, maintenance and follow-up needs appropriate to this service.",
        "Nous échangeons sur la remise, la maintenance et le suivi adaptés à ce service."
      ),
    },
  ];

  const faq: ServiceFAQ[] = [
    {
      question: {
        en: `What does ${base.title.en.toLowerCase()} include?`,
        fr: `Que comprend le service « ${base.title.fr.toLowerCase()} » ?`,
      },
      answer: {
        en: `We confirm the scope, priorities and budget with you before recommending an approach.`,
        fr: `Nous précisons avec vous le périmètre, les priorités et le budget avant de recommander une approche.`,
      },
    },
    {
      question: text("Can the service be adapted to my needs and budget?", "Le service peut-il être adapté à mes besoins et à mon budget ?"),
      answer: text("Yes. We discuss your objectives and budget before recommending a suitable scope.", "Oui. Nous échangeons sur vos objectifs et votre budget avant de recommander un périmètre adapté."),
    },
    {
      question: text("What should I share before we begin?", "Que dois-je communiquer avant de commencer ?"),
      answer: {
        en: `Share your goals, current situation and constraints for ${base.title.en.toLowerCase()}. We will clarify any remaining requirements together.`,
        fr: `Présentez vos objectifs, votre situation actuelle et vos contraintes pour ${base.title.fr.toLowerCase()}. Nous préciserons ensemble les besoins restants.`,
      },
    },
    {
      question: text("Can you help after the service is delivered?", "Pouvez-vous accompagner après la réalisation du service ?"),
      answer: text("Support and maintenance needs can be discussed and included in the agreed scope where relevant.", "Les besoins de support et de maintenance peuvent être discutés et intégrés au périmètre convenu lorsque cela s’applique."),
    },
  ];

  return {
    ...base,
    philosophy: seed.philosophy,
    forWhom: domainAudience[base.domainId],
    whatYouGet: deliverables.en.map((en, index) =>
      text(en, deliverables.fr[index] ?? en)
    ),
    process: steps,
    whyUs: [
      {
        title: text("Understand before recommending", "Comprendre avant de recommander"),
        description: {
          en: `We define the intended uses for ${base.title.en.toLowerCase()}, then assess your needs and recommend a scope suited to your activity and budget.`,
          fr: `Nous définissons les usages visés par « ${base.title.fr} » afin d’évaluer vos besoins et de recommander un périmètre adapté à votre activité et à votre budget.`,
        },
      },
      seed.specificReason,
      {
        title: text("Connected expertise", "Des expertises complémentaires"),
        description: text(
          "i-tech brings together infrastructure, software, digital presence and brand design services. This makes it possible to discuss related needs with one provider.",
          "i-tech réunit des services d’infrastructure, de logiciel, de présence digitale et de design de marque. Vous pouvez ainsi discuter de besoins complémentaires avec un même prestataire."
        ),
      },
      {
        title: text("Support considered from the start", "Le support pris en compte dès le départ"),
        description: text(
          "We discuss support and maintenance needs before the scope is finalised. Recommendations are adapted to your requirements and budget.",
          "Nous échangeons sur les besoins de support et de maintenance avant de finaliser le périmètre. Les recommandations sont adaptées à vos besoins et à votre budget."
        ),
      },
    ],
    brands: seed.brands ?? [],
    tools: seed.tools ?? [],
    relatedProjectSlugs: projectsByService[base.slug] ?? [],
    faq,
    relatedServiceSlugs,
  };
}

const relatedServices = (base: ServiceBase): ServiceSlug[] => {
  const siblings = serviceBase.filter((item) => item.domainId === base.domainId);
  const currentIndex = siblings.findIndex((item) => item.slug === base.slug);
  return [1, 2]
    .map((offset) => siblings[(currentIndex + offset) % siblings.length]?.slug)
    .filter((slug): slug is ServiceSlug => slug !== undefined);
};

export const SERVICES: ServiceDefinition[] = serviceBase.map((base) =>
  buildService(base, details[base.slug], relatedServices(base))
);

export function getServicesForDomain(domainId: DomainId) {
  return SERVICES.filter((item) => item.domainId === domainId);
}

export function getServiceBySlug(slug: string) {
  return SERVICES.find((item) => item.slug === slug);
}

export function getServiceByRoute(domainSlug: string, serviceSlug: string) {
  return SERVICES.find(
    (item) => item.domainSlug === domainSlug && item.slug === serviceSlug
  );
}

// TODO(content): add real proof points, projects, warranty details and platform/tool confirmations where applicable.
