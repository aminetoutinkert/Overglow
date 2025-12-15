// Service categories with Moroccan market focus
export type ServiceCategory =
  | "web-development"
  | "digital-marketing"
  | "project-management"
  | "data-analytics"
  | "ai-solutions";

export interface ServiceFeature {
  icon: string;
  title: string;
  description: string;
  technicalDetails?: string[];
}

export interface ServiceCaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  location: string;
  challenge: string;
  solution: string[];
  results: string[];
  image: string;
  testimonial?: string;
}

export interface ServicePricingTier {
  name: string;
  price: number;
  currency: string;
  features: string[];
  bestFor: string;
  popular?: boolean;
}

export interface Service {
  id: string;
  category: ServiceCategory;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  features: ServiceFeature[];
  caseStudies: ServiceCaseStudy[];
  pricingTiers: ServicePricingTier[];
  technologies: string[];
  moroccanMarketFocus: boolean;
  deliveryTimeline: {
    minWeeks: number;
    maxWeeks: number;
    factors: string[];
  };
}

// Services data
export const servicesData: Record<ServiceCategory, Service> = {
  "web-development": {
    id: "web-dev",
    category: "web-development",
    name: "Développement Web sur Mesure",
    shortDescription: "Applications web modernes et performantes pour votre entreprise",
    detailedDescription: "Nous créons des solutions web sur mesure qui répondent aux besoins spécifiques de votre entreprise marocaine. De la conception à la livraison, nous combinons les meilleures pratiques de développement avec une compréhension approfondie du marché local.",
    features: [
      {
        icon: "💻",
        title: "Sites Web Responsifs",
        description: "Sites web adaptatifs qui fonctionnent parfaitement sur tous les appareils, du smartphone au bureau.",
        technicalDetails: [
          "Next.js 15 App Router avec Server Components",
          "Optimisation Core Web Vitals (LCP < 1.2s)",
          "Progressive Web App (PWA) capabilities",
          "100% mobile-first design approach",
        ],
      },
      {
        icon: "🛒",
        title: "E-commerce Solutions",
        description: "Plateformes de commerce électronique intégrant les méthodes de paiement locales marocaines.",
        technicalDetails: [
          "Intégration CMI et PayPlus (paiements locaux)",
          "Gestion de stock multi-entrepôts",
          "Multi-devises (MAD, EUR, USD)",
          "Système de livraison intelligent avec suivi GPS",
        ],
      },
      {
        icon: "📱",
        title: "Applications Mobiles",
        description: "Applications natives et hybrides pour iOS et Android avec une expérience utilisateur exceptionnelle.",
        technicalDetails: [
          "React Native avec Expo pour le développement rapide",
          "Intégration avec les services locaux (CMI, Marjane API, etc.)",
          "Push notifications personnalisées",
          "Offline-first architecture",
        ],
      },
    ],
    caseStudies: [
      {
        id: "souss-tourism",
        title: "Plateforme Touristique Souss-Massa",
        client: "Office Régional du Tourisme",
        industry: "Tourisme",
        location: "Agadir, Maroc",
        challenge: "Créer une plateforme unifiée pour promouvoir les attractions touristiques de la région Souss-Massa avec réservation en ligne.",
        solution: [
          "Développement d'une application web complète avec système de réservation",
          "Intégration des paiements locaux (CMI) et internationaux",
          "Système de gestion de contenu multilingue (Arabe, Français, Anglais)",
          "Tableau de bord analytique pour les partenaires touristiques",
        ],
        results: [
          "+250% d'augmentation des réservations en ligne",
          "40% de réduction des appels téléphoniques pour les réservations",
          "Taux de conversion de 15.8% sur les pages de destination",
          "Meilleure visibilité sur les moteurs de recherche locaux",
        ],
        image: "/hero.png",
        testimonial: "Cette plateforme a transformé notre manière de promouvoir la région. Les visiteurs peuvent désormais planifier leur voyage de A à Z en ligne.",
      },
      {
        id: "ecommerce-artisanat",
        title: "E-shop Artisanat Marocain",
        client: "Coopérative Artisanale Souss",
        industry: "E-commerce & Artisanat",
        location: "Taroudant, Maroc",
        challenge: "Vendre des produits artisanaux locaux à l'international avec une expérience utilisateur premium tout en gardant l'authenticité.",
        solution: [
          "Plateforme e-commerce multidevise et multilingue",
          "Design UI/UX inspiré de l'artisanat marocain",
          "Intégration logistique DHL et Fedex",
          "Système de gestion de stock synchronisé"
        ],
        results: [
          "+150% de ventes à l'export la première année",
          "Presence dans 12 nouveaux pays",
          "Panier moyen augmenté de 45%",
          "Réduction des retours produits de 30%"
        ],
        image: "/portfolio/artisanat.jpg",
        testimonial: "Notre coopérative a trouvé un nouveau souffle grâce à ce site. Nos artisans vendent maintenant directement à New York et Paris."
      },
      {
        id: "real-estate-portal",
        title: "Portail Immobilier Luxe",
        client: "Agadir Immo Prestige",
        industry: "Immobilier",
        location: "Taghazout Bay, Maroc",
        challenge: "Présenter des villas de luxe avec une qualité visuelle exceptionnelle et des visites virtuelles immersives.",
        solution: [
          "Site web haute performance avec chargement rapide d'images HD",
          "Intégration de visites virtuelles Matterport 3D",
          "Système de filtrage avancé par géolocalisation",
          "CRM intégré pour la gestion des leads"
        ],
        results: [
          "Vente de 5 villas de luxe le premier mois",
          "+200% de leads qualifiés générés",
          "Temps passé sur le site multiplié par 3",
          "Position #1 sur 'Villa Luxe Agadir'"
        ],
        image: "/portfolio/realestate.jpg",
        testimonial: "La qualité du site reflète parfaitement le standing de nos biens. Les visites virtuelles font toute la différence pour nos clients internationaux."
      },
    ],
    pricingTiers: [
      {
        name: "Startup",
        price: 35000,
        currency: "MAD",
        features: [
          "Site web jusqu'à 5 pages",
          "Design responsive mobile-first",
          "Formulaire de contact personnalisé",
          "Optimisation SEO de base",
          "Formation utilisateur (2 heures)",
        ],
        bestFor: "Petites entreprises et startups locales",
        popular: false,
      },
      {
        name: "Business",
        price: 85000,
        currency: "MAD",
        features: [
          "Site web jusqu'à 15 pages",
          "E-commerce avec 50 produits",
          "Paiements CMI/PayPlus intégrés",
          "Tableau de bord analytique",
          "SEO avancé et référencement local",
          "Maintenance mensuelle (5 heures)",
          "Formation complète (8 heures)",
        ],
        bestFor: "Entreprises moyennes et PME marocaines",
        popular: true,
      },
      {
        name: "Enterprise",
        price: 180000,
        currency: "MAD",
        features: [
          "Application web complète personnalisée",
          "E-commerce illimité avec gestion multi-boutiques",
          "Intégration API avec systèmes existants",
          "Développement mobile (iOS + Android)",
          "Sécurité avancée et conformité RGPD",
          "Support 24/7 avec temps de réponse de 2 heures",
          "Équipe dédiée (développeur, designer, chef de projet)",
          "Stratégie digitale complète (12 mois)",
        ],
        bestFor: "Grandes entreprises et groupes internationaux",
        popular: false,
      },
    ],
    technologies: [
      "Next.js 15",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Node.js",
      "Framer Motion",
      "Shadcn UI",
    ],
    moroccanMarketFocus: true,
    deliveryTimeline: {
      minWeeks: 4,
      maxWeeks: 16,
      factors: [
        "Complexité du projet",
        "Nombre de pages/sections",
        "Intégrations tierces nécessaires",
        "Contenu et traductions multilingues",
        "Tests et optimisation pour le marché marocain",
      ],
    },
  },
  "digital-marketing": {
    id: "digital-marketing",
    category: "digital-marketing",
    name: "Marketing Digital & Stratégie",
    shortDescription: "Stratégies marketing digitales pour développer votre présence en ligne",
    detailedDescription: "Nos stratégies de marketing digital sont spécialement conçues pour le marché marocain, combinant les meilleures pratiques internationales avec une compréhension approfondie des comportements locaux des consommateurs.",
    features: [
      {
        icon: "🔍",
        title: "SEO Local & International",
        description: "Optimisation pour les moteurs de recherche avec focus sur le marché marocain.",
        technicalDetails: [
          "Recherche de mots-clés spécifiques au Maroc",
          "Optimisation Google My Business pour Agadir",
          "Stratégie de backlinks locaux et internationaux",
          "SEO technique avancé pour Core Web Vitals",
        ],
      },
      {
        icon: "📱",
        title: "Publicité sur Réseaux Sociaux",
        description: "Campagnes ciblées sur Facebook, Instagram, LinkedIn adaptées au public marocain.",
        technicalDetails: [
          "Création de contenu culturellement pertinent",
          "Ciblage géographique précis (Agadir, Souss-Massa)",
          "Optimisation des coûts par conversion",
          "Reporting analytique quotidien",
        ],
      },
      {
        icon: "📊",
        title: "Analytics & Reporting",
        description: "Mesure précise du ROI avec des indicateurs de performance adaptés aux entreprises marocaines.",
        technicalDetails: [
          "Tableaux de bord personnalisés",
          "Suivi des conversions multi-canaux",
          "Attribution de valeur client à long terme",
          "Rapports mensuels détaillés en français/arabe",
        ],
      },
    ],
    caseStudies: [
      {
        id: "agadir-restaurants",
        title: "Réseau de Restaurants à Agadir",
        client: "Groupe Atlas Hospitality",
        industry: "Restauration",
        location: "Agadir, Maroc",
        challenge: "Augmenter la visibilité en ligne et les réservations pour un réseau de 5 restaurants à Agadir.",
        solution: [
          "Stratégie SEO locale pour chaque restaurant",
          "Campagnes Facebook/Instagram ciblant les touristes et locaux",
          "Système de réservation en ligne intégré",
          "Gestion de réputation en ligne multilingue",
        ],
        results: [
          "+320% d'augmentation des réservations en ligne",
          "45% de réduction des coûts publicitaires par client acquis",
          'Meilleur classement sur Google Maps pour "restaurants Agadir"',
          "Augmentation de 3.5x des interactions sur les réseaux sociaux",
        ],
        image: "/team.png",
        testimonial: "L'équipe Agadir Agency a transformé notre présence digitale. Les résultats dépassent nos attentes!",
      },
      {
        id: "school-enrollment",
        title: "Campagne Inscriptions",
        client: "Groupe Scolaire Excellence",
        industry: "Éducation",
        location: "Agadir, Maroc",
        challenge: "Augmenter le nombre d'inscriptions pour la rentrée scolaire dans un marché très concurrentiel.",
        solution: [
          "Stratégie de contenu éducatif sur Facebook & Instagram",
          "Campagnes Google Ads ciblées sur les parents",
          "Landing pages dédiées par niveau scolaire",
          "Automation marketing pour le suivi des leads"
        ],
        results: [
          "Inscriptions complètes 2 mois avant la rentrée",
          "Coût par lead divisé par 2",
          "Taux de conversion des visites de 8%",
          "ROI publicitaire de 450%"
        ],
        image: "/portfolio/school.jpg",
        testimonial: "Jamais nous n'avions rempli nos classes aussi tôt. La précision du ciblage a été remarquable."
      },
      {
        id: "hotel-resort-branding",
        title: "Rebranding Hôtelier",
        client: "Atlas Beach Resort",
        industry: "Hôtellerie",
        location: "Imsouane, Maroc",
        challenge: "Repositionner l'image de l'hôtel pour attirer une clientèle de surfeurs digitaux nomades.",
        solution: [
          "Refonte complète de l'identité visuelle sur les réseaux sociaux",
          "Campagne d'influence avec des surfeurs pro",
          "Contenu vidéo drone immersive",
          "Gestion de la réputation en ligne (TripAdvisor, Booking)"
        ],
        results: [
          "+40% de taux d'occupation en basse saison",
          "Communauté Instagram +15k abonnés réels",
          "Note moyenne passée de 3.8 à 4.7/5",
          "Partenariats avec 3 marques de surf internationales"
        ],
        image: "/portfolio/hotel.jpg",
        testimonial: "Agadir Agency a su capturer l'esprit de notre lieu. Nous attirons exactement la clientèle que nous souhaitions."
      },
    ],
    pricingTiers: [
      {
        name: "Essentiel",
        price: 8000,
        currency: "MAD",
        features: [
          "Audit SEO complet",
          "Stratégie de contenu (4 articles/mois)",
          "Gestion de base des réseaux sociaux",
          "Rapports mensuels simples",
        ],
        bestFor: "Petites entreprises débutant leur stratégie digitale",
        popular: false,
      },
      {
        name: "Performance",
        price: 25000,
        currency: "MAD",
        features: [
          "Stratégie SEO complète avec suivi mensuel",
          "Gestion avancée des réseaux sociaux (3 plateformes)",
          "Campagnes publicitaires Google Ads + Facebook/Instagram",
          "Création de contenu premium (8 articles + 4 vidéos/mois)",
          "Analytics avancé et tableaux de bord personnalisés",
          "Rapports détaillés hebdomadaires",
        ],
        bestFor: "Entreprises souhaitant développer leur présence digitale",
        popular: true,
      },
      {
        name: "Growth",
        price: 60000,
        currency: "MAD",
        features: [
          "Stratégie digitale complète sur tous les canaux",
          "Équipe dédiée (spécialiste SEO, community manager, créateur de contenu)",
          "Campagnes publicitaires avec budget personnalisé",
          "Création de contenu premium illimitée",
          "Automatisation marketing et email marketing",
          "Optimisation conversion A/B testing",
          "Stratégie d'influenceurs locaux et internationaux",
          "Reporting quotidien et réunions hebdomadaires",
        ],
        bestFor: "Grandes entreprises et marques cherchant une croissance accélérée",
        popular: false,
      },
    ],
    technologies: [
      "Google Analytics 4",
      "Google Search Console",
      "Meta Business Suite",
      "SEMrush",
      "Ahrefs",
      "Canva Pro",
      "Mailchimp",
      "HubSpot",
    ],
    moroccanMarketFocus: true,
    deliveryTimeline: {
      minWeeks: 2,
      maxWeeks: 12,
      factors: [
        "Objectifs marketing définis",
        "Budget publicitaire alloué",
        "Contenu existant à optimiser",
        "Concurrence sur le marché marocain",
        "Préparation des assets créatifs",
      ],
    },
  },
  "project-management": {
    id: "project-mgmt",
    category: "project-management",
    name: "Gestion de Projets Agile",
    shortDescription: "Méthodologies agiles et gestion de projet professionnelle",
    detailedDescription: "Nous gérons vos projets digitaux avec des méth odologies agiles éprouvées, garantissant livraison dans les délais, transparence totale et communication continue avec les parties prenantes marocaines.",
    features: [
      {
        icon: "📋",
        title: "Planification Stratégique",
        description: "Roadmaps détaillées et planification adaptée aux contraintes du marché marocain.",
        technicalDetails: [
          "Méthodologie Scrum / Kanban  adaptée",
          "Sprints de 2 semaines avec démonstrations",
          "Priorisation basée sur la valeur métier",
          "Gestion des risques proactive",
        ],
      },
      {
        icon: "👥",
        title: "Gestion d'Équipe",
        description: "Coordination optimale des équipes distribuées avec communication en français et arabe.",
        technicalDetails: [
          "Daily standups et réunions de synchronisation",
          "Outils collaboratifs (Jira, Trello, Notion)",
          "Reporting hebdomadaire aux stakeholders",
          "Documentation technique complète",
        ],
      },
      {
        icon: "📈",
        title: "Suivi & Reporting",
        description: "Tableaux de bord en temps réel pour suivre l'avancement et les KPIs du projet.",
        technicalDetails: [
          "Burndown charts et velocity tracking",
          "Rapports de performance détaillés",
          "Budget tracking et forecasting",
          "Analyse post-mortem et amélioration continue",
        ],
      },
    ],
    caseStudies: [
      {
        id: "banking-platform",
        title: "Plateforme Bancaire Mobile",
        client: "Banque Populaire du Sud",
        industry: "Services Financiers",
        location: "Agadir, Maroc",
        challenge: "Coordonner le développement d'une application bancaire mobile sécurisée avec des exigences réglementaires strictes et un délai de livraison serré.",
        solution: [
          "Mise en place d'une équipe Scrum avec sprints de 2 semaines",
          "Collaboration quotidienne avec les équipes de sécurité et conformité",
          "Documentation technique complète conforme aux normes bancaires",
          "Tests automatisés et audits de sécurité continus",
        ],
        results: [
          "Livraison dans les délais (16 semaines)",
          "0 incidents de sécurité majeurs",
          "95% de satisfaction des stakeholders",
          "30% de réduction des coûts vs estimation initiale",
        ],
        image: "/hero.png",
        testimonial: "La gestion de projet impeccable nous a permis de lancer l'application avec confiance. Chaque étape était transparente et bien communiquée.",
      },
      {
        id: "construction-project",
        title: "Complexe Résidentiel",
        client: "BatiSud Construction",
        industry: "Construction",
        location: "Marrakech, Maroc",
        challenge: "Reprendre en main un projet de construction de 50 villas en retard de 4 mois et dépassant le budget.",
        solution: [
          "Audit complet et restructuration du planning",
          "Mise en place de la méthode Lean Construction",
          "Renégociation avec les fournisseurs clés",
          "Tableau de bord de suivi quotidien sur chantier"
        ],
        results: [
          "Retard rattrapé en 3 mois",
          "Économie de 1.2M MAD sur les matériaux",
          "Coordination fluide entre 15 sous-traitants",
          "Livraison finale sans réserves majeures"
        ],
        image: "/portfolio/construction.jpg",
        testimonial: "Sans leur intervention, le projet aurait été un désastre financier. Ils ont apporté une rigueur et une clarté indispensables."
      },
      {
        id: "erp-migration",
        title: "Migration ERP Cloud",
        client: "Logistique du Sud",
        industry: "Logistique & Transport",
        location: "Zone Franche Agadir",
        challenge: "Migrer l'ensemble des opérations logistiques vers un nouvel ERP Cloud sans interrompre l'activité 24/7.",
        solution: [
          "Plan de migration en phases (Phased Rollout)",
          "Gestion du changement et formation de 200 employés",
          "Double-run strategy pour sécuriser les données",
          "Support utilisateurs renforcé pendant la transition"
        ],
        results: [
          "Migration réussie avec 0 heure d'arrêt opérationnel",
          "Adoption utilisateur de 98% après 1 mois",
          "Productivité administrative +30%",
          "Visibilité temps réel sur les stocks"
        ],
        image: "/portfolio/logistics.jpg",
        testimonial: "Une transition en douceur pour un changement aussi majeur. L'équipe a su gérer les aspects techniques et humains."
      },
    ],
    pricingTiers: [
      {
        name: "Projet Court",
        price: 15000,
        currency: "MAD",
        features: [
          "Gestion jusqu'à 3 mois",
          "1 chef de projet dédié",
          "Réunions weekly avec reporting",
          "Outils de collaboration (Jira/Trello)",
          "Documentation de clôture",
        ],
        bestFor: "Petits projets avec scope bien défini",
        popular: false,
      },
      {
        name: "Projet Moyen",
        price: 45000,
        currency: "MAD",
        features: [
          "Gestion jusqu'à 6 mois",
          "Chef de projet senior + Scrum Master",
          "Réunions daily + weekly reporting",
          "Suite complète d'outils agiles",
          "Risk management proactif",
          "Formation équipe aux méthodologies agiles",
          "Documentation technique complète",
        ],
        bestFor: "Projets de transformation digitale",
        popular: true,
      },
      {
        name: "Programme Enterprise",
        price: 120000,
        currency: "MAD",
        features: [
          "Gestion de programmes multi-projets (12+ mois)",
          "PMO complet (Project Management Office)",
          "Équipe dédiée (PM, SM, Business Analyst)",
          "Tableau de bord exécutif personnalisé",
          "Change management et formation",
          "Support 24/7 avec escalation rapide",
          "Audits agiles et amélioration continue",
          "Intégration avec systèmes existants",
        ],
        bestFor: "Grandes organisations et transformations complexes",
        popular: false,
      },
    ],
    technologies: [
      "Jira",
      "Confluence",
      "Trello",
      "Notion",
      "Miro",
      "Slack",
      "Microsoft Project",
      "Git/GitHub",
    ],
    moroccanMarketFocus: true,
    deliveryTimeline: {
      minWeeks: 4,
      maxWeeks: 52,
      factors: [
        "Taille et complexité du projet",
        "Nombre de stakeholders impliqués",
        "Dépendances avec systèmes existants",
        "Disponibilité des ressources",
        "Exigences de conformité et sécurité",
      ],
    },
  },
  "data-analytics": {
    id: "data-analytics",
    category: "data-analytics",
    name: "Analytics & Business Intelligence",
    shortDescription: "Transformez vos données en insights actionnables",
    detailedDescription: "Nous aidons les entreprises marocaines à exploiter leurs données pour prendre des décisions éclairées. De la collecte à la visualisation, nous créons des solutions analytiques sur mesure adaptées à votre contexte métier.",
    features: [
      {
        icon: "📊",
        title: "Tableaux de Bord Intelligents",
        description: "Dashboards interactifs pour visualiser vos KPIs en temps réel.",
        technicalDetails: [
          "Power BI / Tableau / Looker Studio",
          "Visualisations personnalisées",
          "Refresh automatique des données",
          "Mobile-responsive dashboards",
        ],
      },
      {
        icon: "🔍",
        title: "Analyse Prédictive",
        description: "Modèles de machine learning pour anticiper les tendances et comportements.",
        technicalDetails: [
          "Python (scikit-learn, TensorFlow)",
          "Forecasting et time series analysis",
          "Customer segmentation et clustering",
          "Churn prediction et lifetime value",
        ],
      },
      {
        icon: "💾",
        title: "Data Warehouse & ETL",
        description: "Infrastructure de données centralisée pour tous vos besoins analytiques.",
        technicalDetails: [
          "Data pipelines automatisés",
          "Intégration multi-sources (CRM, ERP, Web)",
          "Data cleaning et transformation",
          "Historique complet avec versioning",
        ],
      },
    ],
    caseStudies: [
      {
        id: "retail-analytics",
        title: "Solution BI pour Chaîne de Retail",
        client: "Marjane Marché Agadir",
        industry: "Commerce de Détail",
        location: "Agadir, Maroc",
        challenge: "Centraliser les données de vente de 12 magasins et créer un système de reporting unifié pour optimiser les stocks et la stratégie commerciale.",
        solution: [
          "Mise en place d'un data warehouse centralisé",
          "Pipelines ETL automatisés pour ingestion quotidienne",
          "Dashboards Power BI pour chaque niveau managérial",
          "Modèles prédictifs pour la gestion des stocks",
        ],
        results: [
          "Réduction de 35% du stock mort",
          "+22% d'augmentation des marges grâce à l'optimisation",
          "Temps de reporting réduit de 15 heures à 1 heure/semaine",
          "ROI de 340% la première année",
        ],
        image: "/team.png",
        testimonial: "Grâce aux insights fournis, nous prenons maintenant des décisions basées sur des données réelles, pas sur des intuitions.",
      },
      {
        id: "agri-yield-optimization",
        title: "Optimisation de Rendement Agricole",
        client: "Souss Agri Export",
        industry: "Agriculture",
        location: "Chtouka Ait Baha, Maroc",
        challenge: "Optimiser l'utilisation de l'eau et des intrants pour maximiser le rendement des cultures de tomates sous serre.",
        solution: [
          "Analyse des données historiques de 5 années de récolte",
          "Corrélation avec les données météo et irrigation",
          "Développement d'un modèle prédictif de rendement",
          "Tableau de bord pour les responsables de ferme"
        ],
        results: [
          "Économie d'eau de 20% par tonne produite",
          "Augmentation du rendement exportable de 12%",
          "Précision des prévisions de récolte de 90%",
          "Réduction des déchets de 15%"
        ],
        image: "/portfolio/agri.jpg",
        testimonial: "L'analyse des données a révélé des modèles que nos agronomes soupçonnaient mais ne pouvaient pas quantifier. Un vrai avantage compétitif."
      },
      {
        id: "transport-route-optimization",
        title: "Optimisation de Tournées",
        client: "TransSud Distribution",
        industry: "Logistique",
        location: "Grand Sud Maroc",
        challenge: "Réduire les coûts de carburant et optimiser les temps de livraison pour une flotte de 50 camions.",
        solution: [
          "Analyse géospatiale des points de livraison",
          "Algorithme d'optimisation de tournées dynamique",
          "Dashboard de suivi de flotte en temps réel",
          "Analyse de rentabilité par client/trajet"
        ],
        results: [
          "Réduction kilométrage total de 18%",
          "Économie de carburant de 15,000 MAD/mois",
          "Taux de livraison à l'heure passé de 82% à 96%",
          "Meilleure utilisation de la capacité des véhicules"
        ],
        image: "/portfolio/trucks.jpg",
        testimonial: "Nous avons rentabilisé l'investissement en moins de 3 mois simplement sur les économies de carburant."
      },
    ],
    pricingTiers: [
      {
        name: "Starter Analytics",
        price: 25000,
        currency: "MAD",
        features: [
          "Dashboard Power BI/Tableau (jusqu'à 5 vues)",
          "Connexion à 2 sources de données",
          "Refresh quotidien automatique",
          "Formation utilisateurs (4 heures)",
          "Support mensuel (5 heures)",
        ],
        bestFor: "PME souhaitant démarrer avec la BI",
        popular: false,
      },
      {
        name: "Business Intelligence",
        price: 65000,
        currency: "MAD",
        features: [
          "Suite complète de dashboards (15+ vues)",
          "Data warehouse personnalisé",
          "ETL automatisé multi-sources (5+ sources)",
          "Analyses prédictives de base",
          "Rapports automatisés par email",
          "Formation avancée (12 heures)",
          "Support prioritaire (15 heures/mois)",
        ],
        bestFor: "Entreprises moyennes cherchant à optimiser leurs opérations",
        popular: true,
      },
      {
        name: "Enterprise Analytics",
        price: 150000,
        currency: "MAD",
        features: [
          "Plateforme analytics complète personnalisée",
          "Data warehouse enterprise avec historique illimité",
          "Machine learning et IA (prédictions avancées)",
          "API d'intégration pour systèmes tiers",
          "Real-time analytics et alerting",
          "Équipe dédiée (Data Engineer + Data Analyst)",
          "Gouvernance des données et sécurité avancée",
          "Support 24/7 avec SLA garanti",
        ],
        bestFor: "Grandes entreprises et groupes avec besoins analytics complexes",
        popular: false,
      },
    ],
    technologies: [
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Python",
      "SQL/PostgreSQL",
      "Apache Airflow",
      "dbt",
      "Snowflake",
    ],
    moroccanMarketFocus: true,
    deliveryTimeline: {
      minWeeks: 3,
      maxWeeks: 20,
      factors: [
        "Nombre de sources de données",
        "Complexité des transformations ETL",
        "Volume de données historiques",
        "Niveau de personnalisation des dashboards",
        "Formation des équipes internes",
      ],
    },
  },
  "ai-solutions": {
    id: "ai-solutions",
    category: "ai-solutions",
    name: "Intelligence Artificielle & Automation",
    shortDescription: "Solutions IA pour automatiser et optimiser vos processus",
    detailedDescription: "Nous développons des solutions d'intelligence artificielle personnalisées pour automatiser vos processus, améliorer l'expérience client et créer de la valeur à partir de vos données. Solutions adaptées au contexte marocain avec support multilingue (Arabe, Français, Anglais).",
    features: [
      {
        icon: "🤖",
        title: "Chatbots Intelligents",
        description: "Assistants conversationnels avec IA pour améliorer le support client 24/7.",
        technicalDetails: [
          "Natural Language Processing (NLP) multilingue",
          "Intégration WhatsApp Business / Facebook Messenger",
          "Learning continu à partir des conversations",
          "Escalation automatique vers agents humains",
        ],
      },
      {
        icon: "🔮",
        title: "Vision par Ordinateur",
        description: "Reconnaissance d'images et analyse visuelle automatisée.",
        technicalDetails: [
          "Détection et classification d'objets",
          "OCR pour extraction de texte (documents, factures)",
          "Quality control automatisé",
          "Face recognition avec privacy compliance",
        ],
      },
      {
        icon: "⚡",
        title: "Automatisation Intelligente",
        description: "RPA et workflows intelligents pour éliminer les tâches répétitives.",
        technicalDetails: [
          "Automatisation de processus métier (RPA)",
          "Workflow orchestration",
          "Document processing automatisé",
          "Integration avec systèmes existants (ERP, CRM)",
        ],
      },
    ],
    caseStudies: [
      {
        id: "insurance-chatbot",
        title: "Chatbot IA pour Assurance",
        client: "Wafa Assurance Agadir",
        industry: "Assurance",
        location: "Agadir, Maroc",
        challenge: "Réduire le temps de traitement des demandes de devis et améliorer la satisfaction client avec un support disponible 24/7 en arabe et français.",
        solution: [
          "Développement d'un chatbot intelligent multilingue (AR/FR)",
          "Intégration avec le système de devis existant",
          "Training sur 10,000+ conversations clients historiques",
          "Interface WhatsApp Business pour accessibilité maximale",
        ],
        results: [
          "85% des demandes traitées automatiquement",
          "Temps de réponse réduit de 24h à 2 minutes",
          "+60% de satisfaction client",
          "Économie de 4 FTE (équivalent temps plein) en support",
        ],
        image: "/hero.png",
        testimonial: "Le chatbot IA a transformé notre service client. Nos clients obtiennent des réponses instantanées, même à 2h du matin.",
      },
      {
        id: "fish-quality-control",
        title: "Contrôle Qualité Automatisé",
        client: "Atlantique Pêche Industrie",
        industry: "Agroalimentaire",
        location: "Port d'Agadir, Maroc",
        challenge: "Automatiser le tri et le contrôle qualité des sardines à haute vitesse pour l'exportation.",
        solution: [
          "Système de vision par ordinateur sur ligne de production",
          "Classification par taille et détection de défauts en temps réel",
          "Tri mécanique piloté par IA",
          "Reporting de production automatisé"
        ],
        results: [
          "Vitesse de tri augmentée de 300%",
          "Précision de détection des défauts de 99.5%",
          "Réduction de la pénibilité pour les ouvriers",
          "Traçabilité totale de la production"
        ],
        image: "/portfolio/fish.jpg",
        testimonial: "La technologie nous a permis d'augmenter nos volumes d'exportation sans compromettre la qualité premium de nos produits."
      },
      {
        id: "legal-doc-analysis",
        title: "Analyse Juridique IA",
        client: "Cabinet Avocats Bennani",
        industry: "Juridique",
        location: "Casablanca & Agadir",
        challenge: "Accélérer la revue de contrats immobiliers bilingues (Arabe/Français) pour faire face à la demande croissante.",
        solution: [
          "Moteur NLP spécialisé en terminologie juridique marocaine",
          "Extraction automatique des clauses clés et risques",
          "Résumé automatique de documents longs",
          "Classification automatique des dossiers"
        ],
        results: [
          "Temps de revue réduit de 4h à 30min par dossier",
          "Détection des clauses à risque à 100%",
          "Capacité de traitement du cabinet doublée",
          "Base de connaissances juridique digitalisée"
        ],
        image: "/portfolio/legal.jpg",
        testimonial: "L'IA ne remplace pas nos avocats, elle leur donne des super-pouvoirs pour se concentrer sur le conseil stratégique."
      },
    ],
    pricingTiers: [
      {
        name: "IA Essentials",
        price: 40000,
        currency: "MAD",
        features: [
          "Chatbot basique (1 langue)",
          "Training sur vos données",
          "Intégration website/WhatsApp",
          "Dashboard analytique",
          "Maintenance 3 mois",
        ],
        bestFor: "PME souhaitant automatiser le support client",
        popular: false,
      },
      {
        name: "IA Business",
        price: 95000,
        currency: "MAD",
        features: [
          "Chatbot avancé multilingue (AR/FR/EN)",
          "NLP personnalisé pour votre domaine",
          "Intégrations multiples (WhatsApp, FB, Web)",
          "API pour systèmes existants",
          "Learning continu et optimisation",
          "Analytics et A/B testing",
          "Support et maintenance 12 mois",
        ],
        bestFor: "Entreprises cherchant une solution IA complète",
        popular: true,
      },
      {
        name: "IA Enterprise",
        price: 250000,
        currency: "MAD",
        features: [
          "Solution IA sur mesure (chatbot + vision + automation)",
          "Models de ML personnalisés",
          "Infrastructure cloud scalable",
          "API complète pour intégrations",
          "Équipe dédiée (ML Engineer + Data Scientist)",
          "Training et fine-tuning continus",
          "SLA avec garantie uptime 99.9%",
          "Support 24/7 et hotline prioritaire",
        ],
        bestFor: "Grandes organisations avec besoins IA complexes",
        popular: false,
      },
    ],
    technologies: [
      "OpenAI GPT-4",
      "Python",
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "LangChain",
      "FastAPI",
      "Docker",
    ],
    moroccanMarketFocus: true,
    deliveryTimeline: {
      minWeeks: 6,
      maxWeeks: 24,
      factors: [
        "Complexité du problème IA",
        "Volume de données d'entrainement",
        "Nombre de langues supportées",
        "Intégrations avec systèmes existants",
        "Exigences de performance et précision",
      ],
    },
  },
};

// Helper to get service by category
export function getServiceByCategory(category: ServiceCategory): Service | undefined {
  return servicesData[category];
}

// Helper to get all services
export function getAllServices(): Service[] {
  return Object.values(servicesData);
}

// Helper to search services
export function searchServices(query: string): Service[] {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return getAllServices();

  return getAllServices().filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm) ||
      service.shortDescription.toLowerCase().includes(searchTerm) ||
      service.detailedDescription.toLowerCase().includes(searchTerm) ||
      service.features.some(
        (feature) =>
          feature.title.toLowerCase().includes(searchTerm) ||
          feature.description.toLowerCase().includes(searchTerm)
      ) ||
      service.caseStudies.some(
        (study) =>
          study.title.toLowerCase().includes(searchTerm) ||
          study.client.toLowerCase().includes(searchTerm) ||
          study.industry.toLowerCase().includes(searchTerm)
      )
  );
}
