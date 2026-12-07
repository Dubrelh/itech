// Dictionnaire bilingue EN / FR partage pour toutes les pages du site

import type { Lang } from "./data";

export const UI_COPY: Record<Lang, {
  nav: {
    works: string;
    clients: string;
    services: string;
    about: string;
    contact: string;
    startProject: string;
    closeGallery: string;
    openGallery: string;
    editorialView: string;
    visualView: string;
  };
  home: {
    heroH1Pre: string;
    heroH1Accent: string;
    heroH1Post: string;
    heroSub: string;
    ctaWorks: string;
    marqueeItems: string[];
    worksTitle: string;
    worksDesc: string;
    servicesTitle: string;
    servicesSub: string;
    subscribeArrow: string;
    domains: {
      code: string;
      title: string;
      desc: string;
      badge: string;
      href: string;
    }[];
    statYears: string;
    statProjects: string;
    statClients: string;
    ctaHeadline: string;
    ctaSub: string;
  };
  works: {
    title: string;
    sub: string;
    galleryLink: string;
    tabs: { key: "all" | "infrastructure" | "software" | "digital" | "brand"; label: string }[];
    backToWorks: string;
    backToGallery: string;
    visitProject: string;
    challengeLabel: string;
    solutionLabel: string;
    resultLabel: string;
    skillsLabel: string;
    nextProject: string;
    filterPrefix: string;
    allProjectsLabel: string;
    galleryOptions: { key: "all" | "infrastructure" | "software" | "digital" | "brand"; label: string }[];
  };
  services: {
    title: string;
    sub: string;
    productsTitle: string;
    productsSub: string;
    storeCta: string;
    editorialSwitch: string;
    visualSwitch: string;
    jumpLinks: { id: string; label: string }[];
    subscribeCta: string;
    domainAEyebrow: string;
    domainATitle: string;
    domainASub: string;
    topologyLabel: string;
    domainBEyebrow: string;
    domainBTitle: string;
    domainBSub: string;
    domainCEyebrow: string;
    domainCTitle: string;
    domainCSub: string;
    liveFeed: string;
    reach: string;
    domainDEyebrow: string;
    domainDTitle: string;
    domainDSub: string;
    editorial: {
      domainATitle: string;
      domainASub: string;
      domainBTitle: string;
      domainBSub: string;
      domainCTitle: string;
      domainCSub: string;
      domainDTitle: string;
      domainDSub: string;
    };
    modal: {
      defaultDomain: string;
      title: string;
      closeAria: string;
      selectedService: string;
      fullName: string;
      fullNamePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      submit: string;
      success: string;
    };
  };
  clients: {
    title: string;
    sub: string;
    nextHeadline: string;
  };
  about: {
    philosophyTitle: string;
    visionEyebrow: string;
    visionTitle: string;
    visionP1: string;
    visionP2: string;
    teamEyebrow: string;
    teamTitle: string;
    teamHint: string;
    valuesEyebrow: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
    approachEyebrow: string;
    approachTitle: string;
    steps: { title: string; desc: string }[];
    locationEyebrow: string;
    locationTitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    emailLabel: string;
    openContact: string;
  };
  contact: {
    title: string;
    sub: string;
    addressLabel: string;
    addressStreet: string;
    addressCity: string;
    phoneLabel: string;
    emailLabel: string;
    formName: string;
    formEmail: string;
    formDomain: string;
    domainOptions: { value: string; label: string }[];
    formScope: string;
    formScopePlaceholder: string;
    supportBadge: string;
    submitBtn: string;
    successTag: string;
    successMsg: string;
    sendAnother: string;
    hoursLabel: string;
    monFri: string;
    saturday: string;
    sunday: string;
    socialLabel: string;
  };
}> = {
  en: {
    nav: {
      works: "Works",
      clients: "Clients",
      services: "Services",
      about: "About",
      contact: "Contact",
      startProject: "Start a project",
      closeGallery: "Close gallery",
      openGallery: "Visual gallery",
      editorialView: "Editorial view",
      visualView: "Visual showcase",
    },
    home: {
      heroH1Pre: "Collaborative",
      heroH1Accent: "IT",
      heroH1Post: "solutions",
      heroSub:
        "We work together for your digital success. Our team supports businesses and individuals with practical IT services tailored to their needs and budget.",
      ctaWorks: "See our works",
      marqueeItems: ["Infrastructure", "Software", "Digital Presence", "Brand"],
      worksTitle: "Selected impact across Cameroon.",
      worksDesc: "Hover a project to preview its architecture, or open the full case study.",
      servicesTitle: "Four integrated technology pillars.",
      servicesSub:
        "End-to-end execution from physical connectivity to custom software and market identity.",
      subscribeArrow: "Subscribe →",
      domains: [
        {
          code: "DOMAIN A",
          title: "IT Infrastructure, Hardware & Security",
          desc: "Structured cabling, fiber connectivity, enterprise hardware, and electronic access security.",
          badge: "SLA 99.9%",
          href: "/services#domain-a",
        },
        {
          code: "DOMAIN B",
          title: "Software Engineering & Web Platforms",
          desc: "Custom web applications, enterprise portals, API integrations, and technical SEO architecture.",
          badge: "FULL-STACK",
          href: "/services#domain-b",
        },
        {
          code: "DOMAIN C",
          title: "Digital Presence & Community",
          desc: "Editorial social strategy, bilingual content operations, and executive digital growth.",
          badge: "RETAINER",
          href: "/services#domain-c",
        },
        {
          code: "DOMAIN D",
          title: "Graphic Design & Brand Identity",
          desc: "Visual identity systems, design guidelines, corporate print collateral, and motion assets.",
          badge: "IDENTITY",
          href: "/services#domain-d",
        },
      ],
      statYears: "Years of experience",
      statProjects: "Solutions deployed",
      statClients: "Satisfied customers",
      ctaHeadline: "Let’s engineer your next milestone.",
      ctaSub:
        "From fiber backbones in Douala to custom web platforms—speak directly with our lead architects.",
    },
    works: {
      title: "Selected projects built for scale.",
      sub: "Select a domain to filter, or click any project to open its full case study.",
      galleryLink: "Open dark gallery",
      tabs: [
        { key: "all", label: "All" },
        { key: "infrastructure", label: "Infrastructure" },
        { key: "software", label: "Software" },
        { key: "digital", label: "Digital" },
        { key: "brand", label: "Brand" },
      ],
      backToWorks: "Back to all works",
      backToGallery: "Back to gallery",
      visitProject: "Visit the project",
      challengeLabel: "CHALLENGE",
      solutionLabel: "SOLUTION",
      resultLabel: "RESULT",
      skillsLabel: "SKILLS & TOOLS USED",
      nextProject: "NEXT PROJECT",
      filterPrefix: "FILTER",
      allProjectsLabel: "All Projects",
      galleryOptions: [
        { key: "all", label: "All Projects" },
        { key: "infrastructure", label: "IT Infrastructure" },
        { key: "software", label: "Software & Web" },
        { key: "digital", label: "Digital Presence" },
        { key: "brand", label: "Brand & Design" },
      ],
    },
    services: {
      title: "Four specialized practices, one standard.",
      sub: "Subscribe to an ongoing SLA or request a tailored deployment across any of our 20 capabilities.",
      productsTitle: "Products & equipment",
      productsSub: "Explore our network, computer, radio and security equipment catalogue.",
      storeCta: "Visit the online store",
      editorialSwitch: "Editorial list view",
      visualSwitch: "Visual showcase",
      jumpLinks: [
        { id: "domain-a", label: "A. Infrastructure" },
        { id: "domain-b", label: "B. Software & Web" },
        { id: "domain-c", label: "C. Digital Presence" },
        { id: "domain-d", label: "D. Brand & Design" },
      ],
      subscribeCta: "Subscribe / Request this service →",
      domainAEyebrow: "DOMAIN A — BLUEPRINT & TOPOLOGY",
      domainATitle: "IT Infrastructure, Hardware & Electronic Security",
      domainASub:
        "Resilient physical networks, fiber connectivity, enterprise hardware, and zero-trust electronic security engineered for 24/7 continuity.",
      topologyLabel: "TOPOLOGY // DOUALA–YAOUNDÉ RING",
      domainBEyebrow: "DOMAIN B — SOFTWARE & WEB",
      domainBTitle: "Software Engineering & Web Platforms",
      domainBSub:
        "Clean, maintainable architectures—from discovery and technical specs to full-stack deployment and organic search authority.",
      domainCEyebrow: "DOMAIN C — DIGITAL PRESENCE",
      domainCTitle: "Digital Presence & Community Management",
      domainCSub:
        "Lively, consistent bilingual storytelling that turns corporate expertise into measurable audience trust.",
      liveFeed: "LIVE FEED",
      reach: "REACH",
      domainDEyebrow: "DOMAIN D — MUSEUM GALLERY",
      domainDTitle: "Graphic Design & Brand Identity",
      domainDSub: "Quiet, enduring visual systems framed with gallery precision.",
      editorial: {
        domainATitle: "IT Infrastructure & Security",
        domainASub:
          "Digital performance relies on rock-solid physical infrastructure. Our engineers design, deploy, and secure your networks, hardware, and facilities across Cameroon.",
        domainBTitle: "Software & Web Engineering",
        domainBSub:
          "We craft bespoke web platforms and enterprise software engineered for speed, security, and technical SEO from first spec to continuous maintenance.",
        domainCTitle: "Digital Presence",
        domainCSub:
          "Your expertise deserves an engaged audience. Our team orchestrates social channels, bilingual editorial content, and daily community care.",
        domainDTitle: "Graphic Design & Brand",
        domainDSub:
          "Brand identity and user experience are inseparable. We craft cohesive visual systems across every touchpoint, from logotypes to complete brand books.",
      },
      modal: {
        defaultDomain: "SERVICE REQUEST",
        title: "Request Service",
        closeAria: "Close service request form",
        selectedService: "Selected service",
        fullName: "Full name & company",
        fullNamePlaceholder: "Jean-Paul Mbarga — Douala Logistics",
        contactLabel: "Work email or WhatsApp",
        contactPlaceholder: "contact@company.cm / +237 6XX XXX XXX",
        submit: "Send request",
        success: "Thank you. Our lead architect will respond within 24 business hours.",
      },
    },
    clients: {
      title: "Our clients",
      sub: "Some of the clients who have placed their trust in ITECH SERVICES.",
      nextHeadline: "Let’s discuss your IT needs.",
    },
    about: {
      philosophyTitle: "Professional IT solutions in Cameroon.",
      visionEyebrow: "OUR STORY & MISSION",
      visionTitle: "Technology made accessible to businesses and individuals.",
      visionP1:
        "Founded with the vision of making information technology accessible in Cameroon, ITECH SERVICES SARL is committed to providing innovative and accessible IT solutions.",
      visionP2:
        "We support businesses and individuals in their digital transformation with services tailored to their specific needs and budget.",
      teamEyebrow: "OUR TECHNICAL EXPERTISE",
      teamTitle: "Reliable support at every stage.",
      teamHint: "Professional services for businesses and individuals in Cameroon.",
      valuesEyebrow: "OUR VALUES",
      valuesTitle: "What guides our work.",
      values: [
        {
          title: "Excellence",
          desc: "Services focused on performance, quality and reliability.",
        },
        {
          title: "Trust",
          desc: "A dependable technology provider for equipment and support needs.",
        },
        {
          title: "Innovation",
          desc: "Practical technology solutions adapted to changing needs.",
        },
        {
          title: "Proximity",
          desc: "Accessible services for businesses and individuals in Cameroon.",
        },
      ],
      approachEyebrow: "METHODOLOGY",
      approachTitle: "From analysis to maintenance.",
      steps: [
        {
          title: "Needs assessment",
          desc: "We discuss your requirements and assess the equipment, network or security needs.",
        },
        {
          title: "Suitable solution",
          desc: "We recommend an option adapted to your objectives and budget.",
        },
        {
          title: "Installation & configuration",
          desc: "We install and configure the selected equipment and systems.",
        },
        {
          title: "Support & maintenance",
          desc: "We help maintain your IT equipment and network over time.",
        },
      ],
      locationEyebrow: "CONTACT & LOCATION",
      locationTitle: "Visit our Douala headquarters.",
      addressLabel: "ADDRESS",
      addressValue: "4730 Immeuble TAYOU, Douala, Cameroon",
      phoneLabel: "PHONE",
      emailLabel: "EMAIL",
      openContact: "Open Contact page",
    },
    contact: {
      title: "Let’s talk.",
      sub: "Tell us what you need in IT infrastructure, software, digital presence or brand identity.",
      addressLabel: "ADDRESS",
      addressStreet: "4730 Immeuble TAYOU",
      addressCity: "Douala, Cameroon",
      phoneLabel: "PHONE & WHATSAPP",
      emailLabel: "DIRECT EMAIL",
      formName: "Full name",
      formEmail: "Work email",
      formDomain: "Service domain",
      domainOptions: [
        { value: "A", label: "A — IT Infrastructure, Hardware & Security" },
        { value: "B", label: "B — Software Engineering, Web Platforms & SEO" },
        { value: "C", label: "C — Digital Presence & Community Management" },
        { value: "D", label: "D — Graphic Design & Brand Identity" },
      ],
      formScope: "Project scope & timeline",
      formScopePlaceholder: "Share your goals, site locations, or target launch date...",
      supportBadge: "DIRECT CONTACT",
      submitBtn: "Send inquiry",
      successTag: "MESSAGE RECEIVED",
      successMsg: "Thank you. ITECH SERVICES will get back to you as soon as possible.",
      sendAnother: "Send another inquiry",
      hoursLabel: "OPENING HOURS",
      monFri: "Mon – Fri",
      saturday: "Saturday",
      sunday: "Sunday",
      socialLabel: "ONLINE STORE",
    },
  },
  fr: {
    nav: {
      works: "Projets",
      clients: "Clients",
      services: "Services",
      about: "À propos",
      contact: "Contact",
      startProject: "Démarrer un projet",
      closeGallery: "Fermer la galerie",
      openGallery: "Galerie visuelle",
      editorialView: "Vue éditoriale",
      visualView: "Vue vitrine",
    },
    home: {
      heroH1Pre: "Solutions",
      heroH1Accent: "IT",
      heroH1Post: "Collaboratives",
      heroSub:
        "Travaillons ensemble pour votre succès numérique. Notre équipe vous accompagne à chaque étape avec des services informatiques adaptés à vos besoins et à votre budget.",
      ctaWorks: "Voir nos projets",
      marqueeItems: ["Infrastructure", "Logiciel", "Présence Digitale", "Marque"],
      worksTitle: "Réalisations choisies au Cameroun.",
      worksDesc: "Survolez un projet pour prévisualiser son architecture ou ouvrir l’étude de cas.",
      servicesTitle: "Quatre piliers technologiques intégrés.",
      servicesSub:
        "Exécution de bout en bout, de la connectivité physique aux logiciels et à l’identité.",
      subscribeArrow: "Souscrire →",
      domains: [
        {
          code: "DOMAINE A",
          title: "Infrastructure IT, Matériel & Sécurité",
          desc: "Câblage structuré, fibre optique, équipements d’entreprise et sécurité électronique.",
          badge: "SLA 99.9%",
          href: "/services#domain-a",
        },
        {
          code: "DOMAINE B",
          title: "Génie Logiciel & Plateformes Web",
          desc: "Applications web sur mesure, portails d’entreprise, API et architecture SEO technique.",
          badge: "FULL-STACK",
          href: "/services#domain-b",
        },
        {
          code: "DOMAINE C",
          title: "Présence Digitale & Communauté",
          desc: "Stratégie sociale éditoriale, gestion bilingue et croissance digitale des marques.",
          badge: "ACCOMPAGNEMENT",
          href: "/services#domain-c",
        },
        {
          code: "DOMAINE D",
          title: "Design Graphique & Identité",
          desc: "Systèmes d’identité visuelle, chartes graphiques, supports imprimés et motion design.",
          badge: "IDENTITÉ",
          href: "/services#domain-d",
        },
      ],
      statYears: "Années d’expérience",
      statProjects: "Solutions déployées",
      statClients: "Clients satisfaits",
      ctaHeadline: "Construisons votre prochaine étape.",
      ctaSub:
        "Des dorsales fibre à Douala aux plateformes web sur mesure—échangez avec nos architectes.",
    },
    works: {
      title: "Projets choisis conçus pour durer.",
      sub: "Filtrez par domaine ou cliquez sur un projet pour consulter son étude de cas complète.",
      galleryLink: "Ouvrir la galerie sombre",
      tabs: [
        { key: "all", label: "Tous" },
        { key: "infrastructure", label: "Infrastructure" },
        { key: "software", label: "Logiciel" },
        { key: "digital", label: "Digital" },
        { key: "brand", label: "Marque" },
      ],
      backToWorks: "Retour aux projets",
      backToGallery: "Retour à la galerie",
      visitProject: "Visiter le projet",
      challengeLabel: "DÉFI",
      solutionLabel: "SOLUTION",
      resultLabel: "RÉSULTAT",
      skillsLabel: "COMPÉTENCES & OUTILS",
      nextProject: "PROJET SUIVANT",
      filterPrefix: "FILTRE",
      allProjectsLabel: "Tous les projets",
      galleryOptions: [
        { key: "all", label: "Tous les projets" },
        { key: "infrastructure", label: "Infrastructure IT" },
        { key: "software", label: "Logiciel & Web" },
        { key: "digital", label: "Présence Digitale" },
        { key: "brand", label: "Design & Marque" },
      ],
    },
    services: {
      title: "Quatre expertises spécialisées, un seul standard.",
      sub: "Souscrivez à un SLA continu ou demandez un déploiement sur mesure parmi nos 20 prestations.",
      productsTitle: "Produits & équipements",
      productsSub: "Découvrez notre catalogue d’équipements réseau, informatiques, radio et de sécurité.",
      storeCta: "Visiter la boutique en ligne",
      editorialSwitch: "Vue liste éditoriale",
      visualSwitch: "Vue vitrine",
      jumpLinks: [
        { id: "domain-a", label: "A. Infrastructure" },
        { id: "domain-b", label: "B. Logiciel & Web" },
        { id: "domain-c", label: "C. Présence Digitale" },
        { id: "domain-d", label: "D. Design & Marque" },
      ],
      subscribeCta: "Souscrire / Demander ce service →",
      domainAEyebrow: "DOMAINE A — PLAN & TOPOLOGIE",
      domainATitle: "Infrastructure IT, Matériel & Sécurité Électronique",
      domainASub:
        "Réseaux physiques résilients, connectivité fibre, équipements d’entreprise et sécurité électronique zero-trust conçus pour une continuité 24/7.",
      topologyLabel: "TOPOLOGIE // BOUCLE DOUALA–YAOUNDÉ",
      domainBEyebrow: "DOMAINE B — LOGICIEL & WEB",
      domainBTitle: "Génie Logiciel & Plateformes Web",
      domainBSub:
        "Architectures propres et évolutives—de l’analyse des besoins au déploiement full-stack et à l’autorité SEO.",
      domainCEyebrow: "DOMAINE C — PRÉSENCE DIGITALE",
      domainCTitle: "Présence Digitale & Community Management",
      domainCSub:
        "Une prise de parole bilingue régulière et engageante qui transforme votre expertise en confiance durable.",
      liveFeed: "FLUX EN DIRECT",
      reach: "PORTÉE",
      domainDEyebrow: "DOMAINE D — GALERIE DE MARQUE",
      domainDTitle: "Design Graphique & Identité de Marque",
      domainDSub: "Des systèmes visuels sobres et durables mis en scène avec précision.",
      editorial: {
        domainATitle: "Infrastructure IT & Sécurité",
        domainASub:
          "Au cœur de notre approche, la performance numérique repose sur une infrastructure physique irréprochable. Nos ingénieurs conçoivent, déploient et sécurisent vos réseaux, équipements et sites professionnels à travers tout le Cameroun.",
        domainBTitle: "Génie Logiciel & Web",
        domainBSub:
          "Nous bâtissons des plateformes web et applicatives sur mesure, pensées pour la rapidité, la sécurité et le référencement naturel. De l'analyse des besoins à la maintenance continue, chaque ligne de code sert vos objectifs métiers.",
        domainCTitle: "Présence Digitale",
        domainCSub:
          "Votre expertise mérite une audience engagée. Notre équipe orchestre vos réseaux sociaux, produit des contenus éditoriaux bilingues et anime vos communautés pour transformer la visibilité en confiance durable.",
        domainDTitle: "Design Graphique & Marque",
        domainDSub:
          "Nous sommes convaincus que l'identité de marque et l'expérience utilisateur sont indissociables. Nous façonnons des systèmes visuels cohérents sur tous vos supports, du logotype aux chartes graphiques complètes.",
      },
      modal: {
        defaultDomain: "DEMANDE DE SERVICE",
        title: "Demander ce service",
        closeAria: "Fermer le formulaire",
        selectedService: "Service sélectionné",
        fullName: "Nom complet & entreprise",
        fullNamePlaceholder: "Jean-Paul Mbarga — Douala Logistics",
        contactLabel: "Email professionnel ou WhatsApp",
        contactPlaceholder: "contact@entreprise.cm / +237 6XX XXX XXX",
        submit: "Envoyer la demande",
        success: "Merci. Notre architecte principal vous répondra sous 24 heures ouvrées.",
      },
    },
    clients: {
      title: "Nos clients",
      sub: "Quelques clients qui font confiance à ITECH SERVICES.",
      nextHeadline: "Parlons de vos besoins informatiques.",
    },
    about: {
      philosophyTitle: "Des solutions informatiques professionnelles au Cameroun.",
      visionEyebrow: "NOTRE HISTOIRE & NOTRE MISSION",
      visionTitle: "Rendre les technologies accessibles aux entreprises et aux particuliers.",
      visionP1:
        "Fondée avec la vision de démocratiser l’accès aux technologies de l’information au Cameroun, ITECH SERVICES SARL s’engage à fournir des solutions informatiques innovantes et accessibles.",
      visionP2:
        "Nous accompagnons les entreprises et les particuliers dans leur transformation numérique avec des services adaptés à leurs besoins spécifiques et à leur budget.",
      teamEyebrow: "NOTRE EXPERTISE TECHNIQUE",
      teamTitle: "Un accompagnement fiable à chaque étape.",
      teamHint: "Des services professionnels pour les entreprises et les particuliers au Cameroun.",
      valuesEyebrow: "NOS VALEURS",
      valuesTitle: "Les principes qui guident notre travail.",
      values: [
        {
          title: "Excellence",
          desc: "Des services axés sur la performance, la qualité et la fiabilité.",
        },
        {
          title: "Confiance",
          desc: "Un prestataire technologique fiable pour vos équipements et votre support.",
        },
        {
          title: "Innovation",
          desc: "Des solutions informatiques pratiques adaptées à l’évolution des besoins.",
        },
        {
          title: "Proximité",
          desc: "Un service accessible aux entreprises et aux particuliers au Cameroun.",
        },
      ],
      approachEyebrow: "MÉTHODOLOGIE",
      approachTitle: "De l’analyse à la maintenance.",
      steps: [
        {
          title: "Analyse des besoins",
          desc: "Nous échangeons sur vos besoins en équipements, réseau ou sécurité.",
        },
        {
          title: "Solution adaptée",
          desc: "Nous recommandons une solution adaptée à vos objectifs et à votre budget.",
        },
        {
          title: "Installation & configuration",
          desc: "Nous installons et configurons les équipements et systèmes retenus.",
        },
        {
          title: "Support & maintenance",
          desc: "Nous vous accompagnons dans la maintenance de vos équipements et de votre réseau.",
        },
      ],
      locationEyebrow: "CONTACT & LOCALISATION",
      locationTitle: "Visitez notre siège à Douala.",
      addressLabel: "ADRESSE",
      addressValue: "4730 Immeuble TAYOU, Douala, Cameroun",
      phoneLabel: "TÉLÉPHONE",
      emailLabel: "EMAIL",
      openContact: "Ouvrir la page Contact",
    },
    contact: {
      title: "Parlons-en.",
      sub: "Parlez-nous de vos besoins en infrastructure IT, logiciel, présence digitale ou identité de marque.",
      addressLabel: "ADRESSE",
      addressStreet: "4730 Immeuble TAYOU",
      addressCity: "Douala, Cameroun",
      phoneLabel: "TÉLÉPHONE & WHATSAPP",
      emailLabel: "EMAIL DIRECT",
      formName: "Nom complet",
      formEmail: "Email professionnel",
      formDomain: "Domaine de service",
      domainOptions: [
        { value: "A", label: "A — Infrastructure IT, Matériel & Sécurité" },
        { value: "B", label: "B — Génie Logiciel, Plateformes Web & SEO" },
        { value: "C", label: "C — Présence Digitale & Community Management" },
        { value: "D", label: "D — Design Graphique & Identité de Marque" },
      ],
      formScope: "Périmètre du projet & délais",
      formScopePlaceholder: "Partagez vos objectifs, sites concernés ou date cible...",
      supportBadge: "CONTACT DIRECT",
      submitBtn: "Envoyer la demande",
      successTag: "MESSAGE REÇU",
      successMsg: "Merci. ITECH SERVICES vous recontactera dès que possible.",
      sendAnother: "Envoyer une autre demande",
      hoursLabel: "HORAIRES D'OUVERTURE",
      monFri: "Lun – Ven",
      saturday: "Samedi",
      sunday: "Dimanche",
      socialLabel: "BOUTIQUE EN LIGNE",
    },
  },
};
