// Seed data for the live system console hero.
// Edit these values by hand as the work evolves — the hero ticks the clock
// and ages relative timestamps client-side, so the page feels alive without a backend.
//
// Rule: every visible string describes a capability or outcome in human language.
// Internal codenames (fn-legacy, compass, etc.) stay out of the UI.

export const operatorMeta = {
  name: "BRIAN KENNETT",
  title: "OPERATOR · BUILDER",
  location: "MINNEAPOLIS",
  status: "ALL SYSTEMS NOMINAL",
};

export const capabilities: string[] = [
  "Media planning & order management",
  "AI prospect research & competitive intelligence",
  "Political, legal & creative compliance review",
  "Contract-aware pricing engine",
  "Real-time inventory across digital, print & email",
  "Signal-weighted sales forecasting",
  "Document intelligence & semantic search",
  "Agentic order assistant",
  "HubSpot CRM bridge",
  "Enterprise cost governance",
];

// minutesAgo is the offset at publish time — the hero recomputes the displayed
// relative string client-side, so it ages correctly for the duration of a
// session. Refresh these values on each deploy.
export const lastShipped: {
  sha: string;
  title: string;
  detail: string;
  minutesAgo: number;
}[] = [
  {
    sha: "c0b729d",
    title: "HubSpot CRM bridge",
    detail: "30+ structured line-item fields, bidirectional sync",
    minutesAgo: 8,
  },
  {
    sha: "de72c2b",
    title: "Fulfillment details panel",
    detail: "26 product configs with inline defaults",
    minutesAgo: 27,
  },
  {
    sha: "5bcbb4b",
    title: "Media order generator",
    detail: "contract-aware pricing bridge, era 1 / era 2 formats",
    minutesAgo: 94,
  },
  {
    sha: "a81e44f",
    title: "Sales forecasting engine",
    detail: "daily deal sync + weekly pipeline snapshots",
    minutesAgo: 188,
  },
  {
    sha: "1c4f5d3",
    title: "Ask Brian assistant",
    detail: "real-time agent chat over the operating ecosystem",
    minutesAgo: 412,
  },
  {
    sha: "7f2d91a",
    title: "Order amendment workflow",
    detail: "mid-campaign adjustment with reallocation preview",
    minutesAgo: 780,
  },
  {
    sha: "b3e5c01",
    title: "Document intelligence pipeline",
    detail: "submission parsing, indexing, semantic retrieval",
    minutesAgo: 1510,
  },
];

export const running: { title: string; detail: string; status: string }[] = [
  {
    title: "AI prospect research",
    detail: "competitor scoping, SEO, social signals",
    status: "stage 4 of 7",
  },
  {
    title: "Document intelligence",
    detail: "submission parse + index",
    status: "queued",
  },
  {
    title: "Weekly pipeline forecast",
    detail: "deal scoring, revenue projection",
    status: "24h cron",
  },
  {
    title: "Compliance review",
    detail: "political, legal, creative",
    status: "human in loop",
  },
  {
    title: "Inventory sync",
    detail: "digital, print, email audiences",
    status: "running",
  },
  {
    title: "Order sync",
    detail: "CRM deals + line items",
    status: "idle",
  },
];

export const thisWeek = {
  aiSpend: "$47.12",
  llmCalls: "2,864",
  deploys: "7",
  productionTasks: "12",
};

// Continuously-scrolling ticker feed at the bottom of the hero.
// Every string should read like a status pulse, not an internal log line.
export const ticker: string[] = [
  "deploy succeeded · hubspot crm bridge · 8m",
  "ai prospect research · 14 competitors scoped",
  "capability gap · closed without a vendor contract",
  "compliance review · 4 items escalated to legal",
  "12 background tasks active",
  "document intelligence · legal submission parsed",
  "weekly forecast · pipeline $1.84m",
  "contract-aware pricing · 505 products · 951 rates",
  "ad inventory sync · 29 exclusive placements refreshed",
  "email audience sync · 47 segments",
  "agentic order assistant · 312 plans generated",
  "media planning · $40m in annual revenue orchestrated",
];
