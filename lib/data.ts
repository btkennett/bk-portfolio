export const systems = [
  {
    id: "compass",
    name: "Compass",
    label: "The Flagship",
    description:
      "Full media planning & order management platform with AI-powered prospect research, contract-aware pricing, and end-to-end order lifecycle management.",
    features: [
      "AI-powered agentic prospect research",
      "Contract-aware pricing engine (5-level resolver)",
      "175+ database tables",
      "Real-time inventory (GAM, Sailthru, Naviga)",
      "HubSpot full-lifecycle CRM sync",
      "PDF/PPTX battle card generation",
      "Seasonal pricing & rate exception workflows",
    ],
    tech: ["React", "Express", "PostgreSQL", "Clerk", "Trigger.dev"],
    color: "#FF9900",
  },
  {
    id: "compass-v2",
    name: "Compass V2",
    label: "The Evolution",
    description:
      "Monorepo architecture powering the next generation. Agentic analysis pipeline with ~3,000 lines of orchestration logic.",
    features: [
      "Monorepo (pnpm workspaces)",
      "~3,000 line agentic pipeline",
      "Trigger.dev task orchestration",
      "Shared packages ecosystem",
    ],
    tech: ["TypeScript", "Trigger.dev", "Drizzle", "Neon"],
    color: "#FFB347",
  },
  {
    id: "flux",
    name: "Flux",
    label: "The Orchestrator",
    description:
      "Signal-weighted sales forecasting and project orchestration. Connects HubSpot, NinjaCat, and internal systems into a unified operations layer.",
    features: [
      "6-bucket pipeline scoring (0-100)",
      "30/60/90 day revenue forecasts",
      "Kanban with risk detection",
      "Slack-integrated alerts",
      "Enterprise cost governance ($264K saved)",
      "HubSpot + NinjaCat sync",
    ],
    tech: ["Next.js", "Neon", "HubSpot API", "Snowflake"],
    color: "#FF6B35",
  },
  {
    id: "forge",
    name: "Forge",
    label: "The Builder",
    description:
      "Standalone application platform with dual authentication and AI-powered compliance analysis.",
    features: [
      "Clerk + Passport dual auth",
      "Compliance analysis pipeline",
      "Trigger.dev integration",
      "Cloudflare R2 storage",
    ],
    tech: ["React", "Express", "Clerk", "Passport"],
    color: "#E8730C",
  },
  {
    id: "worker",
    name: "Worker",
    label: "The Engine Room",
    description:
      "Background job processing powering async operations across the entire ecosystem.",
    features: [
      "BullMQ + Trigger.dev",
      "HubSpot order sync automation",
      "Document processing pipeline",
      "Cross-system orchestration",
    ],
    tech: ["Node.js", "BullMQ", "Trigger.dev", "Redis"],
    color: "#CC7A00",
  },
  {
    id: "st-docs",
    name: "Document Center",
    label: "Enterprise",
    description:
      "Document processing and AI-powered analysis for enterprise newsroom operations.",
    features: [
      "Document parsing & indexing",
      "AI submission analysis",
      "Cloudflare R2 storage",
      "Multi-tenant processing",
    ],
    tech: ["Next.js 15", "Clerk", "Neon", "LlamaCloud"],
    color: "#FFAA33",
  },
  {
    id: "mn-shield",
    name: "MN Digital Shield",
    label: "Protection",
    description: "Digital protection and compliance platform for Minnesota organizations.",
    features: ["Compliance monitoring", "Digital protection workflows", "Risk assessment"],
    tech: ["Next.js", "TypeScript"],
    color: "#D4860B",
  },
  {
    id: "fn-docs",
    name: "Documentation Hub",
    label: "Source of Truth",
    description:
      "Centralized documentation for the entire ecosystem. 27+ pages covering every system, API, and integration.",
    features: [
      "27+ documentation pages",
      "Mermaid architecture diagrams",
      "Single source of truth",
      "Replaced all local docs",
    ],
    tech: ["Docusaurus 3", "Vercel", "Mermaid"],
    color: "#B37300",
  },
];

export const spotlights = [
  {
    icon: "brain",
    title: "Agentic AI Research",
    description:
      "Multi-stage intelligence pipeline: business resolution, competitor discovery, SEO profiling, social analysis, and strategic recommendations. Not keyword reports \u2014 real competitive intelligence powered by Claude Opus, GPT-5, Gemini, and specialized APIs.",
  },
  {
    icon: "dollar",
    title: "Enterprise Cost Governance",
    description:
      "Real-time spend tracking across 15+ service providers. Budget alerts, coverage gap detection, spend reconciliation. Replaced a $22,300/mo legacy platform with a less than $500/mo custom build. The tool that saves $264K/year.",
  },
  {
    icon: "layers",
    title: "Contract-Aware Pricing",
    description:
      "5-level rate fallback engine: contracted override, tier rate, catalog lookup, legacy rates, hardcoded fallback. Handles volume discounts, seasonal multipliers, and contract drawdown tracking.",
  },
  {
    icon: "sync",
    title: "Full-Stack HubSpot Bridge",
    description:
      "Bidirectional CRM sync: companies, deals, contacts, fulfillment pipeline, behavioral events, and 30+ structured line item properties. Not a connector \u2014 a full operating bridge between systems.",
  },
  {
    icon: "calendar",
    title: "Real-Time Inventory",
    description:
      "Live availability from Google Ad Manager, Sailthru email lists, and Naviga print placements. Hold system with expiry, conflict detection, calendar visualization, and multi-source reconciliation.",
  },
  {
    icon: "chart",
    title: "Sales Forecasting Engine",
    description:
      "Signal-weighted pipeline scoring across 6 dimensions: deal stage, activity, Compass data, velocity, temporal patterns, and historical win rates. Commit/likely/upside/longshot tiers with automated weekly snapshots.",
  },
  {
    icon: "bot",
    title: "Domain-Aware AI Assistants",
    description:
      "Custom AI copilots embedded directly into the workflow. These aren\u2019t generic chatbots \u2014 they\u2019re trained on your data, your clients, your products. Ask questions in plain English and get answers grounded in real business context, competitive intelligence, and historical performance.",
  },
];

export const stats = [
  { value: 40, prefix: "$", suffix: "M", label: "Revenue Built" },
  { value: 92, suffix: "%", label: "Client Retention" },
  { value: 8, suffix: "+", label: "Production Systems" },
  { value: 175, suffix: "+", label: "Database Tables" },
  { value: 99, suffix: "%", label: "Cost Reduction" },
  { value: 264, prefix: "$", suffix: "K+", label: "Annual Savings" },
];
