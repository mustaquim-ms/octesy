export interface CapabilityPillar {
  id: "security" | "cloud" | "saas" | "mobile";
  index: string;
  title: string;
  summary: string;
  outcome: string;
  accent: string;
  stack: string[];
  deliverables: string[];
  topologyStats: {
    label: string;
    value: string;
  }[];
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  region: string;
  year: string;
  title: string;
  summary: string;
  impactMetric: string;
  secondaryMetric: string;
  image: string;
  accent: string;
  architecture: string[];
  challenge: string;
  solution: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  accent: string;
  featured?: boolean;
  items: {
    label: string;
    bdt: string;
    usd: string;
    detail: string;
  }[];
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  location: string;
  focus: string;
}

export interface TechLogoItem {
  name: string;
  logo: string;
}

export interface OctesyProduct {
  id: string;
  name: string;
  category: "Enterprise & SaaS" | "Infra & Security" | "Consumer & Civic";
  tagline: string;
  description: string;
  image: string;
  fallbackImage: string;
  accent: string;
  highlights: string[];
}

export const TECH_STACK: TechLogoItem[] = [
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
  { name: "Node.js", logo: "/logos/nodejs.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "SQL Database", logo: "/logos/sql-database.svg" },
  { name: "Supabase", logo: "/logos/supabase.svg" },
  { name: "Cloudflare", logo: "/logos/cloudflare.svg" },
  { name: "Google Cloud", logo: "/logos/googlecloud.svg" },
  { name: "Azure Databricks", logo: "/logos/azure-databricks.svg" },
  { name: "Vercel", logo: "/logos/vercel.svg" },
];

export const OCTESY_PRODUCTS: OctesyProduct[] = [
  {
    id: "echoflow",
    name: "EchoFlow Notebook",
    category: "Enterprise & SaaS",
    tagline: "Collaborative Engineering & Knowledge Workspace",
    description:
      "A high-speed technical notebook and workflow engine designed for software teams to document architectures, run structured playbooks, and synchronize sprint artifacts in real time.",
    image: "/echoflow-notebook.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#8CC63F",
    highlights: [
      "Real-time collaborative canvas",
      "Structured technical specs",
      "Instant edge sync",
    ],
  },
  {
    id: "ayojon",
    name: "Ayojon RMS",
    category: "Enterprise & SaaS",
    tagline: "Hospitality, Dining & Operations Management Suite",
    description:
      "End-to-end restaurant and hospitality management platform covering multi-branch POS billing, live kitchen display routing, inventory forecasting, and table reservation analytics.",
    image: "/ayojon-rms.png",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#FDBA21",
    highlights: [
      "Multi-branch POS & KDS",
      "Live inventory ledger",
      "Automated VAT & GST billing",
    ],
  },
  {
    id: "school-app",
    name: "School App",
    category: "Consumer & Civic",
    tagline: "Unified Campus ERP, Attendance & Parent Portal",
    description:
      "Comprehensive academic management system built for modern institutions—connecting biometric attendance, automated fee ledgers, exam grading, and parent notifications in one platform.",
    image: "/school-app.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#00D1FF",
    highlights: [
      "Smart attendance & alerts",
      "Tuition & payroll ledger",
      "Parent & teacher apps",
    ],
  },
  {
    id: "quran",
    name: "Quran Digital",
    category: "Consumer & Civic",
    tagline: "Multilingual Quranic Companion & Audio Platform",
    description:
      "Crafted with crisp typography and distraction-free reading modes, offering synchronized verse-by-verse audio recitation, Bangla and English translations, and offline bookmarking.",
    image: "/quran.png",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#8CC63F",
    highlights: [
      "Crisp Uthmani typography",
      "Offline audio sync",
      "Bangla & English tafsir",
    ],
  },
  {
    id: "octa",
    name: "Octa",
    category: "Infra & Security",
    tagline: "Distributed Cloud & API Orchestration Console",
    description:
      "Centralized developer control plane for managing multi-region microservices, edge rate limiting, automated blue/green rollouts, and unified environment secrets.",
    image: "/octa.webp",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#00D1FF",
    highlights: [
      "Multi-region deployments",
      "Edge rate-limit rules",
      "Encrypted secret vault",
    ],
  },
  {
    id: "root-pulse",
    name: "Root Pulse",
    category: "Infra & Security",
    tagline: "Zero-Trust Infrastructure Telemetry & Threat Monitor",
    description:
      "Continuous server health, p99 latency diagnostics, and adversarial intrusion monitoring giving DevOps and security teams sub-second visibility across production clusters.",
    image: "/root-pulse.png",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#FDBA21",
    highlights: [
      "Real-time anomaly alerts",
      "SSL & endpoint probes",
      "Latency heatmaps",
    ],
  },
  {
    id: "thikana",
    name: "Thikana",
    category: "Consumer & Civic",
    tagline: "Verified Real Estate, Property & Address Platform",
    description:
      "Geo-indexed property discovery and verified address management ecosystem built for Bangladesh, simplifying transparent residential and commercial listings with interactive map routing.",
    image: "/thikana.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#8CC63F",
    highlights: [
      "Verified property ledger",
      "Interactive neighborhood search",
      "Owner & broker portal",
    ],
  },
  {
    id: "helix",
    name: "Helix",
    category: "Enterprise & SaaS",
    tagline: "Modular Healthcare & Clinical Workflow Engine",
    description:
      "HIPAA-aligned digital clinical suite streamlining patient scheduling, electronic diagnostic records, pharmacy stock tracking, and encrypted teleconsultation.",
    image: "/helix.png",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#00D1FF",
    highlights: [
      "Encrypted patient records",
      "Lab & diagnostic routing",
      "Appointment automation",
    ],
  },
  {
    id: "cms",
    name: "Octesy CMS",
    category: "Enterprise & SaaS",
    tagline: "Headless Edge Content & Localization Studio",
    description:
      "Developer-first headless CMS with instant GraphQL/REST edge caching, multi-language publishing pipelines, and role-based approval workflows.",
    image: "/cms.webp",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#FDBA21",
    highlights: [
      "Edge-cached API delivery",
      "Multi-language schemas",
      "Role-based publishing",
    ],
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "security",
    index: "01",
    title: "Zero-Trust Security & Auditing",
    summary:
      "Adversarial threat modeling, penetration testing, and hardened API gateways built directly into your release pipeline.",
    outcome:
      "Eliminate lateral attack vectors and achieve continuous compliance before production traffic hits.",
    accent: "#8CC63F",
    stack: ["OWASP ASVS", "mTLS Mesh", "Cloudflare WAF", "Automated SAST"],
    deliverables: [
      "Full-stack penetration & vulnerability mapping",
      "Cryptographic key rotation & IAM boundary hardening",
      "Real-time anomaly telemetry & incident playbooks",
    ],
    topologyStats: [
      { label: "Perimeter Layers", value: "4-Stage Defense" },
      { label: "Audit Turnaround", value: "24–48 Hours" },
    ],
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud & Global Edge Systems",
    summary:
      "Multi-region distributed architecture engineered in Dhaka for ultra-low-latency execution across Asia-Pacific, Europe, and North America.",
    outcome:
      "Cut p99 response latency in half while keeping cloud compute spend predictable under traffic spikes.",
    accent: "#FDBA21",
    stack: ["Cloudflare Workers", "Google Cloud", "Kubernetes", "Terraform"],
    deliverables: [
      "Edge-cached routing & regional failover clusters",
      "Zero-downtime blue/green CI/CD pipelines",
      "Data lakehouse & Databricks analytics pipelines",
    ],
    topologyStats: [
      { label: "Global Edge Nodes", value: "300+ PoPs" },
      { label: "Availability SLA", value: "99.99%" },
    ],
  },
  {
    id: "saas",
    index: "03",
    title: "Full-Stack SaaS & Enterprise ERP",
    summary:
      "Mission-critical web ecosystems, fintech clearing engines, and multi-tenant B2B platforms crafted with crisp spatial interfaces.",
    outcome:
      "Unify fragmented legacy spreadsheets into a single sub-second operational command platform.",
    accent: "#00D1FF",
    stack: ["Next.js", "React 19", "PostgreSQL", "Node.js & Python"],
    deliverables: [
      "Multi-tenant RBAC workspaces & billing ledgers",
      "Real-time WebSocket dashboards & audit logs",
      "Interactive 3D product & architectural viewports",
    ],
    topologyStats: [
      { label: "Ledger Throughput", value: "18M+ Events/Day" },
      { label: "UI Frame Budget", value: "60 FPS Locked" },
    ],
  },
  {
    id: "mobile",
    index: "04",
    title: "Mobile & Dedicated SRE Ops",
    summary:
      "Cross-platform Flutter and React Native applications backed by 24/7 site reliability engineering and security patching.",
    outcome:
      "Ship synchronized iOS and Android experiences with biometric security and continuous uptime monitoring.",
    accent: "#93D64C",
    stack: ["Flutter", "React Native", "GraphQL", "Sentry & Prometheus"],
    deliverables: [
      "Offline-first mobile sync & encrypted local vaults",
      "Biometric passkey & hardware-backed auth flows",
      "Dedicated monthly SRE, patching & performance tuning",
    ],
    topologyStats: [
      { label: "Crash-Free Rate", value: "99.94%" },
      { label: "Release Cadence", value: "Weekly Sprints" },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-clearing",
    client: "Meridian Pay",
    sector: "Fintech Infrastructure",
    region: "Dhaka · Singapore",
    year: "2026",
    title: "High-Throughput Multi-Currency Clearing Engine",
    summary:
      "Re-architected a fragmented payment settlement gateway into an idempotent, zero-trust ledger processing cross-border merchant payouts.",
    impactMetric: "-64% p99 Settlement Latency",
    secondaryMetric: "18M+ Daily API Requests · 0 Critical CVEs",
    image: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#8CC63F",
    architecture: [
      "Node.js Cluster",
      "PostgreSQL Partitioned Ledger",
      "mTLS Gateway",
      "Redis Streams",
    ],
    challenge:
      "Legacy batch reconciliation caused 14-minute settlement delays during peak retail hours and exposed inconsistent webhook retry states.",
    solution:
      "Octesy designed an event-sourced double-entry clearing pipeline with deterministic idempotency keys, hardware-backed signing, and automated failover.",
  },
  {
    id: "cyber-sentinel",
    client: "Aegis Logistics",
    sector: "Cybersecurity & Supply Chain",
    region: "Dhaka · Rotterdam",
    year: "2026",
    title: "Cryptographic Telemetry & Fleet Access Vault",
    summary:
      "Deployed an end-to-end zero-trust perimeter and encrypted telemetry platform securing 4,200+ port and customs dispatch terminals.",
    impactMetric: "100% Lateral Breach Mitigation",
    secondaryMetric: "4,200+ Hardened Edge Endpoints",
    image: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#FDBA21",
    architecture: [
      "Zero-Trust IAM",
      "Cloudflare Access",
      "Python Threat Engine",
      "Audit Ledger",
    ],
    challenge:
      "Distributed freight partners relied on brittle VPN tunnels and shared credentials that failed international security compliance audits.",
    solution:
      "We replaced legacy VPNs with short-lived cryptographic certificates, continuous device posture checks, and an immutable compliance trail.",
  },
  {
    id: "cloud-nexus",
    client: "Vektor Analytics",
    sector: "Enterprise Cloud SaaS",
    region: "London · Dhaka",
    year: "2025",
    title: "Multi-Tenant Spatial BI & Forecasting Workspace",
    summary:
      "Built a real-time executive analytics SaaS platform combining Databricks ingestion pipelines with a 60fps interactive React workspace.",
    impactMetric: "+140% Enterprise Seat Expansion",
    secondaryMetric: "99.994% Multi-Region Uptime",
    image: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#00D1FF",
    architecture: [
      "Next.js App Router",
      "Azure Databricks",
      "Supabase RLS",
      "Edge Caching",
    ],
    challenge:
      "Enterprise customers waited up to 45 seconds for multi-million-row cohort queries to render in browser dashboards.",
    solution:
      "Octesy engineered pre-aggregated materialized edge views and streaming query hydration, dropping dashboard paint times below 320ms.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "web-ecosystems",
    name: "Web Ecosystems",
    subtitle:
      "High-contrast digital flagships, conversion engines, and interactive brand architecture.",
    accent: "#93D64C",
    items: [
      {
        label: "Portfolio & Launch System",
        bdt: "10K – 20K BDT",
        usd: "$100 – $150",
        detail:
          "Bespoke responsive architecture, Core Web Vitals tuning, and edge deployment.",
      },
      {
        label: "Startup & Growth Platform",
        bdt: "35K – 50K BDT",
        usd: "$200 – $300",
        detail:
          "Multi-page conversion funnel, interactive 3D hero accents, and CMS integration.",
      },
      {
        label: "Dynamic Corporate Hub",
        bdt: "80K – 1L BDT",
        usd: "$500 – $900",
        detail:
          "Full localization, hardened security headers, analytics, and custom API workflows.",
      },
    ],
  },
  {
    id: "engineering-saas",
    name: "Engineering & SaaS",
    subtitle:
      "Production software platforms, multi-tenant dashboards, and enterprise-grade ERP cores.",
    accent: "#FDBA21",
    featured: true,
    items: [
      {
        label: "Advanced E-Commerce Core",
        bdt: "60K – 1.5L+ BDT",
        usd: "$520 – $1.3K+",
        detail:
          "Custom checkout orchestration, inventory sync, and payment gateway hardening.",
      },
      {
        label: "SaaS & Analytics Workspace",
        bdt: "1.5L – 5L BDT",
        usd: "$1.3K – $4.3K",
        detail:
          "Multi-tenant RBAC, subscription billing, real-time telemetry, and audit logs.",
      },
      {
        label: "Enterprise ERP Architecture",
        bdt: "5L – 20L+ BDT",
        usd: "$4.3K – $17K+",
        detail:
          "Distributed microservices, custom financial ledgers, and dedicated cloud cluster.",
      },
    ],
  },
  {
    id: "mobile-support",
    name: "Mobile & Dedicated Ops",
    subtitle:
      "Native-grade mobile experiences paired with continuous security and SRE retainers.",
    accent: "#00D1FF",
    items: [
      {
        label: "Hybrid Flutter / React App",
        bdt: "1L – 3L BDT",
        usd: "$870 – $2.6K",
        detail:
          "Unified iOS & Android codebase with biometric auth and smooth 60fps gestures.",
      },
      {
        label: "Complex Distributed Systems",
        bdt: "4L – 7L+ BDT",
        usd: "$3.5K – $6K+",
        detail:
          "Offline-first sync engine, real-time geolocation/sockets, and hardware security.",
      },
      {
        label: "Monthly Maintenance & SRE",
        bdt: "5K – 15K+ BDT",
        usd: "$40 – $130 / mo",
        detail:
          "24/7 uptime monitoring, dependency patching, and monthly security audits.",
      },
    ],
  },
];

export const TEAM_COLLECTIVE: TeamMember[] = [
  {
    name: "Mustaquim Ahmad",
    role: "Founder, CTO & Principal System Architect & Designer",
    specialty: "Distributed Ledgers & Edge Compute",
    location: "Dhaka HQ",
    focus:
      "Designs multi-region failover topologies and high-throughput Node/Go backends.",
  },
  {
    name: "Sabrina Sarah",
    role: "Co-Founder, COO & Lead Product Strategist",
    specialty: "Product Strategy, UX Design & Brand Narrative",
    location: "Dhaka",
    focus:
      "Leads product strategy, threat modeling, and penetration testing for enterprise clients.",
  },
  {
    name: "Tanvir Rahman",
    role: "Co-Founder, CMO - Marketing & Growth",
    specialty: "Technical Marketing & Brand Strategy",
    location: "Dhaka HQ",
    focus:
      "Crafts beating-edge brand narratives and interactive 3D digital experiences.",
  },
  {
    name: "Asif Rahman",
    role: "Co-Founder, C00 - Operations & Delivery Lead",
    specialty: "Global Delivery, SRE Operations & Client Success",
    location: "Dhaka",
    focus:
      "Oversees global delivery, SRE operations, and client success for multi-region deployments.",
  },
];

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  location: string;
  beforeAfter: string;
  outcomeMetric: string;
  accent: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  artifact: string;
}

export interface LeadershipVoice {
  name: string;
  title: string;
  quote: string;
  focus: string;
}

export const LEADERSHIP_VOICES: LeadershipVoice[] = [
  {
    name: "Mustaquim Ahmad",
    title: "Founder & Chief Technology Officer",
    quote:
      "We founded Octesy in Dhaka to prove that a Bangladeshi software and ITaaS firm can set the global benchmark for architectural rigor. Clients do not come to us for temporary code—they partner with us for resilient digital infrastructure that compounds their competitive edge year after year.",
    focus: "ITaaS Strategy · Global Delivery · Long-Term Client Partnerships",
  },
  {
    name: "Tanvir Rahman",
    title: "Co-Founder, CMO - Marketing & Growth",
    quote:
      "Our mission is to craft a new generation of digital experiences that are not only visually compelling but also architecturally sound. By integrating security, performance, and user-centric design, we aim to redefine what it means to deliver software that truly serves its users.",
    focus: "Brand Narrative · Interactive 3D Experiences · Technical Marketing",
  },
];

export const ITAAS_MODELS = [
  {
    title: "Dedicated Engineering Pods",
    detail:
      "Cross-functional full-stack, 3D UI, and QA engineers embedded directly into your sprint cadence.",
  },
  {
    title: "Managed Cloud & SecOps",
    detail:
      "24/7 infrastructure orchestration, CI/CD hardening, and continuous vulnerability monitoring.",
  },
  {
    title: "Turnkey Product Architecture",
    detail:
      "End-to-end delivery from threat model and UI design to global multi-region launch.",
  },
];

export const ABOUT_TENETS = [
  {
    index: "01",
    title: "ITaaS Without Friction",
    description:
      "Operate with the speed of an in-house engineering department and the security discipline of a specialized cyber consultancy—without months of hiring overhead.",
  },
  {
    index: "02",
    title: "Dhaka Roots, Global Edge",
    description:
      "Engineered in Dhaka by top systems talent and deployed across 300+ edge locations worldwide for instant execution across APAC, Europe, and North America.",
  },
  {
    index: "03",
    title: "Security as Substrate",
    description:
      "Every schema, API gateway, and deployment pipeline begins with threat modeling, mTLS boundaries, and automated verification.",
  },
];

export const COMPANY_MILESTONES = [
  { label: "Bangladeshi ITaaS Firm", value: "Est. 2022" },
  { label: "Production Systems Shipped", value: "42+" },
  { label: "Global Regions Served", value: "APAC · EU · US" },
  { label: "Security Audit Pass Rate", value: "100%" },
];

export const DELIVERY_PROCESS: ProcessStage[] = [
  {
    step: "01",
    title: "Threat & System Discovery",
    duration: "Days 1–5",
    summary:
      "We audit existing infrastructure, map attack surfaces, benchmark p99 latency, and lock concrete business KPIs before writing production code.",
    artifact: "360° Architecture & Risk Brief",
  },
  {
    step: "02",
    title: "Spatial & Core Blueprint",
    duration: "Week 2",
    summary:
      "Principal architects finalize database schemas, zero-trust IAM policies, and interactive 3D/UI prototypes so every stakeholder aligns visually.",
    artifact: "Interactive Prototype & Schema Spec",
  },
  {
    step: "03",
    title: "Hardened Sprint Execution",
    duration: "Weeks 3–8",
    summary:
      "Weekly production builds deployed to isolated staging edges with automated security scanning, load tests, and direct engineer Slack/Linear sync.",
    artifact: "Weekly Verifiable Staging Builds",
  },
  {
    step: "04",
    title: "Edge Launch & SRE Care",
    duration: "Ongoing",
    summary:
      "Zero-downtime cutover backed by 24/7 telemetry, automated failover verification, and continuous dependency and penetration auditing.",
    artifact: "Production SLA & Telemetry Runbook",
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "meridian-review",
    quote:
      "Before Octesy, our cross-border batch clearing stalled for 14 minutes during peak volume. Their architects rebuilt our settlement core into an idempotent real-time ledger—cutting p99 latency by 64% and passing external penetration audits with zero critical findings.",
    author: "Tanvir Hossain",
    role: "Chief Technology Officer",
    organization: "Meridian Pay",
    location: "Dhaka · Singapore",
    beforeAfter:
      "14-min batch settlement delays → sub-second idempotent clearing",
    outcomeMetric: "-64% p99 Latency",
    accent: "#8CC63F",
  },
  {
    id: "aegis-review",
    quote:
      "Managing 4,200 port dispatch terminals over legacy VPNs failed our European partner compliance checks. Octesy replaced the entire access layer with short-lived cryptographic certificates and gave our ops team clear visibility across every terminal.",
    author: "Hendrik Van Der Berg",
    role: "VP of Infrastructure Security",
    organization: "Aegis Logistics",
    location: "Rotterdam",
    beforeAfter: "Brittle legacy VPN tunnels → 4,200 zero-trust edge endpoints",
    outcomeMetric: "100% Audit Pass",
    accent: "#FDBA21",
  },
  {
    id: "vektor-review",
    quote:
      "Our enterprise BI dashboards used to freeze for 40+ seconds on multi-million-row cohort queries. Octesy engineered pre-aggregated edge views and a clean spatial workspace that drove 140% net seat expansion among our institutional accounts.",
    author: "Claire Pemberton",
    role: "Head of Product Engineering",
    organization: "Vektor Analytics",
    location: "London",
    beforeAfter: "45s query timeouts → 320ms streaming workspace hydration",
    outcomeMetric: "+140% Seat Growth",
    accent: "#00D1FF",
  },
];

export const AUDIT_DELIVERABLES = [
  {
    index: "01",
    title: "Vulnerability Security Map",
    description:
      "Deep surface scan of exposed endpoints, TLS cipher hygiene, CORS/CSP posture, and auth boundaries.",
  },
  {
    index: "02",
    title: "Network Latency Analysis",
    description:
      "Global TTFB and edge routing diagnostics measuring payload bottlenecks across key regions.",
  },
  {
    index: "03",
    title: "Competitor SEO Scorecard",
    description:
      "Structured Core Web Vitals, crawlability, and schema indexing benchmarked against category leaders.",
  },
  {
    index: "04",
    title: "Traffic-Light Action Report",
    description:
      "Prioritized Red / Amber / Green remediation roadmap delivered as a clean executive PDF.",
  },
];
