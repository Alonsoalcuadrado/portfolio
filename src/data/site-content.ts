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

export const personalProfile = {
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
  ] satisfies ContactLink[],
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
};

export const heroStats: Stat[] = [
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
];

export const heroPillars = [
  "Frontend Architecture",
  "API Systems",
  "Cloud Delivery"
];

export const services: Service[] = [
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
];

export const impactMetrics: ImpactMetric[] = [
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
];

export const experience: ExperienceItem[] = [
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
    stack: [
      "React",
      "Angular",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "Django",
      "WebSockets",
      "AWS"
    ]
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
    stack: [
      "Vue 3",
      "Pinia",
      "Vite",
      "Tailwind CSS",
      "Capacitor",
      "Node.js",
      "FastAPI",
      "PostgreSQL"
    ]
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
    stack: [
      "React",
      "Angular",
      "React Native",
      "Node.js",
      "Express",
      "MongoDB",
      "Jest",
      "AWS"
    ]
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
    stack: [
      "React",
      "Angular",
      "SASS",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Agile"
    ]
  }
];

export const featuredProject = {
  title: "Sidepocket",
  category: "FinTech Investment Platform",
  summary:
    "Contributed as a senior frontend engineer on a regulated wealth management platform focused on secure digital experiences, performance, and compliance.",
  achievements: [
    "Built high-performance interfaces with React and React Native for cross-platform financial workflows.",
    "Supported Python and Django backend features powering secure dashboards and compliance-oriented reporting.",
    "Strengthened frontend architecture to improve scalability across multiple investment products."
  ]
};

export const skillGroups: SkillGroup[] = [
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
];

export const credentials: Credential[] = [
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
];

export const recruiterChecklist = [
  "Deep hands-on React, Next.js, Node.js, and Python delivery experience.",
  "Comfortable leading frontend architecture and collaborating across backend and DevOps.",
  "Experienced with cloud-native releases, testing strategy, accessibility, and technical documentation.",
  "Strong track record across enterprise, SaaS, FinTech, dashboards, and customer-facing products."
];

export const clientMarks: LogoMark[] = [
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
];

export const technologyMarks: LogoMark[] = [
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
];
