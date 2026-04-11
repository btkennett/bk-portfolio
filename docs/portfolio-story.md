# Brian Kennett Portfolio Story Blueprint

## 2026-04-11 — Direction Lock (supersedes sections below where they conflict)

Brian is employed. The site is not a job search. It's an **"if-you-know-you-know" artifact** — a confident, quiet piece of work you wander into, not a pitch you're handed. The first version over-indexed on selling. This revision pulls that out.

**Posture:**
- Never ask for anything. No CTAs. No "let's build something together." No contact form as the destination. The site doesn't close — it exists.
- Never announce. No "I'm excited," "passionate," "available," "looking." No resume-chip strip. No metrics grid at the top.
- Write like someone who already knows Brian is in the room. State things as observations, not wins.
- Proof is inline, buried in the work. Numbers only show up where a specific number is doing a specific job.

**What to kill from v1:**
- Hero pre-title `VP, Digital Advertising · AI-First Builder` (resume line)
- Hero `$22,000/month → $500 · then I made it smarter than anything on the market` (ROI stat masquerading as tagline; also violates the Claims & Proof rules further down)
- Hero chip strip `$40M Revenue Builder · 92% Client Retention · ...` (resume bullets)
- `Talk to the builder. No pitch deck. No filtered version. Just the guy who built it all.` (pitch-mode framing — IYKYK never explains itself)
- `ByTheNumbers` as a standalone section
- Page metadata copy that sells ("VP of Digital Advertising who replaced $22,000/month...")

**What to keep (this is already the right voice):**
- The `Story` component's paragraphs, especially the local-journalism mission kicker. That's the moral anchor the rest earns.
- The orange-on-dark identity, used sparingly — accent, not chrome.
- The ecosystem framing: systems, not projects.

**Tone rules (run every line through these):**
1. Observation > claim.
2. No self-introduction. No "I am" statements that describe the writer.
3. Specific > general. Real names of systems, real numbers, real dates.
4. Dry > earnest. Craftsman talking about their shop, not a founder pitching.

---

## 2026-04-11 — The actual site direction

**Hero: Live System Console.** Not a headline with a tagline. The page loads and you're looking into the operating system as an editorial typographic readout.

- Full viewport, left-aligned, hairline rules, generous negative space. Closer to a Bloomberg terminal or a print broadsheet than a SaaS landing page. No cards, no mesh gradients, no centered motion-fade-in headlines.
- Top bar: `BRIAN KENNETT · OPERATOR · BUILDER` on the left, `ST PAUL · 06:53 CDT · ALL SYSTEMS NOMINAL` on the right, in wide-tracked mono small caps.
- Sections, stacked: `SYSTEMS` (the ecosystem as a single inline list), `LAST SHIPPED` (recent commits as typographic rows), `RUNNING` (current background tasks), `THIS WEEK` (four key numbers as small-cap labels over values).
- Bottom strip: `⌘K` for a command palette (phase 2), right-aligned `scroll · read · leave`.
- What's alive: clock ticks real-time, relative timestamps age ("14m ago" → "15m ago"), accent dot pulses, values can subtly flash on change.
- Typography: JetBrains Mono for the console, wide letter-spacing on section labels (not a serif).
- No framer-motion on the hero. The motion is the data, not the chrome. CSS keyframe pulse for the status dot, that's it.

**Data source: seeded with live motion (Option B).** All repos are private, no GitHub API. A `lib/console-data.ts` manifest holds static seed values the user updates by hand. The hero ticks the clock and ages timestamps client-side so it feels alive without wiring a backend. Phase 2 can upgrade to real data from private sources without changing the UI contract.

**What happens below the fold in phase 1:**
- Story (untouched — it's already the right voice)
- Everything else from the current build stays, but loses its job-seeker chrome. `CostRevolution` and `TheLeap` get re-titled or reframed later. `ByTheNumbers` gets pulled. `Talk to the builder` wrapper around AskBrian gets replaced.
- Phase 2: ⌘K command palette becomes the primary nav; AskBrian moves inside it; case studies become their own routes; `SystemConstellation` upgrades to an elkjs-laid architecture diagram.

**Stack assumptions (locked):**
- Next.js 16.2.2 App Router (already)
- React 19.2.4, Tailwind 4, Motion 12 (already)
- AI SDK 6 + Vercel AI Gateway for Ask Brian (already, via the VPS agent's work)
- No WebGL, no R3F for v1 — the console is pure typography. Keeps the craft bar honest: if the type isn't good enough on its own, nothing saves it.

---

## Objective

Build a portfolio site that does not read like a personal brand exercise.
It should feel like direct evidence that Brian Kennett is:

- a revenue operator with real commercial responsibility
- a domain expert who turned that expertise into software
- an AI-native product builder who ships production systems
- a systems architect building infrastructure for media organizations
- a mission-driven operator using software to protect the business model behind journalism

The current site has strong voice and confidence.
The next version needs stronger proof, clearer narrative hierarchy, and more visible connection between the work, the systems, and the mission.

## Primary Audiences

### 1. Executive buyers and operators

People who care about outcomes, leverage, speed, judgment, and whether Brian can solve ugly real-world business problems.

What they need to believe:

- He understands revenue, margin, retention, forecasting, operations, and execution.
- He can turn domain complexity into software.
- He is not building demos. He is building durable operating systems.

### 2. Product, engineering, and AI-native peers

People who will inspect the quality of the thinking and the systems.

What they need to believe:

- The work is real.
- The architecture is coherent.
- The AI usage is not superficial.
- The systems show depth across workflow design, data modeling, orchestration, and practical deployment.

### 3. Recruiters, media leaders, and strategic partners

People who need a fast, memorable answer to "why this person?"

What they need to believe:

- Brian is not just "good with AI."
- He is the rare combination of operator, strategist, and builder.
- His work exists in production and changes the economics of the business.

## Core Positioning

### One-line positioning

I build AI-native operating systems for local media.

### Expanded positioning

I spent two decades on the commercial side of media, carrying revenue, retention, pricing, and client outcomes. Instead of waiting for software companies to understand the business, I built the systems myself: planning, forecasting, compliance, document intelligence, research, orchestration, and AI-assisted workflows that run in production.

### What makes this story different

This is not:

- a designer portfolio
- a generic startup founder story
- a developer portfolio full of disconnected projects
- a "vibe coded" AI site with no operational gravity

This is:

- one person
- with real domain authority
- building a connected production ecosystem
- in service of a real business
- with measurable economic impact

## Narrative Thesis

The site should argue one idea:

The future belongs to people who understand the business deeply enough to build the system themselves.

That thesis is stronger than:

- "AI-first builder"
- "no CS degree"
- "I built this with Claude/GPT"

Those can still appear, but they should support the larger argument rather than become the headline.

## Story Spine

The site should unfold in this order:

1. Brian carried real business responsibility.
2. The existing software stack was expensive, generic, and structurally misaligned.
3. Instead of tolerating it, he built a better system himself.
4. That system became an ecosystem.
5. The ecosystem now powers planning, forecasting, compliance, intelligence, and operations.
6. AI is not the gimmick. It is the leverage layer that made speed and system depth possible.
7. The point of all of it is not just efficiency. It is preserving the economic engine behind local journalism.

## Content Principles

### Principle 1: Show systems, not adjectives

Replace vague self-description with:

- architecture
- data flows
- screenshots
- workflows
- metrics
- case studies
- technical choices

### Principle 2: Lead with stakes

The story gets stronger when the stakes are visible:

- revenue
- retention
- software cost
- operational drag
- newsroom sustainability

### Principle 3: Use AI language precisely

Avoid empty claims like "revolutionary AI."

Prefer:

- agentic orchestration
- domain-aware assistants
- multi-model analysis
- tool-using systems
- human review loops
- cost governance
- retrieval-grounded answers

### Principle 4: Keep the swagger, remove the cosplay

The current tone works when it sounds earned.
It gets weaker when it slips into character performance.

Keep:

- confidence
- sharp phrasing
- dry humor
- a point of view

Reduce:

- novelty prompts that feel like a skit
- "3am chaos goblin" energy when making important claims
- lines that make the work feel less serious than it is

## Recommended Site Architecture

### 1. Hero: a category-defining opening

Goal:
Make the visitor understand the category immediately.

Working draft:

Eyebrow:
Operator. Builder. AI-native systems designer.

Headline:
I build AI-native operating systems for local media.

Supporting copy:
I’ve spent twenty years on the commercial side of media, carrying revenue, retention, pricing, and client outcomes. Then I turned that domain expertise into production software: planning, forecasting, compliance, document intelligence, and agent-driven workflows built to run the business, not just impress a demo room.

Proof strip:

- $40M revenue organization
- 90%+ client retention
- $22K/month platform replaced
- 8+ production systems
- shared infra across planning, forecasting, compliance, docs, and AI

Primary actions:

- Explore the systems
- Read the case studies
- Ask Brian

### 2. The Stakes

Goal:
Ground the story in business reality before showing product.

Working copy:

For years, I watched media companies pay enterprise-software prices for tools that barely understood the work. Expensive platforms. Generic reporting. Weak operational fit. Slow product cycles. Meanwhile, the actual business needed tighter pricing, better forecasting, faster execution, sharper client intelligence, and far more leverage.

So I stopped waiting for the software market to catch up.

I built the systems myself.

### 3. The Ecosystem

Goal:
Show that this is a connected body of work, not isolated projects.

Key systems from this workspace:

- Compass / `fn-legacy`: media planning, orders, inventory, pricing, CRM bridge
- Compass V2 / `fn-v2`: Trigger.dev orchestration, agentic execution layer
- Flux / `fn-flux`: operations, forecasting, orchestration, dashboards, alerts
- Forge / `fn-forge`: compliance evaluation and human review workflows
- ST Docs / `st-docs`: document intelligence, search, chat, access control
- Shared packages: `core`, `ai`, `storage`, `compass-schema`, `flux-schema`, `ui`, `slack-alerts`

This section should show:

- architecture map
- event flows between systems
- which systems own which jobs
- how shared packages reduce duplication

Working section title:

Not a project. A platform.

Working supporting copy:

What started as one replacement system became a connected operating ecosystem. Planning, orders, forecasting, compliance, document intelligence, research, and background orchestration all share infrastructure, data contracts, and AI capabilities across multiple apps.

### 4. Case Studies

Goal:
Replace feature cards with proof-heavy narratives.

Recommended case studies:

#### Case Study A: Replacing the legacy platform

Angle:
Commercial pain -> build decision -> cost compression -> better fit.

Focus:

- replaced $22K/month spend with a custom build under $500/month
- improved strategic fit because the builder understood the domain
- moved from generic tooling to a system that matches actual workflow

Working title:
I stopped renting software that did not understand the business.

#### Case Study B: Forecasting and operational visibility

Angle:
Revenue leadership needs signals, not dashboards.

Focus from `fn-flux`:

- forecasting logic
- weighted pipeline scoring
- workflow visibility
- alerts and operational dashboards

Working title:
From reporting to operational intelligence.

#### Case Study C: Compliance and review orchestration

Angle:
Complex, regulated workflows are where weak software collapses.

Focus from `fn-forge`:

- AI-assisted compliance analysis
- human review loops
- legal escalation
- audit trail

Working title:
AI where the work is high-stakes and messy.

#### Case Study D: Document intelligence and searchable knowledge

Angle:
Unstructured information becomes operational leverage.

Focus from `st-docs`:

- parsing
- indexing
- semantic search
- chat over enterprise documents

Working title:
Turning documents into usable memory.

### 5. The Build Method

Goal:
Explain what "AI-driven development" actually means in practice.

This section matters because it separates Brian from:

- people who merely prompt
- people who use AI as a novelty layer
- people who hide weak technical systems behind AI language

Working thesis:

AI did not remove the need for judgment.
It multiplied the impact of judgment.

Points to cover:

- domain expertise determines what gets built
- AI accelerates exploration, implementation, refactoring, and system design
- production work still requires architecture, data modeling, evals, guardrails, and review
- model choice is situational, not ideological
- real systems need cost governance, observability, and operational safety

Possible copy:

I do not use AI to pretend to be technical.
I use it to compress the distance between domain knowledge and working software.

That means:

- reasoning through product and workflow design in natural language
- turning ideas into code quickly
- structuring systems so models can help without silently breaking them
- grounding assistants in real business data and real operating context
- using the right model for the job, not the loudest one on launch day

### 6. AI-Native Portfolio Features

Goal:
Make the site itself prove the thesis.

Recommended features:

#### Ask Brian, but real

This should answer from:

- curated repo summaries
- architecture documents
- case study facts
- selected screenshots / artifacts
- selected public profile facts

It should cite its sources in the UI.
It should not just "roleplay Brian."

The best version is:

- confident
- grounded
- source-backed
- capable of answering system questions and business questions

#### System Atlas

A navigable map of the ecosystem with:

- system purpose
- stack
- data ownership
- event relationships
- key workflows

#### Proof Console

A section that feels like operational evidence:

- cost delta
- architectural snapshots
- event flow diagrams
- selected metrics
- screenshots
- deployment surfaces

#### Optional voice layer

Only build this if it feels useful, not theatrical.

If used, it should behave like:

- an intelligent guided tour
- a short spoken overview of the systems
- a conversational explainer for non-technical visitors

It should not behave like:

- a novelty talking head
- a fake assistant with no grounding

### 7. Mission

Goal:
End with why this work matters.

This section gives the whole portfolio moral weight.

Working copy:

I’m not building software for the sake of software.
I’m building leverage for businesses that matter.

In local media, every point of efficiency matters. Better systems mean better forecasting, faster operations, tighter margins, better service, and more capacity to keep the underlying mission alive. If the business side fails, the journalism does not get protected by good intentions.

That is the real point of this work.

## Recommended Voice

### Tone targets

- intelligent
- sharp
- unsentimental
- specific
- confident
- mission-aware

### Good voice examples

- "I did not learn to code and then go looking for problems. I spent twenty years inside the problem and built the systems it demanded."
- "This is what happens when the person carrying revenue also controls the software."
- "AI is the leverage layer. Domain judgment is still the engine."

### Voice to avoid

- hackathon energy
- startup cliché inflation
- "look what I vibecoded" language
- trying too hard to sound reckless

## Claims and Proof Guidance

These claims appear supportable from current repo and public context:

- Brian is a revenue/operator leader in digital advertising
- Brian built multiple production systems across the Foundry North ecosystem
- the work spans planning, forecasting, compliance, document intelligence, and orchestration
- the current portfolio repo itself already frames the cost replacement story
- the ecosystem contains shared infrastructure and multiple deployed apps

These claims should be either sourced more carefully or softened until we attach explicit evidence:

- exact annual savings figures if they are not clearly documented
- exact counts of custom GPTs unless verified from public/profile material
- any uptime, accuracy, or efficiency percentage that is not documented
- any claim that a system is "smarter than anything on the market"

Prefer:

- "built a lower-cost, better-aligned replacement"

over:

- "built something better than every competitor"

## Recommended Information Hierarchy

If this is a single-page site, use this order:

1. Hero
2. Stakes
3. Outcome metrics
4. Ecosystem map
5. Case studies
6. Build method
7. Ask Brian
8. Mission
9. Contact / links

If this expands into a richer site, use these routes:

- `/` Home
- `/systems` Ecosystem atlas
- `/case-studies` Case studies index
- `/case-studies/platform-replacement`
- `/case-studies/forecasting`
- `/case-studies/compliance`
- `/case-studies/document-intelligence`
- `/method` AI-native development method
- `/ask` Conversational interface

## Best-in-Class 2026 Build Direction

As of April 11, 2026, the strongest practical stack for this site is:

- Next.js 16
- React 19.2
- Tailwind CSS 4
- Framer Motion / Motion 12
- Vercel AI SDK 6 for typed streaming UI and agent patterns
- OpenAI Responses API for the primary conversational system
- optional Vercel AI Gateway for provider routing and spend visibility
- optional OpenAI Realtime voice for a guided voice mode
- background corpus refresh jobs using Trigger.dev patterns if the site becomes data-backed

Why this stack fits:

- The repo already uses Next 16, React 19, AI SDK, and Motion.
- Next.js 16 supports modern app architecture and AI-assisted debugging workflows.
- AI SDK 6 gives a clean path for agents, tool loops, and typed UI integration.
- OpenAI recommends the Responses API for new projects and positions it as the future-proof, tool-capable path.

## Sources Used For This Story Draft

- local Foundry North workspace repos and shared packages in `/home/brian/Developer`
- portfolio repo content in `components/`, `app/`, and `lib/data.ts`
- public LinkedIn search result for `https://www.linkedin.com/in/briankennett`
- Next.js 16 announcement: `https://nextjs.org/blog/next-16`
- Vercel AI SDK 6 announcement: `https://vercel.com/blog/ai-sdk-6`
- OpenAI Responses API docs: `https://developers.openai.com/api/docs/guides/migrate-to-responses`
- OpenAI Realtime WebRTC docs: `https://developers.openai.com/api/docs/guides/realtime-webrtc`
- Vercel AI Gateway Responses docs: `https://vercel.com/docs/ai-gateway/sdks-and-apis/responses`

## Next Step

Translate this story into:

- page architecture
- section wireframes
- exact homepage copy
- data model for systems and case studies
- a real grounded "Ask Brian" experience

That implementation should preserve the current confidence while replacing generic portfolio patterns with a more editorial, more technical, more evidence-driven product story.
