export type ServicePillarId = "software" | "marketing" | "consulting";

export type ServiceIconKey =
  | "code"
  | "settings"
  | "smartphone"
  | "shopping"
  | "megaphone"
  | "trending"
  | "globe"
  | "star"
  | "shield"
  | "zap";

export type ServiceItem = {
  slug: string;
  pillar: ServicePillarId;
  icon: ServiceIconKey;
  title: string;
  shortDesc: string;
  problem: string;
  benefits: string[];
  steps: string[];
  technologies: string[];
  relatedWorkSlugs: string[];
  featured?: boolean;
};

export const SERVICE_PILLARS: {
  id: ServicePillarId;
  title: string;
  subtitle: string;
  desc: string;
}[] = [
  {
    id: "software",
    title: "الحلول البرمجية والتقنية",
    subtitle: "Software & Systems",
    desc: "تصميم وتطوير الأنظمة الإدارية والتشغيلية، المواقع، المتاجر الإلكترونية، وتطبيقات الهواتف الذكية.",
  },
  {
    id: "marketing",
    title: "التسويق الرقمي والخدمات الإبداعية",
    subtitle: "Digital Marketing",
    desc: "إدارة الحملات الإعلانية، تحسين محركات البحث SEO، صناعة المحتوى، وبناء الهويات البصرية.",
  },
  {
    id: "consulting",
    title: "الاستشارات والتحول الرقمي",
    subtitle: "Consulting & Transformation",
    desc: "دراسة احتياجات الشركات، أتمتة العمليات، والتخطيط الاستراتيجي للتحول الرقمي.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-development",
    pillar: "software",
    icon: "code",
    title: "تصميم وتطوير المواقع المؤسسية",
    shortDesc: "نبني مواقع وتجارب رقمية سريعة، متجاوبة، ومهيأة لمحركات البحث تعكس احترافية شركتك.",
    problem: "الكثير من الشركات تملك مواقع بطيئة أو غير متجاوبة لا تعكس مكانتها ولا تحول الزوار إلى عملاء.",
    benefits: [
      "تصميم مؤسسي يعزز الثقة أمام عملاء B2B",
      "سرعة تحميل عالية وتوافق كامل مع الهواتف والحواسيب",
      "تهيئة أساسية لمحركات البحث (SEO) وبنية قابلة للتوسع",
    ],
    steps: [
      "تحليل هوية الشركة والجمهور المستهدف",
      "تصميم تجربة المستخدم والواجهات UI/UX",
      "البرمجة والربط وتحسين الأداء",
      "الاختبار والنشر والتدريب",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    relatedWorkSlugs: ["mosheer-platform"],
    featured: true,
  },
  {
    slug: "erp-crm-systems",
    pillar: "software",
    icon: "settings",
    title: "أنظمة برمجية مخصصة (ERP & CRM)",
    shortDesc: "نصمم أنظمة لإدارة الموارد، الجودة، المبيعات، والمخزون تمنحك سيطرة كاملة على عملياتك.",
    problem: "الاعتماد على ملفات متفرقة أو أنظمة غير مترابطة يسبب بطء القرارات وأخطاء في المتابعة والتقارير.",
    benefits: [
      "توحيد بيانات الإدارات والفروع في نظام مركزي واحد",
      "تقارير دقيقة ولحظية تدعم اتخاذ القرار",
      "صلاحيات مرنة وتوافق تام مع دورة عمل شركتك",
    ],
    steps: [
      "دراسة دورة العمل ومتطلبات الأقسام",
      "تصميم قاعدة البيانات وهيكلة الصلاحيات",
      "تطوير الوحدات وربطها معاً",
      "الاختبار الميداني وتدريب الموظفين",
    ],
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
    relatedWorkSlugs: ["selsal-quality", "pos-sales-system"],
    featured: true,
  },
  {
    slug: "mobile-apps",
    pillar: "software",
    icon: "smartphone",
    title: "تطوير تطبيقات الهواتف الذكية",
    shortDesc: "نطور تطبيقات iOS وAndroid سريعة وسهلة الاستخدام تربط خدماتك بعملائك وفريقك مباشرة.",
    problem: "صعوبة وصول العملاء أو الموظفين الميدانيين للخدمات عبر المتصفح فقط أو الحاجة لتجربة هاتف متكاملة.",
    benefits: [
      "واجهة سلسة تدعم اللغة العربية بالكامل",
      "ربط مباشر مع أنظمة الشركة الخلفية والـ API",
      "إشعارات فورية وتجربة استخدام مستقرة",
    ],
    steps: [
      "تحديد رحلة المستخدم داخل التطبيق",
      "تصميم الشاشات التفاعلية",
      "التطوير والربط مع الخوادم",
      "الاختبار والنشر على المتاجر",
    ],
    technologies: ["React Native", "Flutter", "REST APIs", "Push Notifications"],
    relatedWorkSlugs: ["hudoor-app", "pos-sales-system"],
    featured: true,
  },
  {
    slug: "ecommerce-stores",
    pillar: "software",
    icon: "shopping",
    title: "تطوير المتاجر الإلكترونية",
    shortDesc: "بناء متاجر إلكترونية متكاملة وآمنة مع إدارة المنتجات والطلبات وبوابات الدفع والشحن.",
    problem: "تشتت الطلبات عبر الرسائل اليدوية وصعوبة إدارة المخزون والعروض وتجربة الشراء.",
    benefits: [
      "عرض احترافي للمنتجات والأقسام يرفع التحويل",
      "إدارة سهلة للطلبات والمخزون والعملاء",
      "تكامل مرن مع الشحن والدفع الإلكتروني",
    ],
    steps: [
      "هيكلة الأقسام والمنتجات",
      "تصميم واجهة المتجر وتجربة السلة",
      "ربط الطلبات والتنبيهات وبوابات الدفع",
      "الإطلاق ومراقبة الأداء",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Payment Gateways", "Analytics"],
    relatedWorkSlugs: ["makkah-furniture", "honey-world"],
    featured: true,
  },
  {
    slug: "ad-campaigns",
    pillar: "marketing",
    icon: "megaphone",
    title: "إدارة الحملات الإعلانية",
    shortDesc: "حملات تسويقية مستهدفة ومدروسة لزيادة المبيعات واستقطاب العملاء المؤهلين.",
    problem: "إنفاق ميزانيات إعلانية دون استهداف دقيق أو تتبع واضح لعائد الاستثمار.",
    benefits: [
      "استهداف دقيق للشرائح المناسبة لخدماتك أو منتجاتك",
      "تحسين مستمر للإعلانات لخفض تكلفة الاستحواذ",
      "تقارير أداء واضحة ومباشرة",
    ],
    steps: [
      "تحليل السوق والجمهور المستهدف",
      "إعداد الرسائل الإعلانية والتصاميم",
      "إطلاق الحملات ومراقبة النتائج",
      "التحسين والتوسع في القنوات الأعلى عائداً",
    ],
    technologies: ["Meta Ads", "Google Ads", "Conversion Tracking"],
    relatedWorkSlugs: ["makkah-furniture", "honey-world"],
  },
  {
    slug: "seo-optimization",
    pillar: "marketing",
    icon: "trending",
    title: "تحسين محركات البحث (SEO)",
    shortDesc: "استراتيجيات SEO تقنية ومحتوى تساعد موقعك على الظهور في النتائج الأولى لبحث العملاء.",
    problem: "اعتماد الشركة كلياً على الإعلانات المدفوعة وغياب الحضور العضوي في محركات البحث.",
    benefits: [
      "زيارات مستمرة ومستهدفة من العملاء الباحثين عن خدماتك",
      "تحسين البنية التقنية وسرعة الصفحات",
      "بناء موثوقية طويلة الأمد للعلامة التجارية",
    ],
    steps: [
      "تدقيق تقني ومحتوائي شامل للموقع",
      "بحث الكلمات المفتاحية ذات النية الشرائية",
      "تحسين الصفحات والبيانات المنظمة Schema",
      "متابعة الترتيب والتحسين الدوري",
    ],
    technologies: ["Technical SEO", "Schema Markup", "Google Search Console"],
    relatedWorkSlugs: ["mosheer-platform"],
  },
  {
    slug: "social-media-management",
    pillar: "marketing",
    icon: "globe",
    title: "إدارة المنصات وصناعة المحتوى",
    shortDesc: "بناء حضور متواصل ومحتوى إبداعي يعزز الثقة بالعلامة التجارية ويزيد التفاعل.",
    problem: "عدم انتظام النشر أو غياب هوية محتوى متناسقة تعبر عن قيمة الشركة.",
    benefits: [
      "خطة محتوى شهرية متوافقة مع أهدافك التجارية",
      "تصاميم ونصوص احترافية متناسقة مع الهوية",
      "إدارة التفاعل وبناء مجتمع حول العلامة",
    ],
    steps: [
      "تحديد نبرة الصوت والخط التحريري",
      "إعداد تقويم المحتوى والتصاميم",
      "النشر المنتظم وإدارة التفاعل",
      "تقييم الأداء الشهري",
    ],
    technologies: ["Content Strategy", "Creative Design", "Social Analytics"],
    relatedWorkSlugs: ["honey-world"],
  },
  {
    slug: "digital-identity",
    pillar: "consulting",
    icon: "star",
    title: "بناء الهوية الرقمية والاستراتيجية",
    shortDesc: "تأسيس هوية تجارية واضحة وخطة رقمية متكاملة تميّز شركتك في السوق.",
    problem: "غياب الرسالة الواضحة أو التشتت البصري بين الموقع ومنصات التواصل والمواد التعريفية.",
    benefits: [
      "هوية بصرية ورسالة موحدة تخاطب جمهورك المستهدف",
      "خارطة طريق رقمية واضحة للتنفيذ",
      "تموضع أقوى أمام المنافسين",
    ],
    steps: [
      "فهم التموضع الحالي والمنافسين",
      "صياغة الرسالة والقيم والهوية",
      "توحيد الإرشادات البصرية والتواصلية",
    ],
    technologies: ["Brand Strategy", "Visual Guidelines", "UX Positioning"],
    relatedWorkSlugs: ["mosheer-platform"],
    featured: true,
  },
  {
    slug: "digital-transformation",
    pillar: "consulting",
    icon: "zap",
    title: "الاستشارات وأتمتة العمليات",
    shortDesc: "تحليل احتياجات الشركة وتحويل العمليات اليدوية إلى مسارات رقمية مؤتمتة ومترابطة.",
    problem: "استهلاك وقت الفريق في إجراءات ورقية متكررة تبطئ العمل وترفع احتمالية الأخطاء.",
    benefits: [
      "تقليل الوقت التشغيلي والاعتماد على العمل اليدوي",
      "اختيار التقنيات المناسبة دون تكاليف زائدة",
      "تكامل سلس بين الأنظمة والخدمات",
    ],
    steps: [
      "تشخيص الوضع الحالي للعمليات",
      "تحديد فرص الأتمتة ذات الأولوية",
      "اقتراح البنية التقنية وخطة التنفيذ",
    ],
    technologies: ["Process Automation", "API Integration", "Cloud Architecture"],
    relatedWorkSlugs: ["selsal-quality", "hudoor-app"],
    featured: true,
  },
];
