export const GITHUB_URL = "https://github.com/roshanmvarghese";
export const LINKEDIN_URL = "https://www.linkedin.com/in/roshan-m-varghese/";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: "champagne" | "blue" | "emerald" | "titanium";
  featured?: boolean;
  isCompanyProject?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  mockupLabel?: string;
}

export const profile = {
  name: "Roshan M Varghese",
  shortName: "ROSHAN",
  role: "Full-Stack, AI-Integrated & Enterprise Application Developer",
  tagline:
    "Building AI-integrated websites, web apps, e-commerce platforms & enterprise systems in any language.",
  location: "Kottayam, Kerala, India",
  email: "roshanmvarghese129@gmail.com",
  phone: "8301864968",
  phoneFormatted: "+91 83018 64968",
  linkedin: LINKEDIN_URL,
  github: GITHUB_URL,
  summary:
    "Adaptable polyglot Software Developer experienced across any programming language and modern stack—delivering AI-integrated web applications, e-commerce platforms, custom client websites, and business-critical enterprise systems (LIMS, QMS, CRM, SI). Strong foundation in ASP.NET Core, C#, Node.js, PostgreSQL, REST APIs, and Docker.",
};

export const impactMetrics = [
  {
    value: 20,
    suffix: "%",
    label: "Higher System Uptime",
    detail: "Improved reliability & resilience via performance optimization",
    fill: 84,
  },
  {
    value: 25,
    suffix: "%",
    label: "Faster SQL Queries",
    detail: "Database tuning across Enterprise LIMS workloads",
    fill: 90,
  },
  {
    value: 10,
    suffix: "%",
    label: "Lower Operational Cost",
    detail: "Achieved through end-to-end workflow automation",
    fill: 72,
  },
  {
    value: 4,
    suffix: "+",
    label: "Enterprise Domains",
    detail: "LIMS, QMS, CRM & SI including UAE client deployments",
    fill: 88,
  },
];

export const skillCategories = [
  {
    title: "Polyglot Languages",
    subtitle: "Adaptable across any language or runtime",
    items: ["C#", "VB.NET", "JavaScript / TypeScript", "Python", "SQL", "Any Stack"],
    highlight: "Any Language",
  },
  {
    title: "AI & Intelligent Systems",
    subtitle: "Practical AI embedded directly into products",
    items: [
      "AI / LLM Integration",
      "Smart Assistants & Chatbots",
      "Workflow Automation",
      "AI-Enhanced Search",
    ],
    highlight: "AI-Ready",
  },
  {
    title: "Web, Apps & E-Commerce",
    subtitle: "High-converting storefronts & web platforms",
    items: [
      "Custom Websites",
      "Full-Stack Web Apps",
      "E-Commerce Platforms",
      "Next.js / React",
      "ASP.NET Core",
      "Express.js",
    ],
    highlight: "Full-Stack",
  },
  {
    title: "Databases",
    subtitle: "High-throughput relational architecture",
    items: ["MS SQL Server", "PostgreSQL", "MySQL", "Query Optimization"],
    highlight: "25% Faster",
  },
  {
    title: "DevOps & Tooling",
    subtitle: "Containerization & cloud readiness",
    items: ["Docker", "Git", "Postman", "Visual Studio", "Microsoft Azure"],
    highlight: "Cloud Ready",
  },
  {
    title: "Architecture & Practices",
    subtitle: "Built for real-world scale",
    items: [
      "RESTful APIs",
      "System Integration (SI)",
      "OOP",
      "Containerization",
      "Agile Delivery",
      "UI/UX Enhancement",
    ],
    highlight: "Enterprise",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "svonco",
    title: "SVONCO",
    category: "Featured Web Project",
    badge: "Web Platform",
    subtitle: "Precision Digital Web Experience",
    description:
      "Modern full-stack web application engineered for speed, fluid motion choreography, and responsive cross-platform usability across desktop, tablet, and mobile.",
    highlights: [
      "Responsive cross-platform interface",
      "Fluid motion & visual hierarchy",
      "Production edge deployment",
    ],
    stack: ["Web Architecture", "Responsive UI", "Motion Design", "Modern Web"],
    accent: "champagne",
    featured: true,
    liveUrl: "https://svonco.vercel.app/",
    githubUrl: GITHUB_URL,
    mockupLabel: "SVONCO Digital Platform",
  },
  {
    id: "clarity",
    title: "Clarity — Anti-Drug Initiative",
    category: "Featured Web Project",
    badge: "Social Impact",
    subtitle: "Public Awareness & Community Platform",
    description:
      "Purpose-driven awareness and community outreach web platform crafted for effortless accessibility, editorial clarity, and fast mobile-first engagement.",
    highlights: [
      "Mobile-first inclusive UX",
      "High-clarity editorial layout",
      "Cross-browser compatibility",
    ],
    stack: ["Frontend Engineering", "Accessibility", "Cross-Platform UI", "Modern Web"],
    accent: "blue",
    featured: true,
    liveUrl: "https://clarity-anti-drug-initiative.vercel.app/",
    githubUrl: GITHUB_URL,
    mockupLabel: "Clarity Awareness Hub",
  },
  {
    id: "kulathumkal",
    title: "Kulathumkal Industries",
    category: "Client Website",
    badge: "Client Delivery",
    subtitle: "Commercial & Industrial Brand Presence",
    description:
      "Bespoke client website designed and delivered to elevate industrial brand authority, showcase capabilities, and streamline client inquiries across all devices.",
    highlights: [
      "Tailored commercial brand identity",
      "Conversion-focused inquiry flow",
      "Optimized for mobile, tablet & desktop",
    ],
    stack: ["Client Delivery", "Brand UI/UX", "Performance Optimization", "Web Engineering"],
    accent: "emerald",
    featured: true,
    liveUrl: "https://kulathumkal-industries.vercel.app/",
    githubUrl: GITHUB_URL,
    mockupLabel: "Kulathumkal Commercial Portal",
  },
  {
    id: "enterprise-suite",
    title: "Enterprise Systems Portfolio",
    category: "Company Project • LQMS",
    badge: "LIMS • QMS • CRM • SI",
    subtitle: "Multi-Domain Business Operations Suite",
    description:
      "Enterprise-grade applications across Laboratory, Quality, Customer Relationship, and System Integration domains—supporting multi-client and international UAE deployments.",
    highlights: [
      "API-driven multi-system integration",
      "Automated reporting & workflow digitization",
      "International deployments (UAE region)",
    ],
    stack: ["C#", "VB.NET", "MS SQL Server", "REST APIs", "System Integration"],
    accent: "titanium",
    isCompanyProject: true,
  },
  {
    id: "enterprise-lims",
    title: "Enterprise LIMS & Client Portal",
    category: "Company Project • LQMS",
    badge: "25% Faster Queries",
    subtitle: "Laboratory Management & Real-Time Reporting",
    description:
      "Scalable laboratory information management system featuring role-based authentication, RESTful APIs, real-time client report tracking, and executive operational dashboards.",
    highlights: [
      "25% query performance improvement",
      "Role-based auth & client portal",
      "Operational insights dashboard",
    ],
    stack: ["ASP.NET Core", "C#", "VB.NET", "MS SQL Server", "REST APIs"],
    accent: "champagne",
    isCompanyProject: true,
  },
  {
    id: "scalable-backend",
    title: "Containerized Backend System",
    category: "Company & Architecture",
    badge: "Node.js + Docker",
    subtitle: "Modular API & PostgreSQL Infrastructure",
    description:
      "High-maintainability backend architecture built with modular Express.js services, relational PostgreSQL schema design, and Docker containerization for consistent deployments.",
    highlights: [
      "Modular RESTful service layer",
      "Scalable PostgreSQL architecture",
      "Consistent Dockerized environments",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Docker", "REST APIs"],
    accent: "blue",
    isCompanyProject: true,
  },
];

export const services = [
  {
    id: "ai-integration",
    number: "01",
    title: "AI Integration & Smart Automation",
    description:
      "Embed practical AI capabilities—conversational assistants, LLM APIs, automated document/data workflows, and intelligent recommendations—into new or existing products.",
    deliverables: [
      "Custom AI chatbots & assistant flows",
      "LLM API & smart search integration",
      "Automated AI-driven business pipelines",
    ],
  },
  {
    id: "ecommerce",
    number: "02",
    title: "E-Commerce Platforms",
    description:
      "End-to-end online stores and commercial platforms built for fast browsing, secure checkout workflows, inventory management, and AI-assisted discovery.",
    deliverables: [
      "Custom storefronts & product catalogs",
      "Cart, payment & order tracking integration",
      "CRM & inventory backend synchronization",
    ],
  },
  {
    id: "custom-web",
    number: "03",
    title: "Websites & Full-Stack Web Apps",
    description:
      "Apple-grade responsive websites and interactive web applications engineered for brand authority, smooth Framer Motion experiences, and cross-platform speed.",
    deliverables: [
      "Custom UI/UX across mobile, tablet & desktop",
      "Scalable SaaS portals & client dashboards",
      "SEO & Core Web Vitals optimization",
    ],
  },
  {
    id: "polyglot-dev",
    number: "04",
    title: "Any-Language Project Delivery",
    description:
      "Language-agnostic engineering—capable of building, extending, or rescuing projects in whatever programming language or framework your product requires.",
    deliverables: [
      "C#, VB.NET, Node.js, TypeScript, Python & more",
      "Seamless onboarding onto existing codebases",
      "Clean, modular, maintainable architecture",
    ],
  },
  {
    id: "enterprise-apps",
    number: "05",
    title: "Enterprise Systems (LIMS / QMS / CRM)",
    description:
      "Mission-critical business software architecture and modernization using ASP.NET Core, C#, and SQL Server for high-reliability operations.",
    deliverables: [
      "Role-based access & audit workflows",
      "Real-time reporting portals & dashboards",
      "Legacy .NET / enterprise modernization",
    ],
  },
  {
    id: "api-backend",
    number: "06",
    title: "System Integration, APIs & Docker",
    description:
      "Connecting siloed systems through secure RESTful APIs, tuned PostgreSQL/SQL Server databases, and Dockerized cloud deployments.",
    deliverables: [
      "Cross-system REST API pipelines (-10% cost)",
      "SQL query & index tuning (+25% speed)",
      "Dockerized & Azure-ready infrastructure",
    ],
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "LQMS Software Solutions",
    location: "Kottayam, Kerala",
    period: "May 2024 – Present",
    points: [
      "Developed and maintained enterprise applications across LIMS, QMS, CRM, and System Integration (SI) domains.",
      "Built scalable backend systems using C#, VB.NET, ASP.NET Core, and MS SQL Server.",
      "Designed and implemented RESTful APIs enabling seamless multi-system data exchange.",
      "Automated business workflows, reducing operational costs by 10%, and boosted system uptime by 20%.",
      "Enhanced UI/UX for workflow efficiency and adopted Node.js, PostgreSQL, and Docker for modern services.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (Integrated)",
    institution: "Saintgits College of Engineering, Kottayam",
    period: "Aug 2019 – Dec 2024",
    detail: "Postgraduate",
  },
  {
    degree: "Higher Secondary Education — Computer Science",
    institution: "Don Bosco School, Puthuppally",
    period: "Completed",
    detail: "Computer Science Stream",
  },
];

export const leadership = [
  {
    title: "Head — FOSS Club",
    subtitle: "Led open-source initiatives, developer workshops, and peer technical communities.",
  },
  {
    title: "Event Head — Samyuktha 7.0",
    subtitle: "Directed technical & operational execution for a National Level Fest.",
  },
  {
    title: "Volunteer — IEDC Summit",
    subtitle: "Supported Kerala Startup Mission's flagship innovation and entrepreneurship summit.",
  },
];
