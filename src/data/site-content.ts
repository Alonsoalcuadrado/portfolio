import type { Locale } from "@/i18n/config";

export type ContactLink = {
  href: string;
  label: string;
  value: string;
};

export type Stat = {
  label: string;
  value: string;
  detail: string;
};

export type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: "interface" | "code" | "cloud" | "leadership";
};

export type ImpactMetric = {
  value: string;
  label: string;
  description: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  clients?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Credential = {
  title: string;
  detail: string;
};

export type LogoMark = {
  label: string;
  short: string;
  detail: string;
  tone: "ink" | "sea" | "clay" | "mist" | "gold";
};

export type SectionIntroCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

export type SiteContent = {
  metadata: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  ui: {
    aria: {
      primaryNavigation: string;
      coreStrengths: string;
      localeSelector: string;
    };
    brand: {
      title: string;
      subtitle: string;
    };
    navigation: {
      services: string;
      experience: string;
      stack: string;
      contact: string;
    };
    localeSwitcher: {
      navLabel: string;
      footerLabel: string;
    };
    themeToggle: {
      light: string;
      dark: string;
      switchToLight: string;
      switchToDark: string;
      toggle: string;
    };
    hero: {
      kicker: string;
      primaryAction: string;
      secondaryAction: string;
      quickScanEyebrow: string;
      artworkLabels: [string, string];
      artworkChips: [
        { title: string; detail: string },
        { title: string; detail: string },
        { title: string; detail: string }
      ];
    };
    logoCollections: {
      clients: SectionIntroCopy;
      technologies: SectionIntroCopy;
    };
    servicesSection: SectionIntroCopy;
    impactSection: SectionIntroCopy;
    experienceSection: SectionIntroCopy;
    featuredProjectSection: {
      eyebrow: string;
    };
    credentialsSection: SectionIntroCopy;
    stackSection: SectionIntroCopy;
    contactSection: {
      eyebrow: string;
      title: string;
      description: string;
      primaryAction: string;
      secondaryAction: string;
    };
    footer: {
      note: string;
      secondaryNote: string;
    };
    labels: {
      linkedIn: string;
      github: string;
      clientFootprint: string;
    };
  };
  personalProfile: {
    name: string;
    shortName: string;
    role: string;
    headline: string;
    summary: string;
    supportingCopy: string;
    location: string;
    phone: string;
    email: string;
    links: ContactLink[];
    recruiterFocus: string[];
    clientFootprint: string[];
  };
  heroStats: Stat[];
  heroPillars: string[];
  services: Service[];
  impactMetrics: ImpactMetric[];
  experience: ExperienceItem[];
  featuredProject: {
    title: string;
    category: string;
    summary: string;
    achievements: string[];
  };
  skillGroups: SkillGroup[];
  credentials: Credential[];
  recruiterChecklist: string[];
  clientMarks: LogoMark[];
  technologyMarks: LogoMark[];
};

const siteContentByLocale: Record<Locale, SiteContent> = {
  en: {
    metadata: {
      title: "Erick Alonso | Senior Full-Stack Developer",
      description:
        "Recruiter-focused personal site for Erick Alonso, a senior full-stack developer and technical lead specializing in modern frontend systems, APIs, cloud architecture, and product delivery.",
      openGraphTitle: "Erick Alonso | Senior Full-Stack Developer",
      openGraphDescription:
        "A premium personal site highlighting Erick Alonso's full-stack engineering, frontend architecture, cloud delivery, and technical leadership experience.",
      twitterTitle: "Erick Alonso | Senior Full-Stack Developer",
      twitterDescription:
        "Modern recruiter-ready portfolio for Erick Alonso, focused on impact, architecture, cloud delivery, and product execution."
    },
    ui: {
      aria: {
        primaryNavigation: "Primary",
        coreStrengths: "Core strengths",
        localeSelector: "Language selector"
      },
      brand: {
        title: "alonsoalcuadrado.com",
        subtitle: "Senior Full-Stack Developer"
      },
      navigation: {
        services: "Services",
        experience: "Experience",
        stack: "Stack",
        contact: "Contact"
      },
      localeSwitcher: {
        navLabel: "Language",
        footerLabel: "Language"
      },
      themeToggle: {
        light: "Light mode",
        dark: "Dark mode",
        switchToLight: "Switch to light mode",
        switchToDark: "Switch to dark mode",
        toggle: "Toggle color theme"
      },
      hero: {
        kicker: "Recruiter-first personal platform",
        primaryAction: "Let's Talk",
        secondaryAction: "Explore Experience",
        quickScanEyebrow: "Why recruiters stop scrolling",
        artworkLabels: ["Concept Preview", "Product direction"],
        artworkChips: [
          {
            title: "React + Next.js",
            detail: "fast interfaces"
          },
          {
            title: "Node + Python",
            detail: "secure APIs"
          },
          {
            title: "AWS delivery",
            detail: "cloud-ready"
          }
        ]
      },
      logoCollections: {
        clients: {
          eyebrow: "Selected clients",
          title: "Experience shaped inside recognizable teams and high-pressure environments.",
          description:
            "A more visual snapshot of the companies and product contexts behind the engineering work."
        },
        technologies: {
          eyebrow: "Core toolkit",
          title: "Modern engineering stack with strong frontend taste and backend depth.",
          description:
            "These are the technologies most closely associated with Erick's product, platform, and cloud delivery work."
        }
      },
      servicesSection: {
        eyebrow: "Services",
        title: "What I can help companies ship faster and better.",
        description:
          "This site is designed to help hiring managers and recruiters understand value quickly: product execution, architecture depth, backend capability, and delivery leadership."
      },
      impactSection: {
        eyebrow: "Impact",
        title: "Numbers that make the story easier to trust.",
        description:
          "Across airlines, retail, fintech, and enterprise delivery, the pattern is consistent: improve performance, reduce friction, and leave systems easier to scale."
      },
      experienceSection: {
        eyebrow: "Experience",
        title: "A career shaped by enterprise systems, frontend depth, and technical ownership.",
        description:
          "The timeline below highlights the environments, outcomes, and technologies behind Erick's work so recruiters can assess fit in one pass."
      },
      featuredProjectSection: {
        eyebrow: "Featured Project"
      },
      credentialsSection: {
        eyebrow: "Credentials",
        title: "Certifications and academic foundation.",
        description:
          "A strong engineering base grounded in automation, embedded systems, frontend specialization, and continuing cloud growth."
      },
      stackSection: {
        eyebrow: "Stack",
        title: "Technology coverage that spans product, platform, and release workflows.",
        description:
          "From polished interfaces to backend APIs and cloud release pipelines, the stack is broad enough for ownership and deep enough for senior-level execution."
      },
      contactSection: {
        eyebrow: "Contact",
        title: "Looking for a senior engineer who can execute, architect, and lead?",
        description:
          "This first version of the site is intentionally built to expose the most relevant hiring information fast. The next iterations can expand into case studies, testimonials, a blog, and a Python-powered backend for contact workflows or content management.",
        primaryAction: "Start a Conversation",
        secondaryAction: "View LinkedIn"
      },
      footer: {
        note: "Available in English and Latin American Spanish.",
        secondaryNote: "Built for recruiters, hiring managers, and product teams who need quick signal."
      },
      labels: {
        linkedIn: "LinkedIn",
        github: "GitHub",
        clientFootprint: "Client footprint"
      }
    },
    personalProfile: {
      name: "Erick Roberto Alonso Alonso",
      shortName: "Erick Alonso",
      role: "Senior Full-Stack Developer",
      headline:
        "I design recruiter-ready digital products and enterprise systems that feel sharp, fast, and dependable.",
      summary:
        "Senior full-stack engineer and technical lead with 7+ years of experience building high-performance web platforms, cloud-native architectures, and polished frontend systems for enterprise clients.",
      supportingCopy:
        "My work blends product-minded frontend execution, scalable backend delivery, and technical leadership. I specialize in React, Next.js, Node.js, Python, AWS, and the kind of system thinking that helps teams ship cleanly under pressure.",
      location: "Torreon, Coahuila, Mexico",
      phone: "+52 871 534 5184",
      email: "alcuadradoalonso@gmail.com",
      links: [
        {
          href: "mailto:alcuadradoalonso@gmail.com",
          label: "Email",
          value: "alcuadradoalonso@gmail.com"
        },
        {
          href: "tel:+528715345184",
          label: "Phone",
          value: "+52 871 534 5184"
        },
        {
          href: "https://linkedin.com/in/alonsoalcuadrado",
          label: "LinkedIn",
          value: "linkedin.com/in/alonsoalcuadrado"
        },
        {
          href: "https://github.com/alonsoalcuadrado",
          label: "GitHub",
          value: "github.com/alonsoalcuadrado"
        }
      ],
      recruiterFocus: [
        "Senior Full-Stack Developer",
        "Frontend Architecture Lead",
        "Technical Lead",
        "Cloud-Ready Product Engineer"
      ],
      clientFootprint: [
        "United Airlines",
        "The Home Depot",
        "Coca-Cola",
        "Walmart",
        "Cinepolis",
        "Konfio"
      ]
    },
    heroStats: [
      {
        label: "Years Building Products",
        value: "7+",
        detail: "Enterprise delivery, product systems, frontend platforms, and API-driven applications."
      },
      {
        label: "Scale Delivered",
        value: "1M+",
        detail: "Monthly users supported across large-scale client applications and internal platforms."
      },
      {
        label: "Reliability Target",
        value: "99.9%",
        detail: "Availability achieved in production systems handling secure transactions and critical workflows."
      },
      {
        label: "Technical Leadership",
        value: "4-6",
        detail: "Developers guided in agile cross-functional teams across frontend, backend, and DevOps."
      }
    ],
    heroPillars: ["Frontend Architecture", "API Systems", "Cloud Delivery"],
    services: [
      {
        title: "Frontend Architecture & Product UX",
        description:
          "Modern, accessible interfaces built to perform under scale while still feeling premium, intuitive, and conversion-friendly.",
        bullets: [
          "React, Next.js, Angular, Vue, React Native",
          "App Router, SSR, SSG, accessibility, responsive systems",
          "Design implementation, performance, reusable component patterns"
        ],
        icon: "interface"
      },
      {
        title: "Full-Stack Systems & API Engineering",
        description:
          "Robust application backends and integration layers that support real users, complex workflows, and long-term maintainability.",
        bullets: [
          "Node.js, Django, FastAPI, REST APIs, GraphQL, WebSockets",
          "JWT, OAuth2, microservices, monorepos, system design",
          "PostgreSQL, MongoDB, MySQL, SQLite"
        ],
        icon: "code"
      },
      {
        title: "Cloud Delivery & Operational Readiness",
        description:
          "Production-minded deployment pipelines, cloud architecture, and infrastructure decisions that improve reliability and release confidence.",
        bullets: [
          "AWS, Azure, Vercel, Railway, Supabase",
          "Docker, Kubernetes, CI/CD, GitHub Actions, GitLab CI/CD",
          "High-availability environments with cost and performance awareness"
        ],
        icon: "cloud"
      },
      {
        title: "Technical Leadership & Team Acceleration",
        description:
          "Hands-on leadership for teams that need execution, architecture, clean code standards, and strong engineering communication.",
        bullets: [
          "Code reviews, onboarding, technical documentation",
          "Cross-functional collaboration with product and design",
          "Architecture guidance, delivery consistency, engineering quality"
        ],
        icon: "leadership"
      }
    ],
    impactMetrics: [
      {
        value: "60%",
        label: "Refund processing reduction",
        description:
          "High-impact airline product work that streamlined critical workflows and improved customer experience."
      },
      {
        value: "45%",
        label: "Regression bug reduction",
        description:
          "Testing strategy improvements across Vitest, Cypress, Jest, and React Testing Library."
      },
      {
        value: "50%",
        label: "Query response acceleration",
        description:
          "Database and dashboard optimization work for enterprise-grade reporting and analytics."
      },
      {
        value: "35%",
        label: "User engagement lift",
        description:
          "Performance-focused frontend delivery for large-scale web experiences serving real customer traffic."
      }
    ],
    experience: [
      {
        company: "Apex Systems",
        role: "Senior Full-Stack Developer / Technical Lead",
        period: "Nov 2024 - Nov 2025",
        location: "Remote, Mexico",
        clients: "United Airlines",
        summary:
          "Led frontend direction and full-stack execution for a mission-critical refunds platform in a distributed microfrontend ecosystem.",
        highlights: [
          "Redesigned a high-traffic refunds platform with independently deployable modules using React and Angular.",
          "Built backend services across Node.js, Django, and FastAPI to support invoice validation, document generation, and workflow orchestration.",
          "Implemented real-time operational flows with WebSockets and secure APIs, improving reliability and response speed.",
          "Set frontend standards, wrote technical documentation, and mentored engineers to increase team velocity and consistency."
        ],
        stack: ["React", "Angular", "TypeScript", "Node.js", "FastAPI", "Django", "WebSockets", "AWS"]
      },
      {
        company: "Tech Mahindra",
        role: "Senior Full-Stack Developer",
        period: "Jan 2022 - Nov 2024",
        location: "Remote, Mexico",
        clients: "The Home Depot, Coca-Cola, Walmart",
        summary:
          "Built and maintained large-scale Vue applications, backend services, and testing flows for enterprise client products and internal tools.",
        highlights: [
          "Delivered Vue 3, Pinia, and Vite applications supporting over 1M monthly users with strong performance optimization.",
          "Designed responsive, WCAG-aware interfaces and mobile-friendly experiences with Vue and Capacitor.",
          "Created backend services with Node.js, Django, and FastAPI for product data, transactions, and authentication flows.",
          "Expanded automated quality coverage with Vitest, Cypress, and Pytest to improve release confidence."
        ],
        stack: ["Vue 3", "Pinia", "Vite", "Tailwind CSS", "Capacitor", "Node.js", "FastAPI", "PostgreSQL"]
      },
      {
        company: "Hexaware Technologies",
        role: "FrontEnd Developer",
        period: "Sep 2020 - Jan 2022",
        location: "Remote, Mexico",
        clients: "Cinepolis, Konfio",
        summary:
          "Developed responsive applications across web and mobile inside microfrontend environments while partnering with enterprise teams and product stakeholders.",
        highlights: [
          "Built React, Angular, and React Native experiences for portals, admin dashboards, and e-commerce modules.",
          "Implemented secure Node.js endpoints and optimized MongoDB data models to support high-volume operations.",
          "Improved accessibility, testing, and release quality through WCAG compliance and automated QA practices.",
          "Documented frontend standards and reinforced security and compliance requirements across teams."
        ],
        stack: ["React", "Angular", "React Native", "Node.js", "Express", "MongoDB", "Jest", "AWS"]
      },
      {
        company: "Freelancer",
        role: "FrontEnd Developer",
        period: "Sep 2017 - Sep 2020",
        location: "Remote, Mexico",
        clients: "Axented, Globalnt",
        summary:
          "Delivered marketing sites, dashboards, MVPs, and internal business tools with strong UI fidelity and pragmatic backend support.",
        highlights: [
          "Built responsive web interfaces with HTML, CSS, JavaScript, React, and Angular for startups and small businesses.",
          "Created reusable frontend patterns with Angular and SASS to improve scalability and reduce duplicate code.",
          "Integrated REST APIs into single-page apps to deliver real-time data and better engagement.",
          "Translated Figma and Adobe XD prototypes into production-ready experiences with faster turnaround."
        ],
        stack: ["React", "Angular", "SASS", "Node.js", "Express", "MongoDB", "REST APIs", "Agile"]
      }
    ],
    featuredProject: {
      title: "Sidepocket",
      category: "FinTech Investment Platform",
      summary:
        "Contributed as a senior frontend engineer on a regulated wealth management platform focused on secure digital experiences, performance, and compliance.",
      achievements: [
        "Built high-performance interfaces with React and React Native for cross-platform financial workflows.",
        "Supported Python and Django backend features powering secure dashboards and compliance-oriented reporting.",
        "Strengthened frontend architecture to improve scalability across multiple investment products."
      ]
    },
    skillGroups: [
      {
        title: "Languages",
        items: ["JavaScript (ES6+)", "TypeScript", "Python"]
      },
      {
        title: "Frontend",
        items: [
          "React",
          "Next.js",
          "Angular",
          "Vue",
          "React Native",
          "Redux",
          "Zustand",
          "Tailwind CSS",
          "Material UI",
          "Bootstrap",
          "SCSS",
          "A11y"
        ]
      },
      {
        title: "Backend",
        items: [
          "Node.js",
          "Express",
          "Django",
          "FastAPI",
          "REST APIs",
          "GraphQL",
          "WebSockets",
          "Microservices",
          "JWT",
          "OAuth2"
        ]
      },
      {
        title: "Cloud & DevOps",
        items: [
          "AWS",
          "Azure",
          "Vercel",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "GitLab CI/CD",
          "Bitbucket Pipelines",
          "Railway",
          "Supabase"
        ]
      },
      {
        title: "Data & QA",
        items: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "SQLite",
          "Jest",
          "React Testing Library",
          "Pytest",
          "Vitest",
          "Cypress",
          "Postman",
          "Swagger"
        ]
      },
      {
        title: "Collaboration",
        items: [
          "Git",
          "GitHub",
          "GitLab",
          "Bitbucket",
          "Jira",
          "Notion",
          "Figma",
          "Adobe XD",
          "Contentful",
          "WordPress",
          "Drupal"
        ]
      }
    ],
    credentials: [
      {
        title: "W3Schools Certified React Developer",
        detail: "Completed Feb 2025"
      },
      {
        title: "Meta Frontend Developer Certification",
        detail: "In Progress"
      },
      {
        title: "AWS Certified Cloud Practitioner",
        detail: "In Progress"
      },
      {
        title: "Bachelor's Degree in Mechatronics Engineering",
        detail: "Universidad Tecnologica de Torreon - Coahuila, MX - Sep 2017"
      }
    ],
    recruiterChecklist: [
      "Deep hands-on React, Next.js, Node.js, and Python delivery experience.",
      "Comfortable leading frontend architecture and collaborating across backend and DevOps.",
      "Experienced with cloud-native releases, testing strategy, accessibility, and technical documentation.",
      "Strong track record across enterprise, SaaS, FinTech, dashboards, and customer-facing products."
    ],
    clientMarks: [
      {
        label: "United Airlines",
        short: "UA",
        detail: "Airline operations",
        tone: "ink"
      },
      {
        label: "The Home Depot",
        short: "HD",
        detail: "Retail platforms",
        tone: "clay"
      },
      {
        label: "Coca-Cola",
        short: "CC",
        detail: "Enterprise delivery",
        tone: "mist"
      },
      {
        label: "Walmart",
        short: "WM",
        detail: "Scale and analytics",
        tone: "sea"
      },
      {
        label: "Cinepolis",
        short: "CP",
        detail: "Customer experience",
        tone: "gold"
      },
      {
        label: "Konfio",
        short: "KF",
        detail: "FinTech systems",
        tone: "ink"
      }
    ],
    technologyMarks: [
      {
        label: "React",
        short: "R",
        detail: "Interfaces",
        tone: "sea"
      },
      {
        label: "Next.js",
        short: "N",
        detail: "App Router",
        tone: "ink"
      },
      {
        label: "TypeScript",
        short: "TS",
        detail: "Typed frontend",
        tone: "mist"
      },
      {
        label: "Node.js",
        short: "ND",
        detail: "API services",
        tone: "gold"
      },
      {
        label: "Python",
        short: "PY",
        detail: "FastAPI and Django",
        tone: "clay"
      },
      {
        label: "AWS",
        short: "AWS",
        detail: "Cloud delivery",
        tone: "sea"
      }
    ]
  },
  es: {
    metadata: {
      title: "Erick Alonso | Desarrollador Full-Stack Senior",
      description:
        "Sitio personal orientado a reclutadores para Erick Alonso, desarrollador full-stack senior y lider tecnico especializado en frontend moderno, APIs, arquitectura cloud y entrega de producto.",
      openGraphTitle: "Erick Alonso | Desarrollador Full-Stack Senior",
      openGraphDescription:
        "Un sitio personal premium que presenta la experiencia de Erick Alonso en ingenieria full-stack, arquitectura frontend, entrega cloud y liderazgo tecnico.",
      twitterTitle: "Erick Alonso | Desarrollador Full-Stack Senior",
      twitterDescription:
        "Portafolio moderno y listo para reclutamiento de Erick Alonso, enfocado en impacto, arquitectura, cloud delivery y ejecucion de producto."
    },
    ui: {
      aria: {
        primaryNavigation: "Principal",
        coreStrengths: "Fortalezas principales",
        localeSelector: "Selector de idioma"
      },
      brand: {
        title: "alonsoalcuadrado.com",
        subtitle: "Desarrollador Full-Stack Senior"
      },
      navigation: {
        services: "Servicios",
        experience: "Experiencia",
        stack: "Stack",
        contact: "Contacto"
      },
      localeSwitcher: {
        navLabel: "Idioma",
        footerLabel: "Idioma"
      },
      themeToggle: {
        light: "Modo claro",
        dark: "Modo oscuro",
        switchToLight: "Cambiar a modo claro",
        switchToDark: "Cambiar a modo oscuro",
        toggle: "Cambiar tema de color"
      },
      hero: {
        kicker: "Plataforma personal pensada para reclutadores",
        primaryAction: "Hablemos",
        secondaryAction: "Ver experiencia",
        quickScanEyebrow: "Por que los reclutadores se detienen",
        artworkLabels: ["Vista conceptual", "Direccion de producto"],
        artworkChips: [
          {
            title: "React + Next.js",
            detail: "interfaces rapidas"
          },
          {
            title: "Node + Python",
            detail: "APIs seguras"
          },
          {
            title: "Entrega en AWS",
            detail: "listo para cloud"
          }
        ]
      },
      logoCollections: {
        clients: {
          eyebrow: "Clientes seleccionados",
          title: "Experiencia formada dentro de equipos reconocibles y entornos de alta presion.",
          description:
            "Una vista mas visual de las companias y contextos de producto detras del trabajo de ingenieria."
        },
        technologies: {
          eyebrow: "Toolkit principal",
          title: "Stack de ingenieria moderno con mucho criterio frontend y profundidad backend.",
          description:
            "Estas son las tecnologias mas asociadas con el trabajo de producto, plataforma y cloud delivery de Erick."
        }
      },
      servicesSection: {
        eyebrow: "Servicios",
        title: "En que puedo ayudar a las companias a construir mejor y mas rapido.",
        description:
          "Este sitio esta pensado para que hiring managers y reclutadores entiendan el valor en poco tiempo: ejecucion de producto, profundidad arquitectonica, capacidad backend y liderazgo de entrega."
      },
      impactSection: {
        eyebrow: "Impacto",
        title: "Numeros que vuelven la historia mas facil de creer.",
        description:
          "En aerolineas, retail, fintech y entornos enterprise, el patron se repite: mejorar rendimiento, reducir friccion y dejar sistemas mas faciles de escalar."
      },
      experienceSection: {
        eyebrow: "Experiencia",
        title: "Una carrera moldeada por sistemas enterprise, profundidad frontend y ownership tecnico.",
        description:
          "La linea de tiempo resalta entornos, resultados y tecnologias detras del trabajo de Erick para que reclutadores puedan evaluar fit en una sola pasada."
      },
      featuredProjectSection: {
        eyebrow: "Proyecto destacado"
      },
      credentialsSection: {
        eyebrow: "Credenciales",
        title: "Certificaciones y base academica.",
        description:
          "Una base de ingenieria solida construida sobre automatizacion, sistemas embebidos, especializacion frontend y crecimiento continuo en cloud."
      },
      stackSection: {
        eyebrow: "Stack",
        title: "Cobertura tecnologica que atraviesa producto, plataforma y flujos de release.",
        description:
          "Desde interfaces pulidas hasta APIs backend y pipelines cloud de despliegue, el stack es lo bastante amplio para asumir ownership y lo bastante profundo para una ejecucion senior."
      },
      contactSection: {
        eyebrow: "Contacto",
        title: "Buscas un ingeniero senior que pueda ejecutar, architectar y liderar?",
        description:
          "Esta primera version del sitio esta construida intencionalmente para exponer rapido la informacion de contratacion mas relevante. Las siguientes iteraciones pueden crecer hacia case studies, testimonios, blog y un backend en Python para flujos de contacto o administracion de contenido.",
        primaryAction: "Iniciar conversacion",
        secondaryAction: "Ver LinkedIn"
      },
      footer: {
        note: "Disponible en ingles y espanol latinoamericano.",
        secondaryNote: "Construido para reclutadores, hiring managers y equipos de producto que necesitan senal rapida."
      },
      labels: {
        linkedIn: "LinkedIn",
        github: "GitHub",
        clientFootprint: "Huella de clientes"
      }
    },
    personalProfile: {
      name: "Erick Roberto Alonso Alonso",
      shortName: "Erick Alonso",
      role: "Desarrollador Full-Stack Senior",
      headline:
        "Diseno productos digitales y sistemas enterprise listos para reclutamiento que se sienten solidos, rapidos y confiables.",
      summary:
        "Ingeniero full-stack senior y lider tecnico con 7+ anos de experiencia construyendo plataformas web de alto rendimiento, arquitecturas cloud-native y sistemas frontend pulidos para clientes enterprise.",
      supportingCopy:
        "Mi trabajo mezcla ejecucion frontend con vision de producto, entrega backend escalable y liderazgo tecnico. Me especializo en React, Next.js, Node.js, Python, AWS y ese tipo de pensamiento de sistemas que ayuda a los equipos a entregar limpio bajo presion.",
      location: "Torreon, Coahuila, Mexico",
      phone: "+52 871 534 5184",
      email: "alcuadradoalonso@gmail.com",
      links: [
        {
          href: "mailto:alcuadradoalonso@gmail.com",
          label: "Correo",
          value: "alcuadradoalonso@gmail.com"
        },
        {
          href: "tel:+528715345184",
          label: "Telefono",
          value: "+52 871 534 5184"
        },
        {
          href: "https://linkedin.com/in/alonsoalcuadrado",
          label: "LinkedIn",
          value: "linkedin.com/in/alonsoalcuadrado"
        },
        {
          href: "https://github.com/alonsoalcuadrado",
          label: "GitHub",
          value: "github.com/alonsoalcuadrado"
        }
      ],
      recruiterFocus: [
        "Desarrollador Full-Stack Senior",
        "Lider de arquitectura frontend",
        "Lider tecnico",
        "Ingeniero de producto listo para cloud"
      ],
      clientFootprint: [
        "United Airlines",
        "The Home Depot",
        "Coca-Cola",
        "Walmart",
        "Cinepolis",
        "Konfio"
      ]
    },
    heroStats: [
      {
        label: "Anos construyendo producto",
        value: "7+",
        detail: "Entrega enterprise, sistemas de producto, plataformas frontend y aplicaciones impulsadas por APIs."
      },
      {
        label: "Escala entregada",
        value: "1M+",
        detail: "Usuarios mensuales soportados en aplicaciones de gran escala para clientes y plataformas internas."
      },
      {
        label: "Objetivo de confiabilidad",
        value: "99.9%",
        detail: "Disponibilidad alcanzada en sistemas productivos que manejan transacciones seguras y flujos criticos."
      },
      {
        label: "Liderazgo tecnico",
        value: "4-6",
        detail: "Desarrolladores guiados dentro de equipos agiles multifuncionales entre frontend, backend y DevOps."
      }
    ],
    heroPillars: ["Arquitectura frontend", "Sistemas de APIs", "Cloud delivery"],
    services: [
      {
        title: "Arquitectura frontend y UX de producto",
        description:
          "Interfaces modernas y accesibles, construidas para rendir a escala sin dejar de sentirse premium, intuitivas y orientadas a conversion.",
        bullets: [
          "React, Next.js, Angular, Vue, React Native",
          "App Router, SSR, SSG, accesibilidad, sistemas responsivos",
          "Implementacion de diseno, performance, patrones reutilizables de componentes"
        ],
        icon: "interface"
      },
      {
        title: "Sistemas full-stack e ingenieria de APIs",
        description:
          "Backends robustos y capas de integracion que soportan usuarios reales, flujos complejos y mantenibilidad de largo plazo.",
        bullets: [
          "Node.js, Django, FastAPI, REST APIs, GraphQL, WebSockets",
          "JWT, OAuth2, microservicios, monorepos, diseno de sistemas",
          "PostgreSQL, MongoDB, MySQL, SQLite"
        ],
        icon: "code"
      },
      {
        title: "Cloud delivery y preparacion operativa",
        description:
          "Pipelines de despliegue con mentalidad de produccion, arquitectura cloud e infraestructura que mejoran confiabilidad y seguridad al liberar.",
        bullets: [
          "AWS, Azure, Vercel, Railway, Supabase",
          "Docker, Kubernetes, CI/CD, GitHub Actions, GitLab CI/CD",
          "Entornos de alta disponibilidad con conciencia de costo y performance"
        ],
        icon: "cloud"
      },
      {
        title: "Liderazgo tecnico y aceleracion de equipos",
        description:
          "Liderazgo hands-on para equipos que necesitan ejecucion, arquitectura, estandares de codigo limpio y comunicacion de ingenieria fuerte.",
        bullets: [
          "Code reviews, onboarding, documentacion tecnica",
          "Colaboracion multifuncional con producto y diseno",
          "Guia de arquitectura, consistencia en entrega y calidad de ingenieria"
        ],
        icon: "leadership"
      }
    ],
    impactMetrics: [
      {
        value: "60%",
        label: "Reduccion en procesamiento de reembolsos",
        description:
          "Trabajo de alto impacto en producto de aerolinea que agilizo flujos criticos y mejoro la experiencia del cliente."
      },
      {
        value: "45%",
        label: "Reduccion de bugs de regresion",
        description:
          "Mejoras en estrategia de testing usando Vitest, Cypress, Jest y React Testing Library."
      },
      {
        value: "50%",
        label: "Aceleracion de respuesta en consultas",
        description:
          "Optimizacion de base de datos y dashboards para reporteo y analitica de nivel enterprise."
      },
      {
        value: "35%",
        label: "Incremento en engagement de usuario",
        description:
          "Entrega frontend enfocada en performance para experiencias web de gran escala con trafico real."
      }
    ],
    experience: [
      {
        company: "Apex Systems",
        role: "Desarrollador Full-Stack Senior / Lider tecnico",
        period: "nov 2024 - nov 2025",
        location: "Remoto, Mexico",
        clients: "United Airlines",
        summary:
          "Lidere la direccion frontend y la ejecucion full-stack para una plataforma de reembolsos mission-critical dentro de un ecosistema distribuido de microfrontends.",
        highlights: [
          "Redisene una plataforma de reembolsos de alto trafico con modulos desplegables de forma independiente usando React y Angular.",
          "Construí servicios backend con Node.js, Django y FastAPI para validacion de facturas, generacion documental y orquestacion de flujos.",
          "Implemente flujos operativos en tiempo real con WebSockets y APIs seguras, mejorando confiabilidad y velocidad de respuesta.",
          "Defini estandares frontend, escribi documentacion tecnica y mentoree ingenieros para aumentar velocidad y consistencia del equipo."
        ],
        stack: ["React", "Angular", "TypeScript", "Node.js", "FastAPI", "Django", "WebSockets", "AWS"]
      },
      {
        company: "Tech Mahindra",
        role: "Desarrollador Full-Stack Senior",
        period: "ene 2022 - nov 2024",
        location: "Remoto, Mexico",
        clients: "The Home Depot, Coca-Cola, Walmart",
        summary:
          "Construi y mantuve aplicaciones Vue de gran escala, servicios backend y flujos de testing para productos enterprise de clientes y herramientas internas.",
        highlights: [
          "Entregue aplicaciones en Vue 3, Pinia y Vite que soportaban mas de 1M de usuarios mensuales con fuerte optimizacion de performance.",
          "Disene interfaces responsivas, alineadas con WCAG y experiencias mobile-friendly usando Vue y Capacitor.",
          "Cree servicios backend con Node.js, Django y FastAPI para datos de producto, transacciones y flujos de autenticacion.",
          "Expandi la cobertura automatizada de calidad con Vitest, Cypress y Pytest para mejorar confianza en cada release."
        ],
        stack: ["Vue 3", "Pinia", "Vite", "Tailwind CSS", "Capacitor", "Node.js", "FastAPI", "PostgreSQL"]
      },
      {
        company: "Hexaware Technologies",
        role: "Desarrollador FrontEnd",
        period: "sep 2020 - ene 2022",
        location: "Remoto, Mexico",
        clients: "Cinepolis, Konfio",
        summary:
          "Desarrolle aplicaciones responsivas para web y mobile dentro de entornos de microfrontends colaborando con equipos enterprise y stakeholders de producto.",
        highlights: [
          "Construí experiencias en React, Angular y React Native para portales, dashboards administrativos y modulos de e-commerce.",
          "Implemente endpoints seguros en Node.js y optimice modelos de datos en MongoDB para soportar operaciones de alto volumen.",
          "Mejore accesibilidad, testing y calidad de release mediante cumplimiento WCAG y practicas automatizadas de QA.",
          "Documente estandares frontend y reforcé requisitos de seguridad y compliance entre equipos."
        ],
        stack: ["React", "Angular", "React Native", "Node.js", "Express", "MongoDB", "Jest", "AWS"]
      },
      {
        company: "Freelancer",
        role: "Desarrollador FrontEnd",
        period: "sep 2017 - sep 2020",
        location: "Remoto, Mexico",
        clients: "Axented, Globalnt",
        summary:
          "Entregue sitios de marketing, dashboards, MVPs y herramientas internas con alta fidelidad visual y soporte backend pragmatico.",
        highlights: [
          "Construí interfaces web responsivas con HTML, CSS, JavaScript, React y Angular para startups y pequenos negocios.",
          "Cree patrones frontend reutilizables con Angular y SASS para mejorar escalabilidad y reducir codigo duplicado.",
          "Integre REST APIs en aplicaciones SPA para entregar datos en tiempo real y mejor engagement.",
          "Transforme prototipos de Figma y Adobe XD en experiencias listas para produccion con tiempos de salida mas rapidos."
        ],
        stack: ["React", "Angular", "SASS", "Node.js", "Express", "MongoDB", "REST APIs", "Agile"]
      }
    ],
    featuredProject: {
      title: "Sidepocket",
      category: "Plataforma FinTech de inversion",
      summary:
        "Contribui como ingeniero frontend senior en una plataforma regulada de wealth management enfocada en experiencias digitales seguras, performance y compliance.",
      achievements: [
        "Construí interfaces de alto rendimiento con React y React Native para flujos financieros multiplataforma.",
        "Apoye funcionalidades backend en Python y Django que impulsaban dashboards seguros y reporteo orientado a cumplimiento.",
        "Fortaleci la arquitectura frontend para mejorar escalabilidad entre multiples productos de inversion."
      ]
    },
    skillGroups: [
      {
        title: "Lenguajes",
        items: ["JavaScript (ES6+)", "TypeScript", "Python"]
      },
      {
        title: "Frontend",
        items: [
          "React",
          "Next.js",
          "Angular",
          "Vue",
          "React Native",
          "Redux",
          "Zustand",
          "Tailwind CSS",
          "Material UI",
          "Bootstrap",
          "SCSS",
          "A11y"
        ]
      },
      {
        title: "Backend",
        items: [
          "Node.js",
          "Express",
          "Django",
          "FastAPI",
          "REST APIs",
          "GraphQL",
          "WebSockets",
          "Microservices",
          "JWT",
          "OAuth2"
        ]
      },
      {
        title: "Cloud y DevOps",
        items: [
          "AWS",
          "Azure",
          "Vercel",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "GitLab CI/CD",
          "Bitbucket Pipelines",
          "Railway",
          "Supabase"
        ]
      },
      {
        title: "Datos y QA",
        items: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "SQLite",
          "Jest",
          "React Testing Library",
          "Pytest",
          "Vitest",
          "Cypress",
          "Postman",
          "Swagger"
        ]
      },
      {
        title: "Colaboracion",
        items: [
          "Git",
          "GitHub",
          "GitLab",
          "Bitbucket",
          "Jira",
          "Notion",
          "Figma",
          "Adobe XD",
          "Contentful",
          "WordPress",
          "Drupal"
        ]
      }
    ],
    credentials: [
      {
        title: "W3Schools Certified React Developer",
        detail: "Completado en feb 2025"
      },
      {
        title: "Meta Frontend Developer Certification",
        detail: "En progreso"
      },
      {
        title: "AWS Certified Cloud Practitioner",
        detail: "En progreso"
      },
      {
        title: "Bachelor's Degree in Mechatronics Engineering",
        detail: "Universidad Tecnologica de Torreon - Coahuila, MX - sep 2017"
      }
    ],
    recruiterChecklist: [
      "Experiencia profunda y hands-on entregando con React, Next.js, Node.js y Python.",
      "Comodo liderando arquitectura frontend y colaborando entre backend y DevOps.",
      "Experiencia con releases cloud-native, estrategia de testing, accesibilidad y documentacion tecnica.",
      "Trayectoria solida en enterprise, SaaS, FinTech, dashboards y productos orientados a cliente."
    ],
    clientMarks: [
      {
        label: "United Airlines",
        short: "UA",
        detail: "Operacion aerolinea",
        tone: "ink"
      },
      {
        label: "The Home Depot",
        short: "HD",
        detail: "Plataformas retail",
        tone: "clay"
      },
      {
        label: "Coca-Cola",
        short: "CC",
        detail: "Entrega enterprise",
        tone: "mist"
      },
      {
        label: "Walmart",
        short: "WM",
        detail: "Escala y analitica",
        tone: "sea"
      },
      {
        label: "Cinepolis",
        short: "CP",
        detail: "Experiencia cliente",
        tone: "gold"
      },
      {
        label: "Konfio",
        short: "KF",
        detail: "Sistemas FinTech",
        tone: "ink"
      }
    ],
    technologyMarks: [
      {
        label: "React",
        short: "R",
        detail: "Interfaces",
        tone: "sea"
      },
      {
        label: "Next.js",
        short: "N",
        detail: "App Router",
        tone: "ink"
      },
      {
        label: "TypeScript",
        short: "TS",
        detail: "Frontend tipado",
        tone: "mist"
      },
      {
        label: "Node.js",
        short: "ND",
        detail: "Servicios API",
        tone: "gold"
      },
      {
        label: "Python",
        short: "PY",
        detail: "FastAPI y Django",
        tone: "clay"
      },
      {
        label: "AWS",
        short: "AWS",
        detail: "Entrega cloud",
        tone: "sea"
      }
    ]
  }
};

export function getSiteContent(locale: Locale): SiteContent {
  return siteContentByLocale[locale];
}
