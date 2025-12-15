export type ProjectIndustry =
  | "tourism"
  | "e-commerce"
  | "fishing"
  | "agriculture"
  | "finance"
  | "real-estate"
  | "education"
  | "healthcare"
  | "other";
export type ProjectLocation =
  | "agadir"
  | "marrakech"
  | "casablanca"
  | "rabat"
  | "dakhla"
  | "oujda"
  | "tangier"
  | "marrakech"
  | "other";
export type ProjectService =
  | "web-development"
  | "digital-marketing"
  | "seo"
  | "ui-ux-design"
  | "project-management"
  | "data-analytics"
  | "mobile-app";

export interface ProjectMetric {
  label: {
    en: string;
    fr: string;
    ar: string;
  };
  value: string | number;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}

export interface ClientTestimonial {
  name: string;
  position: string;
  company: string;
  avatar?: string;
  quote: {
    en: string;
    fr: string;
    ar: string;
  };
  rating: number;
  date: string;
}

export interface ProjectTimeline {
  phase: {
    en: string;
    fr: string;
    ar: string;
  };
  startDate: string;
  endDate: string;
  duration: string;
  description: {
    en: string;
    fr: string;
    ar: string;
  };
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: {
    en: string;
    fr: string;
    ar: string;
  };
  subtitle: {
    en: string;
    fr: string;
    ar: string;
  };
  overview: {
    en: string;
    fr: string;
    ar: string;
  };
  industry: ProjectIndustry;
  location: ProjectLocation;
  services: ProjectService[];
  client: {
    name: string;
    logo?: string;
    website?: string;
    description: {
      en: string;
      fr: string;
      ar: string;
    };
  };
  budget: {
    amount: number;
    currency: string;
  };
  timeline: {
    startDate: string;
    endDate: string;
    duration: string;
  };
  phases: ProjectTimeline[];
  challenge: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  solution: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  technologies: string[];
  team: {
    role: string;
    name: string;
    avatar?: string;
  }[];
  metrics: ProjectMetric[];
  testimonials: ClientTestimonial[];
  media: {
    hero: string;
    gallery: string[];
    video?: string;
    beforeAfter?: {
      before: string;
      after: string;
    };
  };
  keyInsights: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  seo: {
    keywords: string[];
    description: {
      en: string;
      fr: string;
      ar: string;
    };
    structuredData: Record<string, any>;
  };
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
}

// Sample data structure
export const portfolioData: CaseStudy[] = [
  {
    id: "souss-massa-tourism",
    slug: "souss-massa-tourism-platform",
    title: {
      en: "Souss-Massa Tourism Platform",
      fr: "Plateforme Touristique Souss-Massa",
      ar: "منصة السياحة سوس ماسة",
    },
    subtitle: {
      en: "Comprehensive tourism platform for the Souss-Massa region",
      fr: "Plateforme touristique complète pour la région Souss-Massa",
      ar: "منصة سياحية شاملة لمنطقة سوس ماسة",
    },
    overview: {
      en: "A digital ecosystem connecting tourists with local experiences, accommodations, and services across the Souss-Massa region, featuring real-time availability, multi-language support, and integrated booking system.",
      fr: "Un écosystème numérique connectant les touristes avec des expériences locales, des hébergements et des services dans la région Souss-Massa, avec disponibilité en temps réel, support multilingue et système de réservation intégré.",
      ar: "نظام بيئي رقمي يربط السياح بالتجارب المحلية والإقامة والخدمات في جميع أنحاء منطقة سوس ماسة، مع توفر في الوقت الفعلي ودعم متعدد اللغات ونظام حجز متكامل.",
    },
    industry: "tourism",
    location: "agadir",
    services: ["web-development", "digital-marketing", "ui-ux-design"],
    client: {
      name: "Regional Tourism Office of Souss-Massa",
      logo: "/clients/souss-massa-logo.png",
      website: "https://tourismesoussmassa.ma",
      description: {
        en: "Government agency responsible for promoting tourism in the Souss-Massa region of Morocco",
        fr: "Agence gouvernementale chargée de promouvoir le tourisme dans la région Souss-Massa du Maroc",
        ar: "الوكالة الحكومية المسؤولة عن الترويج للسياحة في منطقة سوس ماسة في المغرب",
      },
    },
    budget: {
      amount: 285000,
      currency: "MAD",
    },
    timeline: {
      startDate: "2024-03-01",
      endDate: "2024-08-15",
      duration: "5.5 months",
    },
    phases: [
      {
        phase: {
          en: "Discovery & Research",
          fr: "Découverte & Recherche",
          ar: "الاكتشاف والبحث",
        },
        startDate: "2024-03-01",
        endDate: "2024-03-21",
        duration: "3 weeks",
        description: {
          en: "In-depth analysis of tourist behavior, competitor platforms, and regional tourism potential. Conducted stakeholder interviews with 15+ local tourism businesses.",
          fr: "Analyse approfondie du comportement des touristes, des plateformes concurrentes et du potentiel touristique régional. Entretiens avec 15+ entreprises touristiques locales.",
          ar: "تحليل متعمق لسلوك السياح والمنصات المنافسة وإمكانات السياحة الإقليمية. إجراء مقابلات مع أصحاب المصلحة مع 15+ من الشركات السياحية المحلية.",
        },
        deliverables: [
          "Market research report",
          "User personas",
          "Competitive analysis",
          "Feature prioritization matrix",
        ],
      },
      // Additional phases would continue here
    ],
    challenge: {
      en: [
        "Fragmented tourism experience across the region with no unified digital platform",
        "Low digital literacy among local tourism providers (hotels, guides, restaurants)",
        "Seasonal tourism patterns causing resource allocation challenges",
        "Language barriers for international tourists (French, Arabic, English, Spanish)",
      ],
      fr: [
        "Expérience touristique fragmentée dans la région sans plateforme numérique unifiée",
        "Faible alphabétisation numérique parmi les prestataires de tourisme locaux",
        "Schémas touristiques saisonniers causant des défis d'allocation des ressources",
        "Barrières linguistiques pour les touristes internationaux",
      ],
      ar: [
        "تجربة سياحية مجزأة في جميع أنحاء المنطقة دون منصة رقمية موحدة",
        "انخفاض معرفة القراءة والكتابة الرقمية بين مقدمي الخدمات السياحية المحليين",
        "أنماط السياحة الموسمية التي تسبب تحديات في تخصيص الموارد",
        "حواجز اللغة للسياح الدوليين",
      ],
    },
    solution: {
      en: [
        "All-in-one responsive platform with role-based dashboards for tourists, businesses, and administrators",
        "Comprehensive training program for 200+ local tourism providers on platform usage and digital marketing",
        "Dynamic seasonal pricing and resource allocation system based on predictive analytics",
        "Multi-language interface with automatic language detection and culturally appropriate content",
      ],
      fr: [
        "Plateforme tout-en-un responsive avec tableaux de bord par rôle pour touristes, entreprises et administrateurs",
        "Programme de formation complet pour 200+ prestataires touristiques locaux",
        "Système dynamique de tarification saisonnière et d'allocation des ressources",
        "Interface multilingue avec détection automatique de la langue",
      ],
      ar: [
        "منصة شاملة متجاوبة مع لوحات تحكم قائمة على الأدوار للسياح والشركات والمدراء",
        "برنامج تدريبي شامل لأكثر من 200 مزود خدمة سياحي محلي",
        "نظام ديناميكي للتسعير الموسمي وتخصيص الموارد",
        "واجهة متعددة اللغات مع كشف اللغة تلقائيًا",
      ],
    },
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB Atlas",
      "Node.js",
      "Express.js",
      "Redis Cache",
      "Mapbox GL",
      "Stripe/CMI Payment Integration",
      "AWS S3",
    ],
    team: [
      {
        role: "Project Manager",
        name: "Karim Benali",
        avatar: "/team/ahmed.jpg",
      },
      {
        role: "Lead Developer",
        name: "Amina Zahra",
        avatar: "/team/fatima.jpg",
      },
      {
        role: "UX/UI Designer",
        name: "Youssef Naji",
        avatar: "/team/ahmed.jpg",
      },
      {
        role: "Digital Marketing Specialist",
        name: "Fatima El Kadi",
        avatar: "/team/fatima.jpg",
      },
    ],
    metrics: [
      {
        label: {
          en: "User Growth",
          fr: "Croissance Utilisateurs",
          ar: "نمو المستخدمين",
        },
        value: "45,000+",
        trend: "up",
      },
      {
        label: {
          en: "Booking Conversion",
          fr: "Conversion Réservation",
          ar: "تحويل الحجز",
        },
        value: "18.7%",
        trend: "up",
      },
      {
        label: {
          en: "Revenue Increase",
          fr: "Augmentation Revenus",
          ar: "زيادة الإيرادات",
        },
        value: "+320%",
        trend: "up",
      },
      {
        label: {
          en: "User Satisfaction",
          fr: "Satisfaction Utilisateur",
          ar: "رضا المستخدم",
        },
        value: "4.8/5",
        trend: "up",
      },
    ],
    testimonials: [
      {
        name: "Mohammed Tazi",
        position: "Director",
        company: "Regional Tourism Office",
        avatar: "/team/ahmed.jpg",
        quote: {
          en: "This platform has transformed how we showcase our region's beauty and culture. The seamless integration of all tourism services has significantly improved visitor experience and local business revenue.",
          fr: "Cette plateforme a transformé notre façon de mettre en valeur la beauté et la culture de notre région. L'intégration transparente de tous les services touristiques a considérablement amélioré l'expérience des visiteurs et les revenus des entreprises locales.",
          ar: "لقد غيرت هذه المنصة الطريقة التي نعرض بها جمال وثقافة منطقتنا. التكامل السلس لجميع الخدمات السياحية حسن بشكل كبير تجربة الزوار وإيرادات الأعمال المحلية.",
        },
        rating: 5,
        date: "August 2024",
      },
    ],
    media: {
      hero: "/portfolio/hotel.jpg",
      gallery: [
        "/portfolio/realestate.jpg",
        "/portfolio/legal.jpg",
        "/portfolio/school.jpg",
        "/portfolio/trucks.jpg",
      ],
      video: "/portfolio/souss-massa/showcase.mp4",
      beforeAfter: {
        before: "/portfolio/souss-massa/before.jpg",
        after: "/portfolio/souss-massa/after.jpg",
      },
    },
    keyInsights: {
      en: [
        "Local cultural context is crucial for tourism platform adoption in Morocco",
        "Training and support for local businesses significantly increases platform adoption rates",
        "Multi-language support directly correlates with international tourist engagement",
        "Mobile-first design is essential for both tourists and local business owners",
      ],
      fr: [
        "Le contexte culturel local est crucial pour l'adoption des plateformes touristiques au Maroc",
        "La formation et le support pour les entreprises locales augmentent considérablement les taux d'adoption de la plateforme",
        "Le support multilingue est directement corrélé à l'engagement des touristes internationaux",
        "La conception mobile-first est essentielle pour les touristes et les propriétaires d'entreprises locales",
      ],
      ar: [
        "السياق الثقافي المحلي أمر بالغ الأهمية لاعتماد منصة السياحة في المغرب",
        "التدريب والدعم للشركات المحلية يزيد بشكل كبير من معدلات اعتماد المنصة",
        "الدعم متعدد اللغات يرتبط مباشرة بمشاركة السياح الدوليين",
        "التصميم الذي يركز على الجوّال ضروري لكل من السياح وأصحاب الأعمال المحلية",
      ],
    },
    seo: {
      keywords: [
        "tourism platform Morocco",
        "Souss-Massa tourism",
        "Agadir tourism website",
        "Moroccan tourism digital solution",
      ],
      description: {
        en: "Case study of Souss-Massa Tourism Platform: A comprehensive digital solution connecting tourists with local experiences in the Souss-Massa region of Morocco, resulting in 320% revenue increase for local businesses.",
        fr: "Étude de cas de la Plateforme Touristique Souss-Massa : Une solution numérique complète connectant les touristes avec des expériences locales dans la région Souss-Massa du Maroc, entraînant une augmentation de 320% des revenus pour les entreprises locales.",
        ar: "دراسة حالة منصة السياحة سوس ماسة: حل رقمي شامل يربط السياح بالتجارب المحلية في منطقة سوس ماسة في المغرب، مما أدى إلى زيادة الإيرادات بنسبة 320% للشركات المحلية.",
      },
      structuredData: {
        "@context": "https://schema.org",
        "@type": "CaseStudy",
        name: "Souss-Massa Tourism Platform",
        about: "Digital tourism platform for the Souss-Massa region",
        client: "Regional Tourism Office of Souss-Massa",
        industry: "Tourism",
        metrics: [
          {
            name: "Revenue Increase",
            value: "320%",
          },
          {
            name: "User Growth",
            value: "45000+",
          },
        ],
      },
    },
    featured: true,
    publishedAt: "2024-09-01",
    updatedAt: "2024-12-01",
  },
  // Additional case studies would follow the same structure
];
