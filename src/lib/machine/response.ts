import { portfolioMachineLinks } from "../../data/projects";

export function createMachineTextResponse(text: string, canonicalPath: string): Response {
  const siteHref = portfolioMachineLinks.siteHref.replace(/\/$/, "");

  return new Response(`${text.trim()}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      Link: `<${siteHref}${canonicalPath}>; rel="canonical", <${siteHref}/llms.txt>; rel="alternate"; type="text/plain"`,
      "X-Robots-Tag": "index, follow",
    },
  });
}
