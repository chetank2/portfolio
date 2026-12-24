import type { Project, Experience, Article } from "../types";

export interface ProjectLink {
  title: string;
  description: string;
  href: string;
}

export const portfolioMachineLinks = {
  siteHref: "https://chetank.vercel.app",
  resumeHref: "https://drive.google.com/file/d/1MziOF5_Z-4TJYemIieFI9lmJK8n5CpCL/view?usp=sharing",
  emailHref: "mailto:mymailchetan25@gmail.com",
  xHref: "https://x.com/kchetank19",
  linkedInHref: "https://linkedin.com/in/chetan-kumar25/",
};

export const designerProfile =
  "Chetan Kummari is a Senior Product Designer & Design Engineer with six years of experience. At GeneralMind he designs AI-assisted enterprise workflows. Previously at Freight Tiger, he worked on logistics operations and design systems.";

export const deepProjects: Project[] = [
  {
    slug: "ft-tms-redesign",
    title: "Redesigning Freight Tiger’s TMS",
    tagline: "From a broken trip list to an operational system that changed how users work",
    description:
      "Designed TigerSight (awareness) and My Journeys (execution) as one connected system — fixing broken architecture, changing user behavior, and influencing how the backend was built.",
    tags: ["System Design", "Architecture", "UX Redesign", "Freight Tiger"],
    type: "deep",
    protected: true,
    cardImageLight: "/assets/home/journeys-light.png",
    cardImageDark: "/assets/home/journeys-dark.png",
    caseStudyUrl: "/work/ft-tms-redesign",
    machineSummary:
      "Operators had to scan hundreds of trips in a crowded list. Chetan redesigned My Journeys around one row per journey, with loads grouped underneath and a detail page for investigating each trip.",
  },
  {
    slug: "control-tower",
    title: "Control Tower",
    tagline: "From Fragmented Alerts to Human–AI Exception Orchestration",
    description:
      "Designed a unified logistics exception-management experience that helps operators prioritize, investigate, and resolve critical issues with AI assistance.",
    tags: ["Operations", "Logistics", "Decision Systems"],
    type: "deep",
    protected: true,
    cardImageLight: "/assets/home/control-tower-light.png",
    cardImageDark: "/assets/home/control-tower-dark.png",
    caseStudyUrl: "/work/control-tower",
    machineSummary:
      "Designed a Human–AI control tower with alert rules, issue cards, triage queues, and audit trails. Shifted logistics teams from reactive monitoring to guided action by orchestrating exceptions instead of just surfacing them.",
  },
  {
    slug: "ft-design-system",
    title: "Freight Tiger Design System",
    tagline: "AI-native design infrastructure for teams and agents",
    description:
      "Built Freight Tiger’s design system as production infrastructure: Figma foundations, npm components, AI-ready prompts, machine-readable docs, and an AI protection layer that kept generated prototypes aligned with production standards.",
    tags: ["Design System", "AI Infrastructure", "AI Protection", "Freight Tiger"],
    type: "deep",
    cardImageLight: "/assets/home/ft-design-system-light.png",
    cardImageDark: "/assets/home/ft-design-system-dark.png",
    liveUrl: "https://ftdesignsystem.netlify.app",
    npmUrl: "https://www.npmjs.com/package/ft-design-system",
    caseStudyUrl: "/work/ft-design-system",
    machineSummary:
      "Chetan connected Figma tokens and component states to a shared npm package and Storybook documentation. He also built safeguards so AI-generated prototypes followed production component patterns.",
  },
  {
    slug: "aftercrop",
    title: "Aftercrop",
    tagline: "Mobile-first warehouse operations",
    description:
      "A mobile-first software solution designed to simplify warehouse operations. With a keen focus on design, adaptability, and user-friendliness.",
    tags: ["Mobile App", "Warehouse Ops", "UX Design"],
    type: "deep",
    cardImageLight: "/assets/aftercrop/hero.avif",
    cardImageDark: "/assets/aftercrop/hero.avif",
    caseStudyUrl: "/work/aftercrop",
  },
];

export const featuredCaseStudies = deepProjects.filter(
  project => project.slug === "ft-tms-redesign" || project.slug === "ft-design-system",
);

export const supportingProjects: Project[] = [
  {
    slug: "tigersight",
    title: "TigerSight",
    tagline: "AI-powered logistics control tower for real-time operations",
    description:
      "Designed and built Freight Tiger’s AI-powered logistics control tower from scratch using AI-assisted development, then deployed it to enterprise clients.",
    tags: ["Design Engineering", "Control Tower", "AI", "Freight Tiger"],
    type: "supporting",
    protected: true,
    caseStudyUrl: "/work/tigersight",
    machineSummary:
      "Designed and built a client-deployed control tower that connects fleet monitoring, exception triage, network analysis, and execution summaries to Freight Tiger’s TMS.",
  },
  {
    slug: "freight-invoicing",
    title: "Freight Invoicing & Reconciliation System",
    tagline: "Configurable billing cycles and reconciliation for freight",
    description:
      "Designed freight billing around each client’s billing cycle and reconciliation policy, from journey-level charges to invoices, adjustments, and settlement.",
    tags: ["System Design", "B2B SaaS", "Freight Tiger"],
    type: "supporting",
    protected: true,
    caseStudyUrl: "/work/freight-invoicing",
    machineSummary:
      "Designed time- and count-based billing cycles with charge-level reconciliation before or after invoice issuance. The system connects journeys and vehicles to pro-formas, invoices, credit and debit notes, settlement, and dispute management.",
  },
  {
    slug: "ptl-module-design",
    title: "PTL Module Design",
    tagline: "Designing for fragmented shipments",
    description:
      "Created a PTL workflow for grouped shipments, split deliveries, and multi-point coordination without forcing FTL assumptions.",
    tags: ["PTL", "Logistics", "Workflow Design"],
    type: "supporting",
    protected: true,
    caseStudyUrl: "/work/ptl-module-design",
    machineSummary:
      "Designed PTL flows for grouped shipments, split deliveries, ePOD, invoicing, reconciliation, dispute management, and courier recommendation — without forcing FTL workflow assumptions onto a fundamentally different shipment model.",
  },
];

export const aiProjects: Project[] = [
  {
    slug: "coupontracker",
    title: "CouponTracker",
    tagline: "From screenshots to a full recognition platform",
    description:
      "Built a multi-surface coupon recognition system — Android app with layered AI extraction, web-based ML training pipeline, offline PWA annotation, and automated model deployment.",
    tags: ["Kotlin", "Python", "YOLOv8", "On-device ML", "PWA"],
    type: "ai",
    repoUrl: "https://github.com/chetank2/coupontracker",
    caseStudyUrl: "/work/coupontracker",
  },
  {
    slug: "designqa",
    title: "Design QA",
    tagline: "LLM-free design QA for enterprise environments",
    description:
      "Built a local-first Design QA system that compares Figma designs against live production pages and flags color, typography, spacing, sizing, layout, missing-element, and component-drift issues without relying on an LLM.",
    tags: ["Design QA", "LLM-free", "Figma MCP", "Enterprise Workflow"],
    type: "ai",
    liveUrl: "https://designqa-rho.vercel.app",
    repoUrl: "https://github.com/chetank2/designqa",
    caseStudyUrl: "/work/designqa",
  },
  {
    slug: "component-first-design",
    title: "Component-first Design Concept",
    tagline: "Edit component variants visually, generate code changes",
    description:
      "A VS Code extension prototype that scans a codebase, shows all component variants on a canvas, and lets you edit them with Figma-like tools — generating prompts for AI tools to make the code changes.",
    tags: ["VS Code Extension", "Prototype", "Design-to-Code"],
    type: "ai",
    caseStudyUrl: "/work/component-first-design",
  },
];

export const appProjects: Project[] = [
  {
    slug: "fitx",
    title: "Fit X",
    tagline: "Fitness app for motivation and tracking",
    image: "/assets/app-case-studies/fitx.png",
    description: "A fitness app focused on user motivation, tracking, and engagement for healthier lifestyles.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/fitx",
  },
  {
    slug: "swiggy",
    title: "Swiggy",
    tagline: "Food delivery scheduling feature",
    image: "/assets/app-case-studies/swiggy.svg",
    description: "A case study addressing the challenge of time constraints in food delivery by designing a scheduling feature and subscription model.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/swiggy",
  },
  {
    slug: "inflight",
    title: "Inflight",
    tagline: "In-flight dining mobile app",
    image: "/assets/app-case-studies/inflight.svg",
    description: "A case study tackling the challenge of in-flight dining by designing a user-friendly mobile app for on-demand food orders.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/inflight",
  },
  {
    slug: "todo",
    title: "To Do",
    tagline: "App redesign case study",
    image: "/assets/app-case-studies/todo.png",
    description: "A journey to reimagine and redesign an existing app, enhancing its usability and aesthetics.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/todo",
  },
  {
    slug: "wewrk",
    title: "We Wrk",
    tagline: "Connecting artisans for home repairs",
    image: "/assets/app-case-studies/wewrk.png",
    description: "Addressing the modern challenge of finding reliable artisans and facilitating home repairs through an innovative mobile application.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/wewrk",
  },
  {
    slug: "fromfarm",
    title: "From Farm",
    tagline: "Fresh produce from farmers",
    image: "/assets/app-case-studies/from-farm.png",
    description: "Designing 'From Farm,' an app revolutionizing the way we buy fresh produce directly from farmers.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/fromfarm",
  },
  {
    slug: "monastery",
    title: "Monastery",
    tagline: "Minimalist finance management",
    image: "/assets/app-case-studies/monastery.png",
    description: "A minimalist finance management app for effortless expense tracking and management.",
    tags: [],
    type: "app",
    caseStudyUrl: "/work/monastery",
  },
];

export const websiteProjects: Project[] = [
  {
    slug: "learn-hadiya",
    title: "Learn Hadiya",
    tagline: "Language learning web app",
    description:
      "User-friendly web app for foreigners to learn the Hadiya language in Ethiopia.",
    image: "/assets/project-learnhadiya.jpg",
    tags: [],
    type: "website",
    liveUrl: "https://www.learnhadiya.com/",
  },
  {
    slug: "aftercrop-microsite",
    title: "Aftercrop",
    tagline: "SaaS warehouse management microsite",
    description:
      "Microsite for SaaS-based cold storage and warehouse operations management.",
    image: "/assets/project-aftercrop-microsite.png",
    tags: [],
    type: "website",
    liveUrl: "https://aftercrop.in/",
  },
  {
    slug: "konic",
    title: "Konic",
    tagline: "Enterprise tech company microsite",
    description:
      "Microsite for Konic Technologies enterprise applications.",
    image: "/assets/project-konic.png",
    tags: [],
    type: "website",
    liveUrl: "https://www.konic.net/en/",
  },
];

export const experience: Experience[] = [
  {
    role: "Senior Product Designer",
    company: "GeneralMind",
    location: "Bangalore",
    period: "April 2026 – Present",
    highlights: [
      "Designing AI-assisted enterprise workflows and operational systems for autonomous task execution across enterprise environments.",
      "Working closely with product, engineering, and leadership teams to shape high-ambiguity AI-native product experiences.",
    ],
  },
  {
    role: "Senior Product Designer",
    company: "Freight Tiger",
    location: "Bangalore",
    period: "Dec 2023 – April 2026",
    highlights: [
      "Revamped FTL tracking end-to-end, from Add Journey to live tracking, making the flow simpler and faster to use.",
      "Handled platform scale of roughly 1.6 lakh shipments per month, with around 1.5 lakh tracked monthly.",
      "Improved tracking quality from 84% to about 96–97%.",
      "Designed and built TigerSight using AI-assisted development and deployed the logistics control tower to enterprise clients.",
      "Designed Freight Invoicing flows to make logistics billing, reconciliation, and operational handoff clearer and more usable.",
      "Designed full PTL flows including order creation, tracking, ePOD, invoicing, reconciliation, dispute management, and courier recommendation.",
      "Built the Planning module for dispatch and capacity planning.",
      "Created a design system from scratch with tokens, components, states, Storybook, and an npm package.",
      "Designed Control Tower for FTL exceptions with alert rules, issue cards, triage views, and audit trail.",
      "Designed the Gatekeeper app for tracking FTL vehicles inside plants.",
      "Built hackathon demos across planning to invoicing, including a dispatch planning POC for non-cuboidal and liquid cargo.",
      "Designed for enterprise users across TML warehouses, JSW and Dalmia plants, Asian Paints warehouses, and Zepto dark stores.",
    ],
  },
  {
    role: "Product Designer, Co-Founder",
    company: "Konic Technologies",
    location: "Hyderabad",
    period: "Jan 2021 – Dec 2023",
    highlights: [
      "Co-founded and designed Aftercrop, a mobile-first WMS for small and medium warehouses.",
      "Researched market gaps and aimed for off-the-shelf flows with easy onboarding.",
      "Built simple card and list UI with power features for operations and clear owner summaries.",
      "Focused on low-disruption workflows and portability for users with varied literacy and tech levels.",
      "Shipped a working prototype and defined data security and cloud SaaS access patterns.",
    ],
  },
  {
    role: "UX/UI Designer",
    company: "Versatile Mobitech Pvt Ltd Technologies",
    location: "Hyderabad",
    period: "Sep 2020 – Nov 2020",
    highlights: [
      "Collaborated with stakeholders and developers to redesign Android apps and websites.",
      "Led the design team and recruited and managed a junior designer.",
      "Worked with clients from Dubai, Nigeria, and the United States.",
      "Designed the QPL mobile cricket quiz app, Wrkman, and a warehouse management app for an apparel chain in the US.",
    ],
  },
  {
    role: "UX/UI Designer",
    company: "Freelance Designer",
    location: "Hyderabad",
    period: "Aug 2017 – Dec 2020",
    highlights: [
      "Worked as a product designer for the Learn Hadiya project.",
      "Developed and launched the web app in collaboration with a developer and stakeholders.",
    ],
  },
  {
    role: "UI Designer",
    company: "Avantari Medical Technologies",
    location: "Hyderabad",
    period: "Mar 2017 – Jul 2017",
    highlights: [
      "Designed mobile apps, logos, and 3D product mockups.",
      "Created a Blender-based animation advert and storyboarded an advertisement.",
    ],
  },
];

export const skills = [
  "AI-native Design Workflows",
  "Generative Engine Optimization",
  "Design QA",
  "User Research",
  "Design Systems",
  "Prototyping",
  "Visual Design",
  "Interaction Design",
  "Information Architecture",
  "User Testing",
  "Design Thinking",
  "Wireframing",
  "User Flows",
];

export const tools = [
  "Figma",
  "Claude",
  "Codex",
  "Cursor AI",
  "Adobe Illustrator",
  "Adobe After Effects",
];

export const article: Article = {
  title: "Tables Aren’t the Problem. Your Mental Model of Tables Is.",
  date: "February 2026",
  categories: ["UX", "Product Design", "Design Systems"],
  summary:
    "Six design decisions behind the redesign of data tables across six logistics products.",
  url: "https://medium.com/@chetank19/designing-tables-in-complex-logistics-products-fa003ebaca56",
};

const allProjects: Project[] = [
  ...deepProjects,
  ...supportingProjects,
  ...aiProjects,
  ...appProjects,
  ...websiteProjects,
];

export function findProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getProjectLinksBySlug(slug: string): ProjectLink[] {
  const project = findProjectBySlug(slug);

  if (!project) {
    return [];
  }

  const links: ProjectLink[] = [];

  if (project.liveUrl) {
    links.push({
      title: "Live Product",
      description: "Open the shipped product or live demo.",
      href: project.liveUrl,
    });
  }

  if (project.repoUrl) {
    links.push({
      title: "GitHub Repository",
      description: "View the project code and build details.",
      href: project.repoUrl,
    });
  }

  if (project.npmUrl) {
    links.push({
      title: "npm Package",
      description: "Browse the published package and install details.",
      href: project.npmUrl,
    });
  }

  return links;
}
