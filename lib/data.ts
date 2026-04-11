// Editorial feature-first catalog for the ecosystem map and capability grid.
// Internal codenames are kept as metadata, never shown as headlines.

export const systems: {
  id: string;
  name: string;
  label: string;
  description: string;
  features: string[];
  tech: string[];
}[] = [
  {
    id: "planning",
    name: "Media Planning & Orders",
    label: "The flagship",
    description:
      "An end-to-end operating system for selling media: prospect research, contract-aware pricing, rate exceptions, order generation, amendment workflows, and full CRM bridge.",
    features: [
      "Agentic prospect research with multi-provider AI",
      "Five-level contract-aware rate resolver",
      "175+ relational tables, production Postgres",
      "Real-time inventory from ad server, email, and print",
      "Bidirectional CRM sync for deals and line items",
      "PDF & deck generation in the strategist's voice",
    ],
    tech: ["React", "TypeScript", "Postgres", "Clerk", "Trigger.dev"],
  },
  {
    id: "pipeline",
    name: "Agentic Analysis Pipeline",
    label: "The next generation",
    description:
      "A 3,000-line agentic pipeline that resolves a business, discovers competitors, enriches SEO and social signals, runs strategic analysis, and returns a ready-to-review plan.",
    features: [
      "Seven-stage agentic orchestration",
      "Multi-model provider routing",
      "Monorepo with shared schema and packages",
      "Durable execution via Trigger.dev",
    ],
    tech: ["TypeScript", "Trigger.dev", "Drizzle", "Neon"],
  },
  {
    id: "forecasting",
    name: "Forecasting & Operations",
    label: "The operations layer",
    description:
      "The ops layer across account management, execution, and revenue. Signal-weighted pipeline forecasting, weekly snapshots, fulfillment health, and Slack-integrated alerts.",
    features: [
      "Six-dimension pipeline scoring",
      "Thirty / sixty / ninety day revenue forecasts",
      "Fulfillment health + SLA tracking",
      "Enterprise cost governance dashboard",
    ],
    tech: ["Next.js", "Neon", "HubSpot", "Snowflake"],
  },
  {
    id: "compliance",
    name: "Political, Legal & Creative Review",
    label: "The review orchestrator",
    description:
      "Submission intake, automated first-pass analysis, human review loops, legal escalation, and a full audit trail for the messy regulated workflows weak software collapses on.",
    features: [
      "AI-assisted compliance evaluation",
      "Human-in-the-loop review and escalation",
      "Submission + artifact storage",
      "Event-driven fulfillment handoffs",
    ],
    tech: ["React", "Express", "Clerk", "Cloudflare R2"],
  },
  {
    id: "documents",
    name: "Document Intelligence",
    label: "Operational memory",
    description:
      "Parsing, indexing, and semantic retrieval over enterprise documents. Multi-tenant processing with chat over the corpus and access controls.",
    features: [
      "LlamaCloud parsing pipeline",
      "Vector search + semantic retrieval",
      "Tenant-scoped access",
      "Chat over the corpus",
    ],
    tech: ["Next.js", "Clerk", "Neon", "LlamaCloud"],
  },
];

export const spotlights: { title: string; description: string }[] = [
  {
    title: "Agentic AI prospect research",
    description:
      "A multi-stage intelligence pipeline: business resolution, competitor discovery, SEO profiling, social analysis, and strategic recommendations. Not keyword reports — real competitive intelligence powered by multiple frontier models.",
  },
  {
    title: "Enterprise cost governance",
    description:
      "Real-time spend tracking across fifteen-plus service providers. Budget alerts, coverage gap detection, spend reconciliation, and forecast-aware procurement.",
  },
  {
    title: "Contract-aware pricing engine",
    description:
      "Five-level rate fallback: contracted override, tier rate, catalog lookup, legacy rate, safe default. Handles volume discounts, seasonal multipliers, and contract drawdown tracking.",
  },
  {
    title: "Full-stack HubSpot bridge",
    description:
      "Bidirectional CRM sync of companies, deals, contacts, fulfillment pipeline, behavioral events, and thirty-plus structured line-item properties. Not a connector — an operating bridge between systems.",
  },
  {
    title: "Real-time inventory",
    description:
      "Live availability from the ad server, email lists, and print placements. A hold system with expiry, conflict detection, calendar visualization, and multi-source reconciliation.",
  },
  {
    title: "Signal-weighted forecasting",
    description:
      "Pipeline scoring across six dimensions: deal stage, activity, Compass data, velocity, temporal patterns, and historical win rates. Commit / likely / upside / longshot tiers, automated weekly snapshots.",
  },
  {
    title: "Domain-aware AI assistants",
    description:
      "Custom copilots embedded directly into the workflow. Not generic chatbots — trained on the data, the clients, the products. Answers grounded in real business context and historical performance.",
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
