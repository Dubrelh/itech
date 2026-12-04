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
    heroEyebrow: string;
    heroH1Pre: string;
    heroH1Accent: string;
    heroH1Post: string;
    heroSub: string;
    ctaWorks: string;
    marqueeItems: string[];
    worksIdx: string;
    worksTitle: string;
    worksDesc: string;
    servicesIdx: string;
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
    statsIdx: string;
    statYears: string;
    statProjects: string;
    statClients: string;
    ctaIdx: string;
    ctaHeadline: string;
    ctaSub: string;
  };
  works: {
    eyebrow: string;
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
    eyebrow: string;
    title: string;
    sub: string;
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
      domainAIdx: string;
      domainATitle: string;
      domainASub: string;
      domainBIdx: string;
      domainBTitle: string;
      domainBSub: string;
      domainCIdx: string;
      domainCTitle: string;
      domainCSub: string;
      domainDIdx: string;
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
    eyebrow: string;
    title: string;
    sub: string;
    nextIdx: string;
    nextHeadline: string;
  };
  about: {
    eyebrow: string;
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
    values: { num: string; title: string; desc: string }[];
    approachEyebrow: string;
    approachTitle: string;
    steps: { num: string; title: string; desc: string }[];
    locationEyebrow: string;
    locationTitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    emailLabel: string;
    openContact: string;
    mapLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    doualaLabel: string;
    doualaStreet: string;
    doualaCity: string;
    yaoundeLabel: string;
    yaoundeStreet: string;
    yaoundeCity: string;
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
    slaLabel: string;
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
      heroEyebrow: "00 — I-TECH SERVICES SARL · DOUALA & YAOUNDÉ",
      heroH1Pre: "We build the ",
      heroH1Accent: "digital",
      heroH1Post: " backbone of your business.",
      heroSub:
        "Cameroonian technology partner engineering resilient IT infrastructure, custom web platforms, digital presence, and enduring brand identities for ambitious enterprises.",
      ctaWorks: "See our works",
      marqueeItems: ["Infrastructure", "Software", "Digital Presence", "Brand"],
      worksIdx: "01 — FEATURED WORKS",
      worksTitle: "Selected impact across Cameroon.",
      worksDesc: "Hover a project to preview its architecture, or open the full case study.",
      servicesIdx: "02 — SERVICES",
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
      statsIdx: "03 — TRACK RECORD",
      statYears: "Years of engineering excellence in Central Africa",
      statProjects: "Infrastructure, software & brand projects delivered",
      statClients: "Enterprise & institutional clients across CEMAC",
      ctaIdx: "04 — START A PROJECT",
      ctaHeadline: "Let’s engineer your next milestone.",
      ctaSub:
        "From fiber backbones in Douala to custom web platforms—speak directly with our lead architects.",
    },
    works: {
      eyebrow: "01 — OUR WORKS · 2021–2026",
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
      challengeLabel: "01 — CHALLENGE",
      solutionLabel: "02 — SOLUTION",
      resultLabel: "03 — RESULT",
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
      eyebrow: "03 — SERVICES · 4 DOMAINS",
      title: "Four specialized practices, one standard.",
      sub: "Subscribe to an ongoing SLA or request a tailored deployment across any of our 20 capabilities.",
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
        domainAIdx: "01 — DOMAIN A",
        domainATitle: "IT Infrastructure & Security",
        domainASub:
          "Digital performance relies on rock-solid physical infrastructure. Our engineers design, deploy, and secure your networks, hardware, and facilities across Cameroon.",
        domainBIdx: "02 — DOMAIN B",
        domainBTitle: "Software & Web Engineering",
        domainBSub:
          "We craft bespoke web platforms and enterprise software engineered for speed, security, and technical SEO from first spec to continuous maintenance.",
        domainCIdx: "03 — DOMAIN C",
        domainCTitle: "Digital Presence",
        domainCSub:
          "Your expertise deserves an engaged audience. Our team orchestrates social channels, bilingual editorial content, and daily community care.",
        domainDIdx: "04 — DOMAIN D",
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
      eyebrow: "02 — CLIENTS & PARTNERS",
      title: "Trusted by organizations shaping Central Africa.",
      sub: "Long-term infrastructure, software, and brand partnerships across Cameroon and the CEMAC region.",
      nextIdx: "03 — NEXT PARTNER",
      nextHeadline: "Your company could be next",
    },
    about: {
      eyebrow: "04 — ABOUT I-TECH · PHILOSOPHY",
      philosophyTitle: "Technology should be quiet, dependable, and built to outlast trends.",
      visionEyebrow: "OUR VISION",
      visionTitle: "Setting the benchmark for African tech excellence.",
      visionP1:
        "Founded in Cameroon, i-tech services SARL bridges physical infrastructure and digital craftsmanship. We believe organizations in Central Africa deserve the exact same engineering rigor, uptime, and design clarity found anywhere in the world.",
      visionP2:
        "By uniting network engineers, full-stack developers, digital strategists, and brand designers under one roof in Douala and Yaoundé, we eliminate the friction between hardware, software, and market perception.",
      teamEyebrow: "LEADERSHIP & SPECIALISTS",
      teamTitle: "The engineers & directors behind every delivery.",
      teamHint: "Hover any portrait to reveal full color.",
      valuesEyebrow: "CORE VALUES",
      valuesTitle: "What we never compromise on.",
      values: [
        {
          num: "01",
          title: "Reliability",
          desc: "Redundant architectures and honest SLAs built for real-world operating conditions.",
        },
        {
          num: "02",
          title: "Clarity",
          desc: "Transparent roadmaps, clean interfaces, and zero technical jargon.",
        },
        {
          num: "03",
          title: "Local Mastery",
          desc: "On-the-ground engineers in Douala and Yaoundé ready within hours.",
        },
        {
          num: "04",
          title: "Long-Term Craft",
          desc: "Maintainable codebases, documented cabling, and timeless visual systems.",
        },
      ],
      approachEyebrow: "METHODOLOGY",
      approachTitle: "Our approach in 4 steps.",
      steps: [
        {
          num: "STEP 01",
          title: "Audit & Discovery",
          desc: "Site surveys, network diagnostics, stakeholder interviews, and scope definition.",
        },
        {
          num: "STEP 02",
          title: "Architecture & Design",
          desc: "Network topologies, software wireframes, or brand identity concepts validated together.",
        },
        {
          num: "STEP 03",
          title: "Engineering & Deployment",
          desc: "Precision installation, clean full-stack builds, and rigorous QA stress testing.",
        },
        {
          num: "STEP 04",
          title: "SLA & Continuous Growth",
          desc: "24/7 monitoring, preventive hardware maintenance, SEO iteration, and community care.",
        },
      ],
      locationEyebrow: "CONTACT & LOCATION",
      locationTitle: "Visit our Douala headquarters.",
      addressLabel: "ADDRESS",
      addressValue: "Immeuble CAMCCUL, Rue Pau, Akwa — Douala, Cameroon",
      phoneLabel: "PHONE",
      emailLabel: "EMAIL",
      openContact: "Open Contact page",
      mapLabel: "4.0453° N, 9.7041° E · RUE PAU, AKWA — DOUALA",
    },
    contact: {
      eyebrow: "05 — CONTACT · I-TECH SERVICES SARL",
      title: "Let’s talk.",
      sub: "Tell us about your infrastructure, software platform, digital presence, or brand goals. Our lead architects reply within 24 business hours.",
      doualaLabel: "DOUALA HQ",
      doualaStreet: "Immeuble CAMCCUL, Rue Pau, Akwa",
      doualaCity: "Douala, Cameroon",
      yaoundeLabel: "YAOUNDÉ OFFICE",
      yaoundeStreet: "Quartier Bastos",
      yaoundeCity: "Yaoundé, Cameroon",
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
      supportBadge: "EN / FR SUPPORT",
      submitBtn: "Send inquiry",
      successTag: "MESSAGE RECEIVED",
      successMsg: "Thank you. An i-tech lead architect will contact you within 24 business hours.",
      sendAnother: "Send another inquiry",
      hoursLabel: "OPENING HOURS",
      monFri: "Mon – Fri",
      saturday: "Saturday",
      slaLabel: "SLA Emergency",
      socialLabel: "SOCIAL & CHANNELS",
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
      heroEyebrow: "00 — I-TECH SERVICES SARL · DOUALA & YAOUNDÉ",
      heroH1Pre: "Nous bâtissons l’épine ",
      heroH1Accent: "digitale",
      heroH1Post: " de votre entreprise.",
      heroSub:
        "Partenaire technologique camerounais concevant des infrastructures IT résilientes, des plateformes web sur mesure, votre présence digitale et votre identité de marque.",
      ctaWorks: "Voir nos projets",
      marqueeItems: ["Infrastructure", "Logiciel", "Présence Digitale", "Marque"],
      worksIdx: "01 — PROJETS PHARES",
      worksTitle: "Réalisations choisies au Cameroun.",
      worksDesc: "Survolez un projet pour prévisualiser son architecture ou ouvrir l’étude de cas.",
      servicesIdx: "02 — SERVICES",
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
      statsIdx: "03 — RÉSULTATS",
      statYears: "Années d’excellence technologique en Afrique Centrale",
      statProjects: "Projets d’infrastructure, logiciels et marque livrés",
      statClients: "Entreprises et institutions accompagnées en zone CEMAC",
      ctaIdx: "04 — DÉMARRER UN PROJET",
      ctaHeadline: "Construisons votre prochaine étape.",
      ctaSub:
        "Des dorsales fibre à Douala aux plateformes web sur mesure—échangez avec nos architectes.",
    },
    works: {
      eyebrow: "01 — NOS PROJETS · 2021–2026",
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
      challengeLabel: "01 — DÉFI",
      solutionLabel: "02 — SOLUTION",
      resultLabel: "03 — RÉSULTAT",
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
      eyebrow: "03 — SERVICES · 4 DOMAINES",
      title: "Quatre expertises spécialisées, un seul standard.",
      sub: "Souscrivez à un SLA continu ou demandez un déploiement sur mesure parmi nos 20 prestations.",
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
        domainAIdx: "01 — DOMAINE A",
        domainATitle: "Infrastructure IT & Sécurité",
        domainASub:
          "Au cœur de notre approche, la performance numérique repose sur une infrastructure physique irréprochable. Nos ingénieurs conçoivent, déploient et sécurisent vos réseaux, équipements et sites professionnels à travers tout le Cameroun.",
        domainBIdx: "02 — DOMAINE B",
        domainBTitle: "Génie Logiciel & Web",
        domainBSub:
          "Nous bâtissons des plateformes web et applicatives sur mesure, pensées pour la rapidité, la sécurité et le référencement naturel. De l'analyse des besoins à la maintenance continue, chaque ligne de code sert vos objectifs métiers.",
        domainCIdx: "03 — DOMAINE C",
        domainCTitle: "Présence Digitale",
        domainCSub:
          "Votre expertise mérite une audience engagée. Notre équipe orchestre vos réseaux sociaux, produit des contenus éditoriaux bilingues et anime vos communautés pour transformer la visibilité en confiance durable.",
        domainDIdx: "04 — DOMAINE D",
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
      eyebrow: "02 — CLIENTS & PARTENAIRES",
      title: "La confiance d’organisations qui transforment l’Afrique Centrale.",
      sub: "Partenariats durables en infrastructure, génie logiciel et image de marque au Cameroun et en zone CEMAC.",
      nextIdx: "03 — PROCHAIN PARTENAIRE",
      nextHeadline: "Votre entreprise pourrait être la prochaine",
    },
    about: {
      eyebrow: "04 — À PROPOS D'I-TECH · PHILOSOPHIE",
      philosophyTitle:
        "La technologie doit être silencieuse, fiable et conçue pour durer au-delà des modes.",
      visionEyebrow: "NOTRE VISION",
      visionTitle: "Établir la référence de l’excellence technologique africaine.",
      visionP1:
        "Fondée au Cameroun, i-tech services SARL relie l’infrastructure physique et l’artisanat numérique. Nous sommes convaincus que les organisations d’Afrique Centrale méritent la même rigueur d’ingénierie, de disponibilité et de clarté que partout dans le monde.",
      visionP2:
        "En réunissant ingénieurs réseau, développeurs full-stack, stratèges digitaux et designers de marque sous un même toit à Douala et Yaoundé, nous éliminons toute friction entre matériel, logiciel et perception client.",
      teamEyebrow: "DIRECTION & SPÉCIALISTES",
      teamTitle: "Les ingénieurs et directeurs derrière chaque livraison.",
      teamHint: "Survolez un portrait pour révéler la couleur.",
      valuesEyebrow: "VALEURS FONDAMENTALES",
      valuesTitle: "Ce sur quoi nous ne transigeons jamais.",
      values: [
        {
          num: "01",
          title: "Fiabilité",
          desc: "Architectures redondantes et SLA honnêtes pensés pour les conditions réelles du terrain.",
        },
        {
          num: "02",
          title: "Clarté",
          desc: "Feuilles de route transparentes, interfaces nettes et zéro jargon inutile.",
        },
        {
          num: "03",
          title: "Maîtrise Locale",
          desc: "Ingénieurs présents à Douala et Yaoundé capables d’intervenir en quelques heures.",
        },
        {
          num: "04",
          title: "Exigence Durable",
          desc: "Code maintenable, câblage documenté et systèmes visuels intemporels.",
        },
      ],
      approachEyebrow: "MÉTHODOLOGIE",
      approachTitle: "Notre approche en 4 étapes.",
      steps: [
        {
          num: "ÉTAPE 01",
          title: "Audit & Découverte",
          desc: "Visites sur site, diagnostics réseau, entretiens métier et cadrage précis.",
        },
        {
          num: "ÉTAPE 02",
          title: "Architecture & Design",
          desc: "Topologies réseau, maquettes applicatives ou concepts identitaires validés ensemble.",
        },
        {
          num: "ÉTAPE 03",
          title: "Ingénierie & Déploiement",
          desc: "Installation de précision, développement full-stack propre et tests de charge rigoureux.",
        },
        {
          num: "ÉTAPE 04",
          title: "SLA & Croissance Continue",
          desc: "Supervision 24/7, maintenance préventive matériel, optimisation SEO et suivi social.",
        },
      ],
      locationEyebrow: "CONTACT & LOCALISATION",
      locationTitle: "Visitez notre siège à Douala.",
      addressLabel: "ADRESSE",
      addressValue: "Immeuble CAMCCUL, Rue Pau, Akwa — Douala, Cameroun",
      phoneLabel: "TÉLÉPHONE",
      emailLabel: "EMAIL",
      openContact: "Ouvrir la page Contact",
      mapLabel: "4.0453° N, 9.7041° E · RUE PAU, AKWA — DOUALA",
    },
    contact: {
      eyebrow: "05 — CONTACT · I-TECH SERVICES SARL",
      title: "Parlons-en.",
      sub: "Décrivez-nous vos besoins en infrastructure, plateforme web, présence digitale ou identité de marque. Nos architectes répondent sous 24 heures ouvrées.",
      doualaLabel: "SIÈGE DOUALA",
      doualaStreet: "Immeuble CAMCCUL, Rue Pau, Akwa",
      doualaCity: "Douala, Cameroun",
      yaoundeLabel: "BUREAU YAOUNDÉ",
      yaoundeStreet: "Quartier Bastos",
      yaoundeCity: "Yaoundé, Cameroun",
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
      supportBadge: "SUPPORT EN / FR",
      submitBtn: "Envoyer la demande",
      successTag: "MESSAGE REÇU",
      successMsg: "Merci. Un architecte principal i-tech vous contactera sous 24 heures ouvrées.",
      sendAnother: "Envoyer une autre demande",
      hoursLabel: "HORAIRES D'OUVERTURE",
      monFri: "Lun – Ven",
      saturday: "Samedi",
      slaLabel: "Urgence SLA",
      socialLabel: "RÉSEAUX & CANAUX",
    },
  },
};
