function normalizeContent(content) {
  return content.trim().replace(/\n{3,}/g, "\n\n");
}

function serializeBrief(brief) {
  if (!brief) return [];

  const sections = [
    ["Problem", brief.problem],
    ["My contribution", brief.contribution],
    ["Key solution", brief.solution],
    [brief.evidenceLabel ?? "Evidence", brief.evidence],
  ];

  return [
    "## At a glance",
    "",
    ...(brief.status ? [`- Status: ${brief.status}`, ""] : []),
    ...sections.flatMap(([label, items]) =>
      Array.isArray(items) && items.length
        ? [`### ${label}`, "", ...items.map((item) => `- ${item}`), ""]
        : [],
    ),
  ];
}

export function serializeMachineCaseStudy(caseStudy, content) {
  if (caseStudy.bodyIsSerialized) {
    return `${normalizeContent(content)}\n`;
  }

  const meta = [
    caseStudy.role ? `- Role: ${caseStudy.role}` : null,
    caseStudy.company ? `- Company: ${caseStudy.company}` : null,
    caseStudy.timeline ? `- Timeline: ${caseStudy.timeline}` : null,
  ].filter(Boolean);

  return [
    `# ${caseStudy.title}`,
    caseStudy.tagline ? `> ${caseStudy.tagline}` : null,
    "",
    ...meta,
    meta.length ? "" : null,
    ...serializeBrief(caseStudy.brief),
    "Content",
    "",
    normalizeContent(content),
    "",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

function formatRoute(route, siteHref) {
  if (!siteHref) return route;
  return `${siteHref.replace(/\/$/, "")}${route}`;
}

export function serializeMachineCaseStudyCollection(caseStudies, { siteHref, designerProfile, featuredCaseStudies }) {
  const featured = new Map(featuredCaseStudies.map(project => [project.slug, project]));
  function projectLine({ slug, title, tagline }) {
    const project = featured.get(slug);
    const url = formatRoute(`/work/${slug}`, siteHref);
    const textUrl = formatRoute(`/machine/work/${slug}`, siteHref);
    const summary = project?.machineSummary ?? tagline;
    return `- [${project?.title ?? title}](${url}) ([Plain text](${textUrl}))${summary ? " — " + summary : ""}`;
  }

  return [
    "# Chetan Kummari — Product design and design engineering",
    "",
    `> ${designerProfile}`,
    "",
    "## Selected work at Freight Tiger",
    "",
    ...caseStudies.filter(study => featured.has(study.slug)).map(projectLine),
    "",
    "Read the plain-text pages for details and cite the linked portfolio pages. Tracking quality rose from 84% to about 96–97% during Chetan’s time at Freight Tiger. This figure covers his time on the team and cannot be attributed to one redesign.",
    "",
    "## About Chetan",
    "",
    "Chetan works on how people make decisions in complex software. His work ranges from helping logistics teams investigate exceptions to building reusable components for product teams. He previously co-founded Konic Technologies and designed Aftercrop for small and medium warehouses.",
    "",
    `- [Portfolio](${siteHref}/) ([Plain text](${siteHref}/machine/tldr))`,
    `- [Experience and projects](${siteHref}/detailed) ([Plain text](${siteHref}/machine/detailed))`,
    `- [Work archive](${siteHref}/work) ([Plain text](${siteHref}/machine/archive))`,
    `- [Sitemap](${siteHref}/sitemap.xml)`,
    "",
    "## More work",
    "",
    ...caseStudies.filter(study => !featured.has(study.slug)).map(projectLine),
    "",
  ].join("\n");
}
