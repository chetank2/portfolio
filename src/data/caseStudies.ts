export interface CaseStudyBrief {
  status: string;
  problem: string[];
  contribution: string[];
  solution: string[];
  evidence: string[];
  evidenceLabel?: string;
}

export interface CaseStudyPage {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  company: string;
  timeline: string;
  backHref: string;
  contentFile: string;
  protected?: boolean;
  brief?: CaseStudyBrief;
}

export const caseStudies: CaseStudyPage[] = [
  {
    slug: "designqa",
    title: "Design QA",
    tagline: "An LLM-free quality gate for design-to-code drift",
    role: "Designer, Builder & Workflow Architect",
    company: "Freight Tiger / Independent Build",
    timeline: "2025 - 2026",
    backHref: "/#ai",
    contentFile: "case-study-designqa.md",
    brief: {
      status: "Independent build · Released desktop and web tool · 2025–2026",
      problem: [
        "Small visual errors slipped through after handoff",
        "Manual Figma-to-production checks took too long",
        "Reporting and rechecking slowed the feedback loop",
      ],
      contribution: [
        "Defined the product and review workflow",
        "Set the architecture and quality bar",
        "Built it with AI pair-programming tools",
      ],
      solution: [
        "Extract design specs from Figma",
        "Compare them with live implementation data",
        "Export actionable HTML and spreadsheet reports",
      ],
      evidenceLabel: "Evidence",
      evidence: [
        "Released for macOS, Windows, web, and Docker",
        "62+ React components",
        "838 components extracted from one Figma file",
      ],
    },
  },
  {
    slug: "coupontracker",
    title: "CouponTracker",
    tagline: "From screenshot scraping to a multi-surface coupon recognition platform",
    role: "Builder / Product Designer",
    company: "Independent",
    timeline: "2025 - 2026",
    backHref: "/#ai",
    contentFile: "case-study-coupontracker.md",
    brief: {
      status: "Independent build · Multi-surface product · 2025–2026",
      problem: [
        "Coupon details were trapped in screenshots",
        "Offers were difficult to compare and retrieve",
        "Expired coupons created avoidable clutter",
      ],
      contribution: [
        "Defined the on-device product strategy",
        "Designed review-before-save and multi-coupon flows",
        "Built the product with AI-assisted development",
      ],
      solution: [
        "Layered on-device coupon extraction",
        "Preview and correction before saving",
        "Annotation, evaluation, training, and deployment tools",
      ],
      evidenceLabel: "Current state",
      evidence: [
        "Working Android application",
        "Web training interface and offline annotation PWA",
        "Evaluation, model registry, and deployment pipeline",
      ],
    },
  },
  {
    slug: "component-first-design",
    title: "Component-first Design Concept",
    tagline: "Making all component variants visible and editable from code",
    role: "Designer & Builder",
    company: "Independent (Prototype)",
    timeline: "2026",
    backHref: "/#ai",
    contentFile: "case-study-component-first-design.md",
    brief: {
      status: "Independent · Working prototype · 2026",
      problem: [
        "Production screens show only one component state",
        "Hidden variants and edge cases stay invisible",
        "Design files drift from implemented reality",
      ],
      contribution: [
        "Turned my variant workflow into a product concept",
        "Defined extraction and confidence models",
        "Built the prototype with AI assistance",
      ],
      solution: [
        "Scan components directly from the codebase",
        "Display variants on a Figma-like canvas",
        "Turn visual edits into implementation prompts",
      ],
      evidenceLabel: "Prototype status",
      evidence: [
        "Working extraction pipeline",
        "Rendered component canvas",
        "Usable prompt generation; not production-ready",
      ],
    },
  },
  {
    slug: "ft-tms-redesign",
    title: "Redesigning Freight Tiger’s TMS",
    tagline: "From a broken trip list to TigerSight + My Journeys — awareness and execution redesigned together",
    role: "Senior Product Designer",
    company: "Freight Tiger",
    timeline: "2024 - 2026",
    backHref: "/#work",
    contentFile: "case-study-ft-tms-redesign.md",
    protected: true,
    brief: {
      status: "Freight Tiger · Product redesign · 2024–2026",
      problem: [
        "Hundreds of trips in one cluttered list",
        "Unreliable counts and broken trip hierarchy",
        "No clear way to prioritise attention",
      ],
      contribution: [
        "Reframed the underlying product model",
        "Designed TigerSight and My Journeys",
        "Defined tables, views, and detail workflows",
      ],
      solution: [
        "Awareness layer for spotting operational risk",
        "Execution layer for journey-level action",
        "One journey per row, with loads nested inside",
      ],
      evidenceLabel: "Outcome",
      evidence: [
        "Clearer journey hierarchy and counts",
        "Exception-led signals guide attention",
        "Dedicated details replaced cramped inline panels",
      ],
    },
  },
  {
    slug: "control-tower",
    title: "Control Tower",
    tagline: "From Fragmented Alerts to Human–AI Exception Orchestration",
    role: "Senior Product Designer",
    company: "Freight Tiger",
    timeline: "2024 - 2025",
    backHref: "/#work",
    contentFile: "case-study-control-tower.md",
    protected: true,
    brief: {
      status: "Freight Tiger · Product design · 2024–2025",
      problem: [
        "More than 60,000 alerts at peak scale",
        "Repetitive manual investigation",
        "Fragmented ownership and resolution history",
      ],
      contribution: [
        "Designed customer-specific prioritisation",
        "Redesigned the alert queue and details",
        "Defined human–AI handoffs and controls",
      ],
      solution: [
        "Prioritised operational work queue",
        "Context and actions visible together",
        "Shared timeline for AI and human activity",
      ],
      evidenceLabel: "Status",
      evidence: [
        "Customer SOPs shape alert priority",
        "AI activity remains visible to operators",
        "Quantitative product impact is not claimed",
      ],
    },
  },
  {
    slug: "tigersight",
    title: "TigerSight",
    tagline: "Designing, building, and shipping an AI-powered logistics control tower for enterprise customers",
    role: "Senior Product Designer · Design Engineering",
    company: "Freight Tiger",
    timeline: "2025–2026",
    backHref: "/#work",
    contentFile: "case-study-tigersight.md",
    protected: true,
    brief: {
      status: "Deployed to enterprise clients",
      problem: [
        "Transport signals lived across disconnected surfaces",
        "Risk and priority required manual interpretation",
        "Actions often happened outside the product",
      ],
      contribution: [
        "Designed and built TigerSight from scratch using AI-assisted development",
        "Implemented map-first workflows, shared panels, and routing",
        "Took the product from concept to client deployment",
      ],
      solution: [
        "Live View for fleet monitoring",
        "Exceptions for triage and action",
        "Network and summaries for structural insight",
      ],
      evidenceLabel: "Project highlights",
      evidence: [
        "0 → 1 product design and development",
        "Four operational surfaces",
        "AI-assisted development",
        "Deployed to enterprise clients",
      ],
    },
  },
  {
    slug: "ptl-module-design",
    title: "PTL Module Design",
    tagline: "Designing for fragmented shipments instead of forcing FTL assumptions",
    role: "Senior Product Designer",
    company: "Freight Tiger",
    timeline: "2024 - 2025",
    backHref: "/#work",
    contentFile: "case-study-ptl-module.md",
    protected: true,
    brief: {
      status: "Freight Tiger · End-to-end module design · 2024–2025",
      problem: [
        "Work split across portals, WhatsApp, and spreadsheets",
        "Couriers used inconsistent tracking and billing models",
        "No shared order-to-reconciliation lifecycle",
      ],
      contribution: [
        "Modelled PTL as its own operational system",
        "Designed the complete seven-stage lifecycle",
        "Balanced automation with manual override",
      ],
      solution: [
        "Normalised courier tracking language",
        "Automated allocation and freight billing",
        "Reconciled invoices before payment",
      ],
      evidenceLabel: "Reported impact",
      evidence: [
        "50–70% faster PTL operations",
        "Billing without manual computation",
        "Up to 90% fewer invoice disputes",
      ],
    },
  },
  {
    slug: "ft-design-system",
    title: "Freight Tiger Design System",
    tagline: "Design infrastructure for humans, engineers, and AI agents",
    role: "Design System Architect & Sole Developer",
    company: "Freight Tiger",
    timeline: "2025 - 2026",
    backHref: "/#work",
    contentFile: "case-study-ft-design-system.md",
    brief: {
      status: "Freight Tiger · Published design system · 2025–2026",
      problem: [
        "Patterns drifted between design and production",
        "Developers needed reusable implementation guidance",
        "AI prototypes ignored the existing product language",
      ],
      contribution: [
        "Created the Figma foundations",
        "Published the React library and documentation",
        "Built AI prompts and a component registry",
      ],
      solution: [
        "Shared design and code components",
        "Installable package with usage examples",
        "Machine-readable metadata for AI tools",
      ],
      evidenceLabel: "Evidence",
      evidence: [
        "134+ React components",
        "194 custom icons",
        "Live docs, npm package, prompts, and source",
      ],
    },
  },
];
