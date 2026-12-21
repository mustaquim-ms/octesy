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

export interface TelemetryMetric {
  label: string;
  before: string;
  after: string;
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
  beforeLabel: string;
  afterLabel: string;
  telemetryComparison: TelemetryMetric[];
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

export interface EstimatorModule {
  id: string;
  name: string;
  category: string;
  bdtMin: number;
  bdtMax: number;
  usdMin: number;
  usdMax: number;
  weeks: number;
  recommendedTier: string;
  deliverable: string;
}

export interface ConfiguredScope {
  tier: string;
  velocity: "standard" | "accelerated";
  modules: string[];
  bdtRange: string;
  usdRange: string;
  timelineWeeks: string;
  summaryText: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  location: string;
  focus: string;
  image: string;
  fallbackImage?: string;
}

export interface TechLogoItem {
  name: string;
  logo: string;
}

export interface OctesyProduct {
  id: string;
  name: string;
  slug: string;
  frame: "desktop" | "mobile";
  category: "Enterprise & SaaS" | "Infra & Security" | "Consumer & Civic";
  tagline: string;
  description: string;
  image: string;
  fallbackImage: string;
  accent: string;
  highlights: string[];
  stack: string[];
  latencyMetric: string;
  availabilityMetric: string;
  deploymentModel: string;
  architectureSummary: string;
  edition?: string;
  modules?: {
    title: string;
    detail: string;
  }[];
  beforeLabel: string;
  afterLabel: string;
  telemetryComparison: TelemetryMetric[];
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
    id: "quran",
    name: "Raudatul Quran",
    slug: "quran.octesy.com",
    frame: "desktop",
    category: "Consumer & Civic",
    tagline: "Multilingual Quranic Companion & Audio Platform",
    description:
      "Crafted with crisp Uthmani typography and distraction-free reading modes, offering synchronized verse-by-verse audio recitation, Bangla and English translations, tafsir, and offline bookmarking.",
    image: "/quran.png",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#7ed957",
    highlights: [
      "Crisp Uthmani typography",
      "Offline verse audio sync",
      "Bangla & English tafsir",
    ],
    stack: ["Next.js", "PWA Cache", "AudioWorklet", "Cloudflare CDN"],
    latencyMetric: "60ms Recitation Seek",
    availabilityMetric: "Offline PWA Ready",
    deploymentModel: "Global CDN Edge PWA",
    architectureSummary:
      "Glyph-accurate vector font subsetting paired with byte-range audio streaming and IndexedDB ayah caching so readers experience seamless playback even on low-bandwidth mobile connections.",
    beforeLabel: "Heavy Scanned PDF Viewers",
    afterLabel: "Vector Uthmani + Edge Audio",
    telemetryComparison: [
      {
        label: "Initial Mushaf Payload",
        before: "48 MB PDF download",
        after: "380 KB crisp vectors",
      },
      {
        label: "Audio Seek Latency",
        before: "3.4s buffering",
        after: "60ms range stream",
      },
      {
        label: "Offline Availability",
        before: "Unavailable offline",
        after: "Full chapter caching",
      },
    ],
  },
  {
    id: "counted",
    name: "Counted",
    slug: "counted.octesy.com",
    frame: "desktop",
    category: "Enterprise & SaaS",
    edition: "v1.0.0 · Precision Edition · Local / Offline Capable",
    tagline: "Every One. Every hour.",
    description:
      "An enterprise workforce attendance, geolocation and kiosk verification, rolling shift scheduling, and statutory BDT payroll platform built by Octesy Bangladesh Ltd. Tracks every shift accurately with tamper-evident records across web, installable PWA, and Windows desktop (.exe).",
    image: "/counted.png",
    fallbackImage: "/src/assets/images/octesy_og_card_1797703302047.jpg",
    accent: "#7ed957",
    highlights: [
      "16 integrated HR & ops modules",
      "Statutory BDT payroll & SHA-256 hash lock",
      "Offline PWA & Windows desktop (.exe)",
    ],
    modules: [
      {
        title: "16 Integrated Modules",
        detail: "Attendance, leaves, HR, expenses, helpdesk, IT assets & KPIs.",
      },
      {
        title: "3-Month Shift Roster",
        detail: "Rolling shift plans, swaps, handoffs & overtime budgets.",
      },
      {
        title: "BDT Payroll & Hash Lock",
        detail: "NBR tax, PF, bonuses & tamper-evident SHA-256 snapshots.",
      },
      {
        title: "AES-256-GCM Backups",
        detail: "Encrypted export/restore, audit logs & RBAC access control.",
      },
      {
        title: "Bilingual & Dual Theme",
        detail: "Full English & বাংলা UI with light and dark workspaces.",
      },
      {
        title: "Offline PWA & Desktop",
        detail: "Queued offline punches with web install and Windows .exe.",
      },
    ],
    stack: ["React 19", "TypeScript", "Tailwind v4", "Express", "Firebase"],
    latencyMetric: "SHA-256 Hash Locked",
    availabilityMetric: "Web · PWA · Windows .exe",
    deploymentModel: "Offline-First Enterprise Suite",
    architectureSummary:
      "Engineered by Octesy Bangladesh Ltd. with queued offline attendance punches, geolocation and kiosk verification, immutable SHA-256 payroll snapshots, and encrypted AES-256-GCM backup/restore pipelines guarded by role-based access control.",
    beforeLabel: "Spreadsheets & Paper Punch Cards",
    afterLabel: "Counted Precision Edition",
    telemetryComparison: [
      {
        label: "Payroll Audit Integrity",
        before: "Editable Excel sheets",
        after: "SHA-256 hash-locked runs",
      },
      {
        label: "Offline Punch Capture",
        before: "Lost during outages",
        after: "Queued PWA + .exe sync",
      },
      {
        label: "Shift & Overtime Planning",
        before: "Weekly ad-hoc chats",
        after: "3-month rolling roster",
      },
    ],
  },
  {
    id: "echoflow",
    name: "EchoFlow",
    slug: "echoflow.octesy.com",
    frame: "desktop",
    category: "Enterprise & SaaS",
    tagline: "Collaborative Engineering & Knowledge Workspace",
    description:
      "A high-speed technical notebook and workflow engine designed for software teams to document architectures, run structured playbooks, and synchronize sprint artifacts in real time.",
    image: "/echoflow-notebook.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#7ed957",
    highlights: [
      "Real-time collaborative canvas",
      "Structured technical specs",
      "Instant edge sync",
    ],
    stack: ["Next.js", "CRDT Sync", "PostgreSQL", "Edge WebSockets"],
    latencyMetric: "18ms Sync",
    availabilityMetric: "99.99% Uptime",
    deploymentModel: "Multi-Tenant Edge Cloud",
    architectureSummary:
      "Built on conflict-free replicated data types (CRDTs) with optimistic local writes and encrypted workspace snapshots replicated across Cloudflare Edge.",
    beforeLabel: "Fragmented Wikis & Stale Docs",
    afterLabel: "EchoFlow CRDT Edge Engine",
    telemetryComparison: [
      {
        label: "Collaboration Sync",
        before: "1.8s polling lag",
        after: "18ms WebSocket CRDT",
      },
      {
        label: "Doc Load (TTFB)",
        before: "920ms origin fetch",
        after: "42ms edge hydration",
      },
      {
        label: "Audit Version History",
        before: "Manual exports",
        after: "Immutable diff ledger",
      },
    ],
  },
  {
    id: "thikana",
    name: "Thikana",
    slug: "thikana.octesy.com",
    frame: "mobile",
    category: "Consumer & Civic",
    tagline: "Verified Real Estate, Property & Address Platform",
    description:
      "Geo-indexed property discovery and verified address management ecosystem built for Bangladesh, simplifying transparent residential and commercial listings with interactive map routing.",
    image: "/thikana.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#7ed957",
    highlights: [
      "Verified property ledger",
      "Interactive neighborhood search",
      "Owner & broker portal",
    ],
    stack: ["React Native", "PostGIS", "Mapbox Vector", "Node.js"],
    latencyMetric: "85ms Spatial Query",
    availabilityMetric: "Verified Parcel Pins",
    deploymentModel: "Mobile-First Civic Engine",
    architectureSummary:
      "Backed by PostGIS spatial R-tree indexes and multi-step title/phone verification, Thikana eliminates duplicate broker spam while snapping every building pin accurately inside Dhaka and major hubs.",
    beforeLabel: "Duplicate Broker Classifieds",
    afterLabel: "Thikana Geo-Verified Ledger",
    telemetryComparison: [
      {
        label: "Address Pin Accuracy",
        before: "Text-only street hints",
        after: "3m GPS + polygon lock",
      },
      {
        label: "Duplicate Listing Spam",
        before: "38% repeat posts",
        after: "0% parcel deduplication",
      },
      {
        label: "Map Bounding Search",
        before: "2.4s page reloads",
        after: "85ms viewport tiling",
      },
    ],
  },
  {
    id: "ayojon",
    name: "Ayojon",
    slug: "ayojon.octesy.com",
    frame: "desktop",
    category: "Enterprise & SaaS",
    tagline: "Hospitality, Dining & Multi-Branch POS Suite",
    description:
      "End-to-end restaurant and hospitality management platform covering multi-branch POS billing, live kitchen display routing, inventory forecasting, VAT automation, and reservation analytics.",
    image: "/ayojon-rms.png",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#ffb423",
    highlights: [
      "Multi-branch POS & KDS",
      "Live inventory ledger",
      "Automated VAT & GST billing",
    ],
    stack: ["React 19", "Node.js", "PostgreSQL", "Offline IndexedDB"],
    latencyMetric: "35ms Ticket Route",
    availabilityMetric: "100% Offline-Resilient",
    deploymentModel: "Hybrid POS + Cloud HQ",
    architectureSummary:
      "Local-first counter POS queues orders even during ISP outages and reconciles stock deductions atomically with centralized branch dashboards once connectivity restores.",
    beforeLabel: "Paper Tickets & Manual Stock",
    afterLabel: "Ayojon Automated Multi-Branch Core",
    telemetryComparison: [
      {
        label: "KDS Order Routing",
        before: "4 min paper walk",
        after: "35ms real-time display",
      },
      {
        label: "Inventory Variance",
        before: "11% shrinkage/mo",
        after: "< 0.8% automated BOM",
      },
      {
        label: "Tax Reconciliation",
        before: "6 hrs monthly sheet",
        after: "Instant NBR-ready CSV",
      },
    ],
  },
  {
    id: "school-app",
    name: "School App",
    slug: "campus.octesy.com",
    frame: "desktop",
    category: "Consumer & Civic",
    tagline: "Unified Campus ERP, Attendance & Parent Portal",
    description:
      "Comprehensive academic management system built for modern institutions—connecting biometric attendance, automated fee ledgers, exam grading, and instant parent notifications in one platform.",
    image: "/school-app.png",
    fallbackImage: "/src/assets/images/case_cloud_nexus_1797576266306.jpg",
    accent: "#7ed957",
    highlights: [
      "Smart attendance & alerts",
      "Tuition & payroll ledger",
      "Parent & teacher apps",
    ],
    stack: ["TypeScript", "Flutter", "Supabase", "SMS/Push Gateway"],
    latencyMetric: "< 1.2s Alert Dispatch",
    availabilityMetric: "99.98% Term Peak",
    deploymentModel: "Managed Institutional SaaS",
    architectureSummary:
      "Direct hardware webhook bridges ingest RFID/biometric gate scans and immediately dispatch verified push and SMS notifications to guardians with zero manual CSV imports.",
    beforeLabel: "Registers & Delayed Fee Notices",
    afterLabel: "Unified Campus Portal & Ledger",
    telemetryComparison: [
      {
        label: "Guardian Notification",
        before: "Next-day phone tree",
        after: "1.2s gate scan push",
      },
      {
        label: "Fee Receipt Settlement",
        before: "Manual bank slip check",
        after: "Instant digital reconciliation",
      },
      {
        label: "Report Card Generation",
        before: "2 weeks manual entry",
        after: "1-click weighted grading",
      },
    ],
  },
  {
    id: "cms",
    name: "Octesy CMS",
    slug: "cms.octesy.com",
    frame: "desktop",
    category: "Enterprise & SaaS",
    tagline: "Headless Edge Content & Localization Studio",
    description:
      "Developer-first headless CMS with instant GraphQL and REST edge caching, multi-language publishing pipelines, typed schemas, and role-based approval workflows.",
    image: "/cms.webp",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#ffb423",
    highlights: [
      "Edge-cached API delivery",
      "Multi-language schemas",
      "Role-based publishing",
    ],
    stack: ["TypeScript", "GraphQL Edge", "Supabase", "Webhook Revalidation"],
    latencyMetric: "22ms API Edge Hit",
    availabilityMetric: "Instant Purge Hooks",
    deploymentModel: "Global Headless Content Mesh",
    architectureSummary:
      "Typed schema builders generate automatic TypeScript SDKs for frontend clients and push surrogate-key cache invalidations globally within 300ms of editorial publish.",
    beforeLabel: "Bloated Monolithic Plugins",
    afterLabel: "Octesy Edge Headless Core",
    telemetryComparison: [
      {
        label: "API Response Time",
        before: "780ms DB query",
        after: "22ms edge cache",
      },
      {
        label: "Security Surface",
        before: "20+ unpatched plugins",
        after: "Zero-plugin core API",
      },
      {
        label: "Localization Rollout",
        before: "Cloned separate sites",
        after: "Unified locale fallback",
      },
    ],
  },
  {
    id: "octa",
    name: "Octaguard",
    slug: "octaguard.octesy.com",
    frame: "desktop",
    category: "Infra & Security",
    tagline: "Zero-Trust Access, Edge Gateway & Policy Shield",
    description:
      "Hardened perimeter security and identity guard platform protecting cloud workloads, APIs, and distributed teams with ephemeral access leases, WAF automation, and encrypted secret rotation.",
    image: "/octa.webp",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#7ed957",
    highlights: [
      "Zero-trust identity gateway",
      "Edge rate-limit & WAF rules",
      "Encrypted KMS secret vault",
    ],
    stack: ["Go", "mTLS Mesh", "Cloudflare WAF", "KMS Vault"],
    latencyMetric: "12s Policy Propagate",
    availabilityMetric: "Zero-Trust Enforced",
    deploymentModel: "Dedicated Security Control Plane",
    architectureSummary:
      "Short-lived mTLS certificates, continuous device posture checks, and automated edge quarantine rules replace brittle VPNs and static credentials across multi-region deployments.",
    beforeLabel: "Shared VPNs & Static Keys",
    afterLabel: "Octaguard Zero-Trust Perimeter",
    telemetryComparison: [
      {
        label: "Access Lease Lifespan",
        before: "Long-lived shared certs",
        after: "15-min ephemeral tokens",
      },
      {
        label: "Policy Rollout Time",
        before: "28 mins manual ACL",
        after: "12s global edge push",
      },
      {
        label: "Credential Exposure",
        before: "Static .env secrets",
        after: "Rotated KMS envelopes",
      },
    ],
  },
  {
    id: "root-pulse",
    name: "RootPulse",
    slug: "rootpulse.octesy.com",
    frame: "desktop",
    category: "Infra & Security",
    tagline: "Real-Time Infrastructure Telemetry & Uptime Monitor",
    description:
      "Continuous server health, p99 latency diagnostics, SSL expiry tracking, and anomaly alerting giving engineering and security teams sub-second visibility across production clusters.",
    image: "/root-pulse.png",
    fallbackImage: "/src/assets/images/case_fintech_core_1797576265550.jpg",
    accent: "#ffb423",
    highlights: [
      "Real-time anomaly alerts",
      "SSL & endpoint probes",
      "Latency heatmaps",
    ],
    stack: ["Python", "ClickHouse", "WebSockets", "eBPF Probes"],
    latencyMetric: "250ms Alert Fire",
    availabilityMetric: "300+ Synthetic PoPs",
    deploymentModel: "Zero-Trust SaaS Telemetry",
    architectureSummary:
      "Lightweight kernel-level telemetry probes stream compressed metric frames to ClickHouse time-series partitions, correlating CPU spikes, SSL expiries, and brute-force IP clusters instantaneously.",
    beforeLabel: "Post-Incident Log Grepping",
    afterLabel: "RootPulse Real-Time Telemetry",
    telemetryComparison: [
      {
        label: "Incident Detection",
        before: "19 mins user reports",
        after: "250ms synthetic probe",
      },
      {
        label: "Log Query Latency",
        before: "42s full scan",
        after: "110ms columnar index",
      },
      {
        label: "WAF Block Propagation",
        before: "Manual Cloudflare rule",
        after: "Automated IP quarantine",
      },
    ],
  },
  {
    id: "helix",
    name: "Octesy Helix EDR",
    slug: "helix.octesy.com",
    frame: "desktop",
    category: "Infra & Security",
    tagline: "Endpoint Detection, Response & Threat Containment",
    description:
      "Autonomous endpoint detection and response (EDR) platform built for corporate fleets—monitoring process trees, detecting lateral intrusion patterns, and isolating compromised hosts in real time.",
    image: "/helix.png",
    fallbackImage: "/src/assets/images/case_cyber_sentinel_1797576267944.jpg",
    accent: "#7ed957",
    highlights: [
      "Behavioral threat detection",
      "Instant host isolation",
      "Tamper-proof forensic trails",
    ],
    stack: ["Rust Agent", "eBPF Telemetry", "ClickHouse", "AES-256 Vault"],
    latencyMetric: "< 1.5s Host Isolation",
    availabilityMetric: "Win · macOS · Linux",
    deploymentModel: "Enterprise Fleet EDR Cloud",
    architectureSummary:
      "A lightweight signed endpoint agent streams behavioral telemetry and kernel events into the Helix correlation engine, automatically flagging suspicious executions, quarantining malicious processes, and sealing forensic snapshots for compliance reviews.",
    beforeLabel: "Reactive Signature Antivirus",
    afterLabel: "Helix Autonomous EDR Mesh",
    telemetryComparison: [
      {
        label: "Threat Containment",
        before: "Hours of manual triage",
        after: "< 1.5s automated isolate",
      },
      {
        label: "Agent Resource Footprint",
        before: "Heavy 400MB+ scanners",
        after: "Ultra-light Rust daemon",
      },
      {
        label: "Forensic Integrity",
        before: "Editable local logs",
        after: "Signed immutable timeline",
      },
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
    beforeLabel: "Legacy Batch Reconciliation",
    afterLabel: "Event-Sourced Clearing Mesh",
    telemetryComparison: [
      {
        label: "Settlement Clear Window",
        before: "14 mins batch cron",
        after: "410ms event stream",
      },
      {
        label: "Peak API p99 Latency",
        before: "890ms origin locks",
        after: "320ms edge routed",
      },
      {
        label: "Webhook Idempotency",
        before: "2.1% duplicate retries",
        after: "100% deterministic keys",
      },
    ],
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
    beforeLabel: "Shared Legacy VPN Tunnels",
    afterLabel: "Zero-Trust Cryptographic Mesh",
    telemetryComparison: [
      {
        label: "Lateral Movement Exposure",
        before: "Flat subnet trust",
        after: "Micro-segmented mTLS",
      },
      {
        label: "Credential Lifespan",
        before: "Static shared certs",
        after: "15-min ephemeral tokens",
      },
      {
        label: "Audit Compliance Pass",
        before: "3 failed partner checks",
        after: "100% ISO/SOC2 ready",
      },
    ],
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
    beforeLabel: "Cold Warehouse Scans",
    afterLabel: "Materialized Edge Hydration",
    telemetryComparison: [
      {
        label: "Cohort Query Hydration",
        before: "45s spinner wait",
        after: "320ms edge stream",
      },
      {
        label: "Dashboard Render Frame",
        before: "18 FPS DOM table",
        after: "60 FPS canvas virtualization",
      },
      {
        label: "Enterprise Account Expansion",
        before: "Single-team pilot",
        after: "+140% multi-region seats",
      },
    ],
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

export const ESTIMATOR_MODULES: EstimatorModule[] = [
  {
    id: "web-flagship",
    name: "Spatial Web Flagship & CMS",
    category: "Frontend & Brand",
    bdtMin: 35000,
    bdtMax: 85000,
    usdMin: 300,
    usdMax: 750,
    weeks: 2,
    recommendedTier: "Web Ecosystems",
    deliverable: "Interactive Next.js/React site + 3D accents + SEO setup",
  },
  {
    id: "saas-core",
    name: "Multi-Tenant SaaS & RBAC Core",
    category: "Product Engineering",
    bdtMin: 150000,
    bdtMax: 380000,
    usdMin: 1300,
    usdMax: 3300,
    weeks: 5,
    recommendedTier: "Engineering & SaaS",
    deliverable: "Auth, role boundaries, Postgres ledger & billing webhooks",
  },
  {
    id: "enterprise-erp",
    name: "Enterprise ERP & Clearing Engine",
    category: "Distributed Systems",
    bdtMin: 450000,
    bdtMax: 1200000,
    usdMin: 3900,
    usdMax: 10500,
    weeks: 8,
    recommendedTier: "Engineering & SaaS",
    deliverable: "Double-entry financial core, multi-branch sync & analytics",
  },
  {
    id: "mobile-app",
    name: "iOS & Android Mobile App",
    category: "Mobile Engineering",
    bdtMin: 120000,
    bdtMax: 290000,
    usdMin: 1050,
    usdMax: 2500,
    weeks: 5,
    recommendedTier: "Mobile & Dedicated Ops",
    deliverable: "Flutter / React Native build with offline sync & biometrics",
  },
  {
    id: "security-audit",
    name: "Zero-Trust Security & Pentest",
    category: "Cybersecurity",
    bdtMin: 25000,
    bdtMax: 65000,
    usdMin: 220,
    usdMax: 580,
    weeks: 1,
    recommendedTier: "Engineering & SaaS",
    deliverable: "OWASP verification, WAF tuning & executive risk roadmap",
  },
  {
    id: "sre-retainer",
    name: "Managed Cloud & SRE Pod",
    category: "Operations",
    bdtMin: 15000,
    bdtMax: 45000,
    usdMin: 130,
    usdMax: 390,
    weeks: 1,
    recommendedTier: "Mobile & Dedicated Ops",
    deliverable: "24/7 Root Pulse monitoring, CI/CD & monthly security patches",
  },
];

export const TEAM_COLLECTIVE: TeamMember[] = [
  {
    name: "Mustaquim Ahmad",
    role: "Founder, CTO & Principal Systems Architect",
    specialty: "Distributed Systems, Cloud & Security",
    location: "Dhaka HQ",
    focus:
      "Leads global ITaaS strategy, distributed systems architecture, and zero-trust security for enterprise clients.",
    image: "/1.webp",
    fallbackImage:
      "/src/assets/images/founder_rafiqul_portrait_1797612789363.jpg",
  },
  {
    name: "Tanvir Rahman",
    role: "Co-Founder, COO & Principal Marketing Strategist",
    specialty: "Marketing, Product Strategy & Operations",
    location: "Dhaka HQ",
    focus:
      "Drives global marketing strategy, product positioning, and operational excellence for Octesy’s ITaaS offerings.",
    image: "/4.webp",
    fallbackImage: "/src/assets/images/cto_tariqul_portrait_1797612788333.jpg",
  },
  {
    name: "Asif Rahman",
    role: "Co-Founder, Director Brand & Creative Systems",
    specialty: "Branding, Sales Enablement & Market Research",
    location: "Dhaka HQ",
    focus:
      "Leads brand identity, creative systems, and market research to ensure Octesy’s offerings resonate with global clients.",
    image: "/6.webp",
    fallbackImage:
      "/src/assets/images/farhan_chowdhury_portrait_1797612816241.jpg",
  },
  {
    name: "Sabrina Sarah",
    role: "Chief of Digital Experience",
    specialty: "Spatial UI, 3D & Motion Systems",
    location: "Dhaka · Singapore",
    focus:
      "Leads interactive 3D brand viewports and sub-16ms WebGL interfaces for global clients.",
    image: "/2.webp",
    fallbackImage: "/src/assets/images/nadia_rahman_portrait_1797612813702.jpg",
  },
];

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  monogram: string;
  location: string;
  beforeAfter: string;
  outcomeMetric: string;
  verifiedVia: string;
  year: string;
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
  avatar: string;
  fallbackAvatar?: string;
}

export const LEADERSHIP_VOICES: LeadershipVoice[] = [
  {
    name: "Mustaquim Ahmad",
    title: "Founder & Chief Technology Officer",
    quote:
      "We founded Octesy in Dhaka to prove that a Bangladeshi software and ITaaS firm can set the global benchmark for architectural rigor. Clients do not come to us for temporary code—they partner with us for resilient digital infrastructure that compounds their competitive edge year after year.",
    focus: "ITaaS Strategy · Global Delivery · Long-Term Client Partnerships",
    avatar: "/1.webp",
    fallbackAvatar:
      "/src/assets/images/founder_rafiqul_portrait_1797612789363.jpg",
  },
  {
    name: "Tanvir Rahman",
    title: "Co-Founder & Chief Operating Officer",
    quote:
      "Software breaks at the seams between teams, networks, and neglected security assumptions. At Octesy, every system—from distributed fintech ledgers to interactive 3D client portals—is engineered from day one with deterministic state, zero-trust boundaries, and measurable sub-second latency.",
    focus: "Distributed Systems · Zero-Trust Security · Engineering Standards",
    avatar: "/4.webp",
    fallbackAvatar: "/src/assets/images/cto_tariqul_portrait_1797612788333.jpg",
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
  { label: "Bangladeshi ITaaS Firm", value: "Est. 2026" },
  { label: "Production Systems Shipped", value: "25+" },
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
    monogram: "MP",
    location: "Dhaka · Singapore",
    beforeAfter:
      "14-min batch settlement delays → sub-second idempotent clearing",
    outcomeMetric: "-64% p99 Latency",
    verifiedVia: "Verified Executive Audit Sign-off · Ref #OCT-MP26",
    year: "2026",
    accent: "#8CC63F",
  },
  {
    id: "aegis-review",
    quote:
      "Managing 4,200 port dispatch terminals over legacy VPNs failed our European partner compliance checks. Octesy replaced the entire access layer with short-lived cryptographic certificates and gave our ops team clear visibility across every terminal.",
    author: "Hendrik Van Der Berg",
    role: "VP of Infrastructure Security",
    organization: "Aegis Logistics",
    monogram: "AL",
    location: "Rotterdam",
    beforeAfter: "Brittle legacy VPN tunnels → 4,200 zero-trust edge endpoints",
    outcomeMetric: "100% Audit Pass",
    verifiedVia: "Verified ISO/SOC2 Compliance Engagement · Ref #OCT-AL26",
    year: "2026",
    accent: "#FDBA21",
  },
  {
    id: "vektor-review",
    quote:
      "Our enterprise BI dashboards used to freeze for 40+ seconds on multi-million-row cohort queries. Octesy engineered pre-aggregated edge views and a clean spatial workspace that drove 140% net seat expansion among our institutional accounts.",
    author: "Claire Pemberton",
    role: "Head of Product Engineering",
    organization: "Vektor Analytics",
    monogram: "VA",
    location: "London",
    beforeAfter: "45s query timeouts → 320ms streaming workspace hydration",
    outcomeMetric: "+140% Seat Growth",
    verifiedVia: "Verified Multi-Region Production Case · Ref #OCT-VA25",
    year: "2025",
    accent: "#00D1FF",
  },
  {
    id: "saffron-review",
    quote:
      "Running 11 dining branches meant losing orders whenever ISP lines dropped and spending hours reconciling paper stock sheets. With Ayojon RMS, every kitchen display routes in milliseconds and offline billing syncs cleanly without a single lost receipt.",
    author: "Farhana Karim",
    role: "Director of Operations",
    organization: "Saffron Hospitality",
    monogram: "SH",
    location: "Dhaka · Chattogram",
    beforeAfter:
      "11% monthly stock variance → under 0.8% automated reconciliation",
    outcomeMetric: "35ms KDS Route",
    verifiedVia: "Verified Multi-Branch Deployment · Ref #OCT-SH26",
    year: "2026",
    accent: "#7ed957",
  },
  {
    id: "northbridge-review",
    quote:
      "Fee settlement, attendance alerts, and exam grading used to live across four disconnected tools. Octesy deployed our unified campus portal with live biometric hooks—parents now get gate confirmations in under two seconds and grading wraps in an afternoon.",
    author: "Dr. Mahmudul Islam",
    role: "Principal & Academic Director",
    organization: "Northbridge Academy",
    monogram: "NA",
    location: "Dhaka",
    beforeAfter: "2-week manual report cards → 1-click weighted grading ledger",
    outcomeMetric: "1.2s Alert Push",
    verifiedVia: "Verified Institutional Rollout · Ref #OCT-NA26",
    year: "2026",
    accent: "#ffb423",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export const ENGINEERING_FAQ: FaqItem[] = [
  {
    id: "ip-ownership",
    topic: "Ownership & NDA",
    question:
      "Do we retain 100% ownership of the source code, infrastructure, and designs?",
    answer:
      "Yes. Every repository, Figma system, Terraform config, and database schema transfers directly to your organization under a mutual NDA and clean IP assignment agreement upon milestone sign-off.",
  },
  {
    id: "security-included",
    topic: "Security",
    question:
      "How do you handle security audits and compliance during development?",
    answer:
      "Security is embedded from Sprint 1 rather than bolted on at launch. Every build passes dependency scanning, OWASP header and auth-boundary verification, secret rotation checks, and load validation before production cutover.",
  },
  {
    id: "timezone-collab",
    topic: "Collaboration",
    question:
      "How does your Dhaka engineering team overlap with EU, UK, and US teams?",
    answer:
      "Our squads maintain structured overlap windows with Singapore, Europe/UK, and US East Coast mornings. You work directly with principal engineers in Slack or Linear with weekly live staging demos and recorded walkthroughs.",
  },
  {
    id: "pricing-milestones",
    topic: "Engagement",
    question:
      "Are projects billed fixed-scope or via monthly dedicated engineering pods?",
    answer:
      "Both models are available. Turnkey products follow fixed milestone tranches tied to demonstrable staging builds, while ongoing product teams embed dedicated full-stack, security, and SRE engineers on a predictable monthly cadence.",
  },
  {
    id: "post-launch",
    topic: "Reliability",
    question:
      "What happens after launch if traffic spikes or dependencies need patching?",
    answer:
      "Every production handoff includes an operational runbook, monitoring hooks, and a warranty window. Optional Managed Cloud & SRE retainers cover 24/7 Root Pulse alerting, zero-downtime upgrades, and monthly security audits.",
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
