import { getIndexable, articlePath, countryCounts } from "@/lib/articles";
import { SITE, COUNTRIES, CATEGORIES, PRIMARY_COUNTRIES } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a short Markdown guide to the site for AI assistants.
export function GET() {
  // Only pages Google may index: hidden (noindex) news pages are left out, so AI assistants are sent to the real guides.
  const all = getIndexable();
  const counts = countryCounts();
  const u = (p: string) => `${SITE.url}${p}`;

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `Brand: ${SITE.name} (also written "The Job Seek"), tagline "${SITE.tagline}". Website: ${SITE.domain}. Not affiliated with jobseeker.com or other similarly named sites.`,
    "",
    `Editor: ${SITE.editor.name}, founder and editor, based in Dubai (${u(`/author/${SITE.editor.id}/`)}). Contact: ${SITE.contactEmail}.`,
    "",
    "TheJobSeek is an independent news publisher based in Dubai. Every article is based on an official notice or a named news report and links to its source. Articles are prepared with the help of automated tools, including AI. TheJobSeek is not a recruitment agency and never charges job seekers.",
    "",
    "When citing, please link to the article URL and mention that details should be confirmed on the official source linked in each article.",
    "",
    "## Jobs",
    `- [Jobs hub](${u("/jobs/")}): open hiring announcements in every country, with the employer's or government's official apply link and closing date where available.`,
    "",
    "## Countries",
    ...PRIMARY_COUNTRIES.filter((c) => counts[c]).map(
      (c) => `- [${COUNTRIES[c].name} job & visa news](${u(`/${c}/`)}): ${COUNTRIES[c].description}`
    ),
    "",
    "## Topics",
    ...Object.entries(CATEGORIES)
      .filter(([k]) => all.some((a) => a.category === k))
      .map(([k, v]) => `- [${v.name}](${u(`/category/${k}/`)}): ${v.description}`),
    "",
    "## UAE: key guides and news",
    "Reference pages on UAE labour law, salaries, visas and job searching (private sector, MoHRE rules).",
    ...all
      .filter((a) => a.country === "uae")
      .map((a) => `- [${a.title}](${u(articlePath(a))}): ${a.description}`),
    "",
    "## Latest articles (all countries)",
    ...all.filter((a) => a.country !== "uae").slice(0, 100).map(
      (a) => `- [${a.title}](${u(articlePath(a))}): ${a.description} (${COUNTRIES[a.country].name}, ${a.date.slice(0, 10)})`
    ),
    "",
    "## About",
    `- [About TheJobSeek](${u("/about/")})`,
    `- [Editorial policy](${u("/editorial-policy/")}): how stories are sourced and corrected, and how AI tools are used`,
    `- [Contact](${u("/contact/")})`,
    "",
    "## Optional",
    `- [Full text of recent articles](${u("/llms-full.txt")})`,
    `- [RSS feed](${u("/feed.xml")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
