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
    emptyWorks: string;
    servicesTitle: string;
    servicesSub: string;
    viewServices: string;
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
    empty: string;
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
    partnersTitle: string;
    partnersSub: string;
  };
  footer: {
    tagline: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    shopLabel: string;
    domainsLabel: string;
    legalLabel: string;
    privacy: string;
    terms: string;
    switchLanguage: string;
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
      ctaWorks: "View projects",
      marqueeItems: ["Infrastructure", "Software", "Digital Presence", "Brand"],
      worksTitle: "Selected works.",
      worksDesc: "Explore project case studies when verified details are available.",
      emptyWorks: "Project case studies are being prepared.",
      servicesTitle: "Four integrated technology pillars.",
      servicesSub:
        "From physical connectivity to software and brand identity, one team and one tailored approach.",
      viewServices: "Explore services →",
      domains: [
        {
          code: "DOMAIN A",
          title: "IT Infrastructure, Hardware & Security",
          desc: "Equipment, networks, connectivity and electronic security.",
          badge: "NETWORKS & SECURITY",
          href: "/services#domain-a",
        },
        {
          code: "DOMAIN B",
          title: "Software Engineering & Web Platforms",
          desc: "Software, websites and digital services shaped around your needs.",
          badge: "SOFTWARE & WEB",
          href: "/services#domain-b",
        },
        {
          code: "DOMAIN C",
          title: "Digital Presence & Community Management",
          desc: "Social pages, content and community support for your activity.",
          badge: "CONTENT & COMMUNITY",
          href: "/services#domain-c",
        },
        {
          code: "DOMAIN D",
          title: "Graphic Design & Brand Identity",
          desc: "Visual identities and communication materials for your brand.",
          badge: "VISUAL IDENTITY",
          href: "/services#domain-d",
        },
      ],
      statYears: "Years of experience",
      statProjects: "Solutions deployed",
      statClients: "Satisfied customers",
      ctaHeadline: "Let’s engineer your next milestone.",
      ctaSub:
        "Tell us about your needs and budget so we can discuss a suitable approach.",
    },
    works: {
      title: "Selected works.",
      sub: "Project case studies are being prepared.",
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
      empty: "Project case studies are being prepared.",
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
      sub: "Explore IT infrastructure, software, digital presence and brand design services.",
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
      subscribeCta: "Request this service →",
      domainAEyebrow: "DOMAIN A — INFRASTRUCTURE",
      domainATitle: "IT Infrastructure, Hardware & Security",
      domainASub: "Equipment, networks, connectivity and electronic security.",
      topologyLabel: "NETWORK OVERVIEW",
      domainBEyebrow: "DOMAIN B — SOFTWARE & WEB",
      domainBTitle: "Software Engineering & Web Platforms",
      domainBSub: "Software and web services shaped around your requirements.",
      domainCEyebrow: "DOMAIN C — DIGITAL PRESENCE",
      domainCTitle: "Digital Presence & Community Management",
      domainCSub: "Social pages, content and community support for your activity.",
      liveFeed: "CONTENT PREVIEW",
      reach: "CONTENT",
      domainDEyebrow: "DOMAIN D — MUSEUM GALLERY",
      domainDTitle: "Graphic Design & Brand Identity",
      domainDSub: "Quiet, enduring visual systems framed with gallery precision.",
      editorial: {
        domainATitle: "IT Infrastructure & Security",
        domainASub:
          "We help businesses and individuals assess, equip and maintain their IT infrastructure and electronic security.",
        domainBTitle: "Software & Web Engineering",
        domainBSub:
          "We discuss your requirements before designing, developing or maintaining software and web platforms.",
        domainCTitle: "Digital Presence",
        domainCSub:
          "We help plan social pages, create content and manage conversations with your audience.",
        domainDTitle: "Graphic Design & Brand",
        domainDSub:
          "We create visual identity and communication materials adapted to your brand.",
      },
      modal: {
        defaultDomain: "SERVICE REQUEST",
        title: "Request Service",
        closeAria: "Close service request form",
        selectedService: "Selected service",
        fullName: "Full name & company",
        fullNamePlaceholder: "Your name",
        contactLabel: "Work email or WhatsApp",
        contactPlaceholder: "Your email or phone number",
        submit: "Send request",
        success: "Thank you. Your request has been received.",
      },
    },
    clients: {
      title: "Our clients",
      sub: "Organizations listed as i-tech clients.",
      nextHeadline: "Let’s discuss your IT needs.",
      partnersTitle: "Brands & technology partners",
      partnersSub: "Technology and equipment brands represented in our offer.",
    },
    footer: {
      tagline: "Understand before building.",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      shopLabel: "Online store",
      domainsLabel: "Services",
      legalLabel: "Legal",
      privacy: "Privacy policy",
      terms: "Terms of use",
      switchLanguage: "Passer en français",
    },
    about: {
      philosophyTitle: "Understand before building.",
      visionEyebrow: "OUR STORY & MISSION",
      visionTitle: "IT and digital solutions adapted to your needs.",
      visionP1:
        "i-tech services SARL provides IT and digital solutions for businesses and individuals in Cameroon.",
      visionP2:
        "We support businesses and individuals in their digital transformation with services tailored to their specific needs and budget.",
      teamEyebrow: "OUR TECHNICAL EXPERTISE",
      teamTitle: "Support for your IT needs.",
      teamHint: "Services adapted to each customer's needs and budget.",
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
      successMsg: "Thank you. Your message has been received.",
      sendAnother: "Send another inquiry",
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
      worksTitle: "Réalisations choisies.",
      worksDesc: "Les études de cas seront présentées lorsque leurs informations seront vérifiées.",
      emptyWorks: "Les études de cas sont en préparation.",
      servicesTitle: "Quatre piliers technologiques intégrés.",
      servicesSub:
        "De la connectivité physique aux logiciels et à l’identité de marque, une approche adaptée à vos besoins.",
      viewServices: "Découvrir les services →",
      domains: [
        {
          code: "DOMAINE A",
          title: "Infrastructure IT, Matériel & Sécurité",
          desc: "Équipements, réseaux, connectivité et sécurité électronique.",
          badge: "RÉSEAUX & SÉCURITÉ",
          href: "/services#domain-a",
        },
        {
          code: "DOMAINE B",
          title: "Génie Logiciel & Plateformes Web",
          desc: "Logiciels, sites web et services numériques adaptés à vos besoins.",
          badge: "LOGICIEL & WEB",
          href: "/services#domain-b",
        },
        {
          code: "DOMAINE C",
          title: "Présence digitale et gestion de communauté",
          desc: "Pages sociales, contenus et accompagnement de communauté.",
          badge: "CONTENUS & COMMUNAUTÉ",
          href: "/services#domain-c",
        },
        {
          code: "DOMAINE D",
          title: "Design Graphique & Identité",
          desc: "Identités visuelles et supports de communication pour votre marque.",
          badge: "IDENTITÉ VISUELLE",
          href: "/services#domain-d",
        },
      ],
      statYears: "Années d’expérience",
      statProjects: "Solutions déployées",
      statClients: "Clients satisfaits",
      ctaHeadline: "Construisons votre prochaine étape.",
      ctaSub:
        "Parlez-nous de vos besoins et de votre budget pour étudier une approche adaptée.",
    },
    works: {
      title: "Réalisations choisies.",
      sub: "Les études de cas sont en préparation.",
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
      empty: "Les études de cas sont en préparation.",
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
      sub: "Découvrez nos services en infrastructure, logiciel, présence digitale et design de marque.",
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
      subscribeCta: "Demander ce service →",
      domainAEyebrow: "DOMAINE A — INFRASTRUCTURE",
      domainATitle: "Infrastructure informatique, matériel et sécurité",
      domainASub: "Équipements, réseaux, connectivité et sécurité électronique.",
      topologyLabel: "APERÇU DU RÉSEAU",
      domainBEyebrow: "DOMAINE B — LOGICIEL & WEB",
      domainBTitle: "Génie Logiciel & Plateformes Web",
      domainBSub: "Des services logiciels et web construits selon vos besoins.",
      domainCEyebrow: "DOMAINE C — PRÉSENCE DIGITALE",
      domainCTitle: "Présence Digitale & Community Management",
      domainCSub: "Pages sociales, contenus et accompagnement de communauté.",
      liveFeed: "APERÇU DE CONTENU",
      reach: "CONTENU",
      domainDEyebrow: "DOMAINE D — GALERIE DE MARQUE",
      domainDTitle: "Design Graphique & Identité de Marque",
      domainDSub: "Des systèmes visuels sobres et durables mis en scène avec précision.",
      editorial: {
        domainATitle: "Infrastructure IT & Sécurité",
        domainASub:
          "i-tech accompagne les entreprises et les particuliers dans l’évaluation, l’équipement et la maintenance de leur infrastructure informatique et de leur sécurité électronique.",
        domainBTitle: "Génie Logiciel & Web",
        domainBSub:
          "Nous échangeons sur vos besoins avant de concevoir, développer ou maintenir des logiciels et des plateformes web.",
        domainCTitle: "Présence Digitale",
        domainCSub:
          "Nous aidons à planifier vos pages sociales, créer des contenus et gérer les échanges avec votre audience.",
        domainDTitle: "Design Graphique & Marque",
        domainDSub:
          "Nous créons des identités visuelles et des supports de communication adaptés à votre marque.",
      },
      modal: {
        defaultDomain: "DEMANDE DE SERVICE",
        title: "Demander ce service",
        closeAria: "Fermer le formulaire",
        selectedService: "Service sélectionné",
        fullName: "Nom complet & entreprise",
        fullNamePlaceholder: "Votre nom",
        contactLabel: "Email professionnel ou WhatsApp",
        contactPlaceholder: "Votre email ou numéro de téléphone",
        submit: "Envoyer la demande",
        success: "Merci. Votre demande a bien été reçue.",
      },
    },
    clients: {
      title: "Nos clients",
      sub: "Organisations répertoriées comme clientes d’i-tech.",
      nextHeadline: "Parlons de vos besoins informatiques.",
      partnersTitle: "Marques et partenaires technologiques",
      partnersSub: "Marques de technologie et d’équipement proposées dans notre offre.",
    },
    footer: {
      tagline: "Comprendre avant de construire.",
      addressLabel: "Adresse",
      phoneLabel: "Téléphone",
      emailLabel: "Email",
      shopLabel: "Boutique en ligne",
      domainsLabel: "Services",
      legalLabel: "Mentions légales",
      privacy: "Politique de confidentialité",
      terms: "Conditions d’utilisation",
      switchLanguage: "Switch to English",
    },
    about: {
      philosophyTitle: "Comprendre avant de construire.",
      visionEyebrow: "NOTRE HISTOIRE & NOTRE MISSION",
      visionTitle: "Des solutions informatiques adaptées à vos besoins.",
      visionP1:
        "i-tech services SARL propose des solutions informatiques et numériques aux entreprises et aux particuliers au Cameroun.",
      visionP2:
        "Nous accompagnons les entreprises et les particuliers dans leur transformation numérique avec des services adaptés à leurs besoins spécifiques et à leur budget.",
      teamEyebrow: "NOTRE EXPERTISE TECHNIQUE",
      teamTitle: "Un accompagnement pour vos besoins informatiques.",
      teamHint: "Des services adaptés aux besoins et au budget de chacun.",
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
      successMsg: "Merci. Votre message a bien été reçu.",
      sendAnother: "Envoyer une autre demande",
    },
  },
};
