import type { Lang, LocalizedText } from "@/data/types";

interface HomeStoryMessages {
  intro: string;
  aboutLink: string;
  networkPatternLabel: string;
  trustedBy: string;
  seeClients: string;
  pillarsTitle: string;
  pillarsSubtitle: string;
  exploreDomain: string;
  worksTitle: string;
  viewWorks: string;
  whyTitle: string;
  processTitle: string;
  processSteps: { title: string; description: string }[];
  equipmentTitle: string;
  equipmentDescription: string;
  visitStore: string;
  metricsTitle: string;
  locationTitle: string;
  locationDescription: string;
  faqTitle: string;
  finalTitle: string;
  finalDescription: string;
  requestButton: string;
  whatsapp: string;
  noProjectDetails: string;
  reasons: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

const messages: Record<Lang, HomeStoryMessages> = {
  en: {
    intro:
      "Understand before building. From the cable in the wall to the platform on the screen, every i-tech solution starts with listening, assessing and planning, so that what we deliver fits your activity and your budget.",
    aboutLink: "About us",
    networkPatternLabel: "Network layout",
    trustedBy: "They trust us.",
    seeClients: "See all clients",
    pillarsTitle: "Four pillars, one method.",
    pillarsSubtitle:
      "From physical connectivity to software and brand identity, one team, one standard.",
    exploreDomain: "Explore this domain",
    worksTitle: "Selected works.",
    viewWorks: "View all works",
    whyTitle: "Why choose i-tech.",
    processTitle: "Our method: understand, then build.",
    processSteps: [
      {
        title: "Understand",
        description:
          "We discuss your requirements and assess your equipment, network or security needs.",
      },
      {
        title: "Recommend",
        description:
          "We propose a solution adapted to your objectives and budget.",
      },
      {
        title: "Build",
        description:
          "We install and configure the selected equipment and systems.",
      },
      {
        title: "Support",
        description:
          "We help you maintain your IT equipment and network over time.",
      },
    ],
    equipmentTitle: "Equipment you can rely on.",
    equipmentDescription:
      "We supply and install networking gear, computers and peripherals, radio equipment and security solutions from trusted brands.",
    visitStore: "Visit the online store",
    metricsTitle: "Our work in numbers.",
    locationTitle: "Based in Douala, serving Cameroon.",
    locationDescription:
      "We support businesses and individuals across Cameroon. Contact us to discuss your location and requirements.",
    faqTitle: "Frequently asked questions.",
    finalTitle: "Let's talk.",
    finalDescription:
      "Tell us what you need. We will first understand your activity, objectives and budget.",
    requestButton: "Send a request",
    whatsapp: "Chat on WhatsApp",
    noProjectDetails: "There are no projects to display right now.",
    reasons: [
      {
        title: "Understanding first",
        description:
          "We assess your real needs before proposing anything, so you only pay for what makes sense.",
      },
      {
        title: "Qualified installations",
        description:
          "Work is carried out by qualified technicians to professional standards.",
      },
      {
        title: "Responsive support",
        description:
          "Technical support is available to help resolve incidents efficiently.",
      },
      {
        title: "Quality equipment",
        description:
          "Equipment is selected to suit the intended use and support reliable operation.",
      },
      {
        title: "Tailored solutions",
        description:
          "Services are adapted to each customer's needs and budget.",
      },
    ],
    faqs: [
      {
        question: "Do you work with individuals as well as companies?",
        answer:
          "Yes. We support both businesses and individuals, with services adapted to each need and budget.",
      },
      {
        question: "Can you install CCTV and alarm systems?",
        answer:
          "Yes. We design and install CCTV and alarm systems, always starting with an assessment of your premises.",
      },
      {
        question: "Do you maintain existing networks and equipment?",
        answer:
          "Yes. We administer and maintain networks and IT equipment to keep them running reliably.",
      },
      {
        question: "How is a project priced?",
        answer:
          "Every solution is recommended according to your objectives and budget. Contact us and we will prepare a quote after understanding your needs.",
      },
      {
        question: "Where do you work?",
        answer:
          "Our headquarters are in Douala and we serve clients across Cameroon.",
      },
      {
        question: "Can I buy equipment online?",
        answer: "Yes, through our online store shopitech.cm.",
      },
      {
        question: "Do you offer support after installation?",
        answer: "Yes. Support and maintenance are part of our method.",
      },
    ],
  },
  fr: {
    intro:
      "Comprendre avant de construire. Du câble dans le mur à la plateforme à l'écran, chaque solution i-tech commence par l'écoute, l'analyse et la planification, pour que ce que nous livrons corresponde à votre activité et à votre budget.",
    aboutLink: "À propos de nous",
    networkPatternLabel: "Schéma réseau",
    trustedBy: "Ils nous font confiance.",
    seeClients: "Voir tous les clients",
    pillarsTitle: "Quatre piliers, une seule méthode.",
    pillarsSubtitle:
      "De la connectivité physique aux logiciels et à l'identité de marque, une seule équipe, un même niveau d'exigence.",
    exploreDomain: "Découvrir ce domaine",
    worksTitle: "Réalisations choisies.",
    viewWorks: "Voir toutes les réalisations",
    whyTitle: "Pourquoi choisir i-tech.",
    processTitle: "Notre méthode : comprendre, puis construire.",
    processSteps: [
      {
        title: "Comprendre",
        description:
          "Nous échangeons sur vos besoins et évaluons vos équipements, votre réseau ou vos besoins de sécurité.",
      },
      {
        title: "Recommander",
        description:
          "Nous proposons une solution adaptée à vos objectifs et à votre budget.",
      },
      {
        title: "Construire",
        description:
          "Nous installons et configurons les équipements et systèmes choisis.",
      },
      {
        title: "Accompagner",
        description:
          "Nous vous aidons à maintenir vos équipements informatiques et votre réseau dans le temps.",
      },
    ],
    equipmentTitle: "Des équipements fiables.",
    equipmentDescription:
      "Nous fournissons et installons du matériel réseau, des ordinateurs et périphériques, des équipements radio et des solutions de sécurité de marques reconnues.",
    visitStore: "Visiter la boutique en ligne",
    metricsTitle: "Notre activité en chiffres.",
    locationTitle: "Basés à Douala, nous accompagnons partout au Cameroun.",
    locationDescription:
      "Nous accompagnons les entreprises et les particuliers au Cameroun. Contactez-nous pour discuter de votre localisation et de vos besoins.",
    faqTitle: "Questions fréquentes.",
    finalTitle: "Parlons-en.",
    finalDescription:
      "Expliquez-nous votre besoin. Nous commencerons par comprendre votre activité, vos objectifs et votre budget.",
    requestButton: "Envoyer une demande",
    whatsapp: "Discuter sur WhatsApp",
    noProjectDetails: "Aucune réalisation à afficher pour le moment.",
    reasons: [
      {
        title: "Comprendre d'abord",
        description:
          "Nous analysons vos besoins réels avant de proposer quoi que ce soit, pour que vous ne payiez que ce qui a du sens.",
      },
      {
        title: "Installations qualifiées",
        description:
          "Les travaux sont réalisés par des techniciens qualifiés selon les standards professionnels.",
      },
      {
        title: "Support réactif",
        description:
          "Un support technique est disponible pour aider à résoudre efficacement les incidents.",
      },
      {
        title: "Équipements de qualité",
        description:
          "Les équipements sont sélectionnés selon l’usage prévu et pour contribuer à un fonctionnement fiable.",
      },
      {
        title: "Solutions sur mesure",
        description:
          "Les services sont adaptés aux besoins et au budget de chaque client.",
      },
    ],
    faqs: [
      {
        question: "Accompagnez-vous les particuliers comme les entreprises ?",
        answer:
          "Oui. Nous accompagnons les entreprises comme les particuliers, avec des services adaptés à chaque besoin et à chaque budget.",
      },
      {
        question: "Installez-vous des systèmes de vidéosurveillance et d’alarme ?",
        answer:
          "Oui. Nous concevons et installons des systèmes de vidéosurveillance et d’alarme, toujours après une analyse de vos locaux.",
      },
      {
        question: "Assurez-vous la maintenance des réseaux et équipements existants ?",
        answer:
          "Oui. Nous assurons l'administration et la maintenance des réseaux et des équipements informatiques.",
      },
      {
        question: "Comment est établi le prix d’un projet ?",
        answer:
          "Chaque solution est proposée selon vos objectifs et votre budget. Contactez-nous : nous préparons un devis après avoir compris vos besoins.",
      },
      {
        question: "Dans quelles régions intervenez-vous ?",
        answer:
          "Notre siège est à Douala et nous servons des clients dans tout le Cameroun.",
      },
      {
        question: "Puis-je acheter du matériel en ligne ?",
        answer: "Oui, via notre boutique en ligne shopitech.cm.",
      },
      {
        question: "Proposez-vous un accompagnement après l’installation ?",
        answer:
          "Oui. Le support et la maintenance font partie de notre méthode.",
      },
    ],
  },
};

export const HOME_STORY_COPY: Record<Lang, HomeStoryMessages> = messages;

export const HOME_LOCATION: LocalizedText = {
  en: "4730 Immeuble TAYOU, Douala, Cameroon",
  fr: "4730 Immeuble TAYOU, Douala, Cameroun",
};
