import type { MetadataRoute } from "next";
import { getAllArticles, getIndexable, getByCategory, articlePath } from "@/lib/articles";
import { SITE, CATEGORIES, enabledCountries } from "@/lib/site";
import { AUTHORS } from "@/lib/authors";
import { jobCountries } from "@/lib/jobs";


export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const all = getAllArticles();
  const latest = all[0]?.updated || all[0]?.date || new Date().toISOString();
  const u = (p: string) => `${SITE.url}${p}`;

  return [
    { url: u("/"), lastModified: latest, changeFrequency: "hourly", priority: 1 },
    { url: u("/jobs/"), lastModified: latest, changeFrequency: "hourly", priority: 0.9 },
    ...jobCountries().map(({ country }) => ({ url: u(`/jobs/${country}/`), lastModified: latest, changeFrequency: "daily" as const, priority: 0.8 })),
    { url: u("/countries/"), lastModified: latest, changeFrequency: "daily", priority: 0.6 },
    ...enabledCountries.filter((c) => getIndexable().some((a) => a.country === c)).map((c) => ({
      url: u(`/${c}/`),
      lastModified: latest,
      changeFrequency: "hourly" as const,
      priority: 0.9,
    })),
    ...Object.keys(CATEGORIES)
      .filter((c) => getByCategory(c).some((a) => !a.noindex))
      .map((c) => ({ url: u(`/category/${c}/`), lastModified: latest, changeFrequency: "daily" as const, priority: 0.7 })),
    ...getIndexable().map((a) => ({
      url: u(articlePath(a)),
      lastModified: a.updated || a.date,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [u(`${articlePath(a)}opengraph-image.png`)], // image sitemap: the 1200px share image (thumbnails are tiny)
    })),
    ...Object.keys(AUTHORS).map((id) => ({ url: u(`/author/${id}/`), lastModified: latest, changeFrequency: "daily" as const, priority: 0.5 })),
    ...["/about/", "/contact/", "/editorial-policy/", "/privacy-policy/", "/terms/", "/disclaimer/"].map((p) => ({
      url: u(p),
      priority: 0.2,
    })),
  ];
}
