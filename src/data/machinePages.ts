import {
  aiProjects,
  appProjects,
  article,
  deepProjects,
  experience,
  findProjectBySlug,
  portfolioMachineLinks,
  supportingProjects,
  websiteProjects,
} from "./projects";
import { CASE_STUDY_PASSWORD_LOCK_ENABLED } from "../lib/caseStudyProtection";

export const resumeHref =
  "https://drive.google.com/file/d/1MziOF5_Z-4TJYemIieFI9lmJK8n5CpCL/view?usp=sharing";

export const tldrProjects = [
  {
    name: "TigerSight",
    title: "I built and shipped an AI-powered logistics control tower.",
    points: [
      { label: "Challenge", text: "Operators pieced together tracking, alerts, and journey status across screens." },
      { label: "Build", text: "I used AI-assisted development to turn four operational workflows into working software." },
      { label: "Delivery", text: "I deployed TigerSight to enterprise clients." },
    ],
    href: "/work/tigersight",
    image: CASE_STUDY_PASSWORD_LOCK_ENABLED
      ? undefined
      : "/assets/ft-tms-redesign/New%20images/Replace%20the%20landing%20trip%20list%20with%20an%20awareness%20layer.png",
    alt: "TigerSight Exceptions view with delay categories, branch breakdowns, and a journey map",
  },
  {
    name: "Freight Tiger TMS",
    title: "Helping logistics teams decide what needs attention.",
    points: [
      { label: "Challenge", text: "Hundreds of trips were squeezed into a cluttered list with unreliable counts." },
      { label: "Approach", text: "TigerSight surfaced problems; My Journeys made them actionable." },
      { label: "Key change", text: "One journey per row, nested loads, and dedicated detail pages." },
    ],
    href: "/work/ft-tms-redesign",
    image: "/assets/home/freight-tms.jpg",
    alt: "Freight Tiger TMS editorial illustration",
  },
  {
    name: "Control Tower",
    title: "Coordinating exceptions between people and AI.",
    points: [
      { label: "Challenge", text: "60,000+ daily alerts made priority, ownership, and progress hard to track." },
      { label: "Approach", text: "A prioritised queue, focused ticket details, and a shared action history." },
      { label: "Control", text: "Automation followed client SOPs while people could intervene when needed." },
    ],
    href: "/work/control-tower",
    image: "/assets/home/control-tower.jpg",
    alt: "Control Tower editorial illustration",
  },
  {
    name: "Freight Tiger Design System",
    title: "A shared foundation for product teams.",
    points: [
      { label: "Challenge", text: "Products needed shared foundations across screens and workflows." },
      { label: "Approach", text: "Reusable components paired with consistent interface patterns." },
      { label: "Goal", text: "Help teams design and build Freight Tiger products consistently." },
    ],
    href: "/work/ft-design-system",
    image: "/assets/home/design-system.jpg",
    alt: "A preview of the Freight Tiger design system",
  },
  {
    name: "Freight Invoicing & Reconciliation",
    title: "Making freight charges traceable from trip to payment.",
    points: [
      { label: "Challenge", text: "Clients grouped, checked, and reconciled freight in different ways." },
      { label: "Approach", text: "Reusable workflow blocks for trip checks, billing cycles, reconciliation, and invoicing." },
      { label: "Key change", text: "Every amount stayed linked to its journey, charge, and evidence." },
    ],
    href: "/work/freight-invoicing",
    image: "/assets/home/freight-invoicing.jpg",
    alt: "Freight invoicing and reconciliation workflow",
  },
];

function formatProjectLine(project: (typeof deepProjects)[number] | (typeof aiProjects)[number]) {
  const href = project.caseStudyUrl ?? "#";
  if (CASE_STUDY_PASSWORD_LOCK_ENABLED && project.protected) {
    return `- ${project.title} (protected) — ${project.machineSummary ?? project.tagline} (${href})`;
  }
  if (project.caseStudyUrl?.startsWith("/work/")) {
    return `- ${project.title} — ${project.tagline} (${project.caseStudyUrl}, /machine${project.caseStudyUrl})`;
  }
  return `- ${project.title} — ${project.tagline} (${href})`;
}

const freightInvoicing = findProjectBySlug("freight-invoicing");
const detailedProjects = deepProjects.flatMap((project) =>
  project.slug === "ft-design-system" && freightInvoicing
    ? [project, freightInvoicing]
    : [project],
);

export const tldrMachineText = [
  "# Chetan Kummari — TL;DR",
  "> Senior Product Designer & Design Engineer with six years of experience.",
  "",
  "Human page: /",
  "Detailed portfolio: /detailed",
  "",
  "## Profile",
  "- Most of my work is in complex enterprise software, operational tools, and design systems.",
  "- Currently at Generalmind, designing AI-assisted enterprise workflows.",
  "- Previously at Freight Tiger, designing logistics products.",
  "",
  "## Selected work",
  ...tldrProjects.flatMap((project) => [
    `### ${project.name}`,
    `> ${project.title}`,
    ...project.points.map((point) => `- ${point.label}: ${point.text}`),
    `- Case study: ${project.href}`,
    `- Machine case study: /machine${project.href}`,
    "",
  ]),
  "## Things I build",
  "- CouponTracker: Turning coupon screenshots into structured information, with review and correction built into the extraction workflow. (/work/coupontracker)",
  "- Design QA: Checking design-to-code differences without an LLM, to help catch interface drift before release. (/work/designqa)",
  "",
  "## How I approach the work",
  "I look for the problem beneath the screen, then work through structure and interactions with engineers. I make deliberate tradeoffs about what to simplify and what users need to control.",
  "",
  "## Experience",
  "- Generalmind: AI-assisted enterprise workflows and operational systems.",
  "- Freight Tiger: Transportation management, exception handling, and design systems.",
  "- Previously: Konic Technologies and Versatile Mobitech.",
  "",
  "## Contact",
  `- Resume: ${resumeHref}`,
  `- Email: ${portfolioMachineLinks.emailHref}`,
  `- LinkedIn: ${portfolioMachineLinks.linkedInHref}`,
].join("\n");

export const detailedMachineText = [
  "# Chetan Kummari",
  "> Senior Product Designer & Design Engineer focused on AI-native enterprise workflows, complex B2B systems, and design systems. Currently at Generalmind.",
  "",
  "Human page: /detailed",
  "TL;DR: /",
  "",
  "## Work",
  ...detailedProjects.map(formatProjectLine),
  "",
  "## Built with AI",
  ...aiProjects.map(formatProjectLine),
  "",
  "[More work](/work) — A collection of smaller systems, experiments, and ideas that shipped.",
  "",
  "## Experience",
  ...experience.flatMap((item) => [
    `### ${item.role} — ${item.company}`,
    `- Location: ${item.location}`,
    `- Period: ${item.period}`,
    ...item.highlights.map((highlight) => `- ${highlight}`),
    "",
  ]),
  "## Writing",
  `- ${article.title} — ${article.summary} (${article.url})`,
  "",
  "## Contact",
  `- Resume: ${resumeHref}`,
  `- Email: ${portfolioMachineLinks.emailHref}`,
  `- X: ${portfolioMachineLinks.xHref}`,
  `- LinkedIn: ${portfolioMachineLinks.linkedInHref}`,
  "- GitHub: https://github.com/chetank2",
].join("\n");

const archivedCaseStudies = supportingProjects.filter((project) => project.slug !== "freight-invoicing");

export const workMachineText = [
  "# Work",
  "> Extended archive of systems work, app designs, and web projects.",
  "",
  "Human page: /work",
  "",
  "## Systems",
  ...archivedCaseStudies.map((project) => {
    const status = CASE_STUDY_PASSWORD_LOCK_ENABLED && project.protected ? " (protected)" : "";
    return `- ${project.title}${status} — ${project.machineSummary ?? project.tagline} (${project.caseStudyUrl})`;
  }),
  "",
  "## App Designs",
  ...appProjects.map((project) => `- ${project.title} — ${project.tagline} (${project.caseStudyUrl})`),
  "",
  "## Web Projects",
  ...websiteProjects.map((project) => `- ${project.title} — ${project.tagline} (${project.liveUrl})`),
].join("\n");
