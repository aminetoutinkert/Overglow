// Contact form configuration
export const contactFormFields = {
  name: {
    label: {
      en: "Full Name",
      fr: "Nom Complet",
      ar: "الاسم الكامل",
    },
    placeholder: {
      en: "Your full name",
      fr: "Votre nom complet",
      ar: "اسمك الكامل",
    },
    validation: {
      required: {
        en: "Name is required",
        fr: "Le nom est requis",
        ar: "الاسم مطلوب",
      },
      minLength: {
        value: 2,
        message: {
          en: "Name must be at least 2 characters",
          fr: "Le nom doit comporter au moins 2 caractères",
          ar: "يجب أن يتكون الاسم من حرفين على الأقل",
        },
      },
    },
  },
  email: {
    label: {
      en: "Email Address",
      fr: "Adresse Email",
      ar: "عنوان البريد الإلكتروني",
    },
    placeholder: {
      en: "your@email.com",
      fr: "votre@email.com",
      ar: "بريدك@الإلكتروني.كوم",
    },
    validation: {
      required: {
        en: "Email is required",
        fr: "L'email est requis",
        ar: "البريد الإلكتروني مطلوب",
      },
      email: {
        en: "Invalid email format",
        fr: "Format d'email invalide",
        ar: "تنسيق بريد إلكتروني غير صالح",
      },
    },
  },
  phone: {
    label: {
      en: "Phone Number",
      fr: "Numéro de Téléphone",
      ar: "رقم الهاتف",
    },
    placeholder: {
      en: "+212XXXXXXXXX",
      fr: "+212XXXXXXXXX",
      ar: "+212XXXXXXXXX",
    },
    validation: {
      required: {
        en: "Phone number is required",
        fr: "Le numéro de téléphone est requis",
        ar: "رقم الهاتف مطلوب",
      },
      pattern: {
        value: /^\+212[5-7]\d{8}$/,
        message: {
          en: "Please enter a valid Moroccan phone number (format: +212XXXXXXXXX)",
          fr: "Veuillez entrer un numéro de téléphone marocain valide (format: +212XXXXXXXXX)",
          ar: "يرجى إدخال رقم هاتف مغربي صالح (التنسيق: +212XXXXXXXXX)",
        },
      },
    },
  },
  company: {
    label: {
      en: "Company Name",
      fr: "Nom de l'Entreprise",
      ar: "اسم الشركة",
    },
    placeholder: {
      en: "Your company name",
      fr: "Nom de votre entreprise",
      ar: "اسم شركتك",
    },
    validation: {
      required: {
        en: "Company name is required",
        fr: "Le nom de l'entreprise est requis",
        ar: "اسم الشركة مطلوب",
      },
      minLength: {
        value: 2,
        message: {
          en: "Company name must be at least 2 characters",
          fr: "Le nom de l'entreprise doit comporter au moins 2 caractères",
          ar: "يجب أن يتكون اسم الشركة من حرفين على الأقل",
        },
      },
    },
  },
  projectType: {
    label: {
      en: "Project Type",
      fr: "Type de Projet",
      ar: "نوع المشروع",
    },
    options: [
      {
        value: "web-development",
        label: {
          en: "Web Development",
          fr: "Développement Web",
          ar: "تطوير الويب",
        },
      },
      {
        value: "digital-marketing",
        label: {
          en: "Digital Marketing",
          fr: "Marketing Digital",
          ar: "التسويق الرقمي",
        },
      },
      {
        value: "ecommerce",
        label: {
          en: "E-commerce",
          fr: "E-commerce",
          ar: "التجارة الإلكترونية",
        },
      },
      {
        value: "consulting",
        label: { en: "Consulting", fr: "Conseil", ar: "استشارات" },
      },
      { value: "other", label: { en: "Other", fr: "Autre", ar: "أخرى" } },
    ],
    validation: {
      required: {
        en: "Please select a project type",
        fr: "Veuillez sélectionner un type de projet",
        ar: "يرجى تحديد نوع المشروع",
      },
    },
  },
  budgetRange: {
    label: {
      en: "Budget Range (MAD)",
      fr: "Fourchette de Budget (MAD)",
      ar: "نطاق الميزانية (درهم)",
    },
    options: [
      {
        value: "0-50000",
        label: {
          en: "0 - 50,000 MAD",
          fr: "0 - 50,000 MAD",
          ar: "0 - 50,000 درهم",
        },
      },
      {
        value: "50000-100000",
        label: {
          en: "50,000 - 100,000 MAD",
          fr: "50,000 - 100,000 MAD",
          ar: "50,000 - 100,000 درهم",
        },
      },
      {
        value: "100000-200000",
        label: {
          en: "100,000 - 200,000 MAD",
          fr: "100,000 - 200,000 MAD",
          ar: "100,000 - 200,000 درهم",
        },
      },
      {
        value: "200000+",
        label: { en: "200,000+ MAD", fr: "200,000+ MAD", ar: "200,000+ درهم" },
      },
    ],
    validation: {
      required: {
        en: "Please select a budget range",
        fr: "Veuillez sélectionner une fourchette de budget",
        ar: "يرجى تحديد نطاق الميزانية",
      },
    },
  },
  message: {
    label: {
      en: "Project Details",
      fr: "Détails du Projet",
      ar: "تفاصيل المشروع",
    },
    placeholder: {
      en: "Tell us about your project, goals, and timeline...",
      fr: "Parlez-nous de votre projet, vos objectifs et votre calendrier...",
      ar: "أخبرنا عن مشروعك وأهدافك والجدول الزمني...",
    },
    validation: {
      required: {
        en: "Please provide project details",
        fr: "Veuillez fournir des détails sur le projet",
        ar: "يرجى تقديم تفاصيل المشروع",
      },
      minLength: {
        value: 50,
        message: {
          en: "Project details must be at least 50 characters",
          fr: "Les détails du projet doivent comporter au moins 50 caractères",
          ar: "يجب أن تتكون تفاصيل المشروع من 50 حرفاً على الأقل",
        },
      },
    },
  },
  newsletter: {
    label: {
      en: "Subscribe to our newsletter for digital tips and case studies",
      fr: "Abonnez-vous à notre newsletter pour des conseils numériques et des études de cas",
      ar: "اشترك في نشرتنا الإخبارية للحصول على نصائح رقمية ودراسات حالة",
    },
  },
};

// Office locations data
export const officeLocations = [
  {
    id: "agadir",
    name: {
      en: "Agadir Headquarters",
      fr: "Siège Social d'Agadir",
      ar: "المقر الرئيسي بأكادير",
    },
    address: {
      en: "Boulevard Mohammed V, Quartier Founty, Agadir 80000",
      fr: "Boulevard Mohammed V, Quartier Founty, Agadir 80000",
      ar: "شارع محمد الخامس، حي فونتي، أكادير 80000",
    },
    coordinates: {
      lat: 30.427753,
      lng: -9.598107,
    },
    phone: "+212 528-888888",
    email: "agadir@agadir-agency.com",
    hours: {
      en: "Monday-Friday: 9:00 AM - 6:00 PM",
      fr: "Lundi-Vendredi: 9:00 - 18:00",
      ar: "الاثنين-الجمعة: 9:00 صباحًا - 6:00 مساءً",
    },
    services: [
      { en: "Web Development", fr: "Développement Web", ar: "تطوير الويب" },
      {
        en: "Digital Marketing",
        fr: "Marketing Digital",
        ar: "التسويق الرقمي",
      },
      {
        en: "Project Management",
        fr: "Gestion de Projet",
        ar: "إدارة المشاريع",
      },
    ],
    image: "/offices/agadir.jpg",
  },
  {
    id: "dakhla",
    name: {
      en: "Dakhla Office",
      fr: "Bureau de Dakhla",
      ar: "مكتب الداخلة",
    },
    address: {
      en: "Avenue Hassan II, Dakhla 73000",
      fr: "Avenue Hassan II, Dakhla 73000",
      ar: "شارع الحسن الثاني، الداخلة 73000",
    },
    coordinates: {
      lat: 23.7002,
      lng: -15.9397,
    },
    phone: "+212 528-777777",
    email: "dakhla@agadir-agency.com",
    hours: {
      en: "Monday-Friday: 9:00 AM - 5:30 PM",
      fr: "Lundi-Vendredi: 9:00 - 17:30",
      ar: "الاثنين-الجمعة: 9:00 صباحًا - 5:30 مساءً",
    },
    services: [
      {
        en: "Digital Marketing",
        fr: "Marketing Digital",
        ar: "التسويق الرقمي",
      },
      {
        en: "Social Media Management",
        fr: "Gestion des Réseaux Sociaux",
        ar: "إدارة وسائل التواصل الاجتماعي",
      },
    ],
    image: "/offices/dakhla.jpg",
  },
  {
    id: "faculty",
    name: {
      en: "Faculty Innovation Hub",
      fr: "Pôle d'Innovation de la Faculté",
      ar: "مركز الابتكار بالجامعة",
    },
    address: {
      en: "Faculty of Sciences, Agadir University",
      fr: "Faculté des Sciences, Université d'Agadir",
      ar: "كلية العلوم، جامعة أكادير",
    },
    coordinates: {
      lat: 30.4139,
      lng: -9.5635,
    },
    phone: "+212 528-999999",
    email: "faculty@agadir-agency.com",
    hours: {
      en: "Monday-Thursday: 10:00 AM - 4:00 PM",
      fr: "Lundi-Jeudi: 10:00 - 16:00",
      ar: "الاثنين-الخميس: 10:00 صباحًا - 4:00 مساءً",
    },
    services: [
      { en: "Student Projects", fr: "Projets Étudiants", ar: "مشاريع الطلاب" },
      {
        en: "Startup Incubation",
        fr: "Incubation de Startups",
        ar: "احتضان الشركات الناشئة",
      },
      {
        en: "Tech Workshops",
        fr: "Ateliers Techniques",
        ar: "ورش العمل التقنية",
      },
    ],
    image: "/offices/faculty.jpg",
  },
];

// Team members for direct contact
export const teamMembers = [
  {
    id: "ahmed",
    name: {
      en: "Ahmed Benali",
      fr: "Ahmed Benali",
      ar: "أحمد بنعلي",
    },
    role: {
      en: "CEO & Web Development Lead",
      fr: "PDG & Responsable Développement Web",
      ar: "المدير التنفيذي ورئيس تطوير الويب",
    },
    photo: "/team/ahmed.jpg",
    email: "ahmed@agadir-agency.com",
    phone: "+212 612-345678",
    specialties: [
      { en: "React & Next.js", fr: "React & Next.js", ar: "React و Next.js" },
      {
        en: "Enterprise Architecture",
        fr: "Architecture d'Entreprise",
        ar: "هندسة المشاريع",
      },
    ],
    availability: {
      en: "Available for consultation",
      fr: "Disponible pour consultation",
      ar: "متاح للاستشارة",
    },
  },
  {
    id: "fatima",
    name: {
      en: "Fatima Zahra",
      fr: "Fatima Zahra",
      ar: "فاطمة الزهراء",
    },
    role: {
      en: "Digital Marketing Director",
      fr: "Directrice Marketing Digital",
      ar: "مديرة التسويق الرقمي",
    },
    photo: "/team/fatima.jpg",
    email: "fatima@agadir-agency.com",
    phone: "+212 623-456789",
    specialties: [
      {
        en: "SEO & Content Strategy",
        fr: "SEO & Stratégie de Contenu",
        ar: "SEO واستراتيجية المحتوى",
      },
      {
        en: "Social Media Campaigns",
        fr: "Campagnes Réseaux Sociaux",
        ar: "حملات وسائل التواصل الاجتماعي",
      },
    ],
    availability: {
      en: "Currently in meetings",
      fr: "Actuellement en réunion",
      ar: "في اجتماعات حاليا",
    },
  },
];

// Response time expectations
export const responseTimes = {
  form: {
    en: "We respond to all form submissions within 24 hours",
    fr: "Nous répondons à tous les formulaires soumis dans les 24 heures",
    ar: "نرد على جميع النماذج المُرسلة خلال 24 ساعة",
  },
  email: {
    en: "Email responses within 12 hours on business days",
    fr: "Réponses par email dans les 12 heures en jours ouvrables",
    ar: "ردود البريد الإلكتروني خلال 12 ساعة في أيام العمل",
  },
  phone: {
    en: "Phone calls answered during business hours",
    fr: "Appels téléphoniques répondus pendant les heures de bureau",
    ar: "المكالمات الهاتفية تتم الإجابة عليها خلال ساعات العمل",
  },
};
