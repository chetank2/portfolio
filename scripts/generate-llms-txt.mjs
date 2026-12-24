import fs from "node:fs/promises";

import {
  loadMachineCaseStudies,
  serializeMachineCaseStudyCollection,
} from "../src/lib/machine/index.js";
import { designerProfile, experience, featuredCaseStudies, skills, tools, portfolioMachineLinks } from "../src/data/projects.ts";

const outputPath = new URL("../public/llms.txt", import.meta.url);
const siteHref = portfolioMachineLinks.siteHref.replace(/\/$/, "");

const contactLines = [
  `- Resume: ${portfolioMachineLinks.resumeHref}`,
  `- Email: ${portfolioMachineLinks.emailHref}`,
  `- LinkedIn: ${portfolioMachineLinks.linkedInHref}`,
  `- X: ${portfolioMachineLinks.xHref}`,
  "- GitHub: https://github.com/chetank2",
];

async function main() {
  const caseStudies = await loadMachineCaseStudies();
  const baseDocument = serializeMachineCaseStudyCollection(caseStudies, {
    siteHref, designerProfile, featuredCaseStudies,
  }).trimEnd();
  const resumeLines = experience.flatMap((exp) => [
    `### ${exp.role} — ${exp.company}`,
    `- Location: ${exp.location}`,
    `- Period: ${exp.period}`,
    ...exp.highlights.map((highlight) => `- ${highlight}`),
    "",
  ]);

  const document = [
    baseDocument,
    "",
    "## Experience",
    ...resumeLines,
    "## Skills",
    `- ${skills.join(", ")}`,
    "",
    "## Tools",
    `- ${tools.join(", ")}`,
    "",
    "## Contact",
    ...contactLines,
    "",
  ].join("\n");

  await fs.mkdir(new URL("../public", import.meta.url), { recursive: true });
  await fs.writeFile(outputPath, document, "utf8");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
