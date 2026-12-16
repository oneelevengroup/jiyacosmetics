import type { MetadataRoute } from "next";
import { getAllProcedures } from "@/content/services";
import { getVisibleCategories } from "@/content/site";
import { getSite } from "@/content/i18n";
import { getPublishedPosts } from "@/content/blog";

// Blog posts publish on a schedule, so rebuild the sitemap hourly.
export const revalidate = 3600;

// NOTE (pre-existing): sitemap emits apex URLs while www is canonical. Left as-is.
const BASE_URL = "https://jiyacosmetic.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "", // home
    "/about",
    "/services",
    "/gallery",
    "/contact",
    "/privacy",
    "/pricing",
    "/services/ziplyft",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((path) => [
    {
      url: `${BASE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    },
    // Spanish counterpart.
    {
      url: `${BASE_URL}/es${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 0.9 : 0.6,
    },
  ]);

  // Blepharoplasty consult page: English only for now (ES copy not yet written).
  const blepharoplastyEntry: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/blepharoplasty`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  // Procedure detail pages. EN excludes hidden (and the folded bleph, which is an
  // href link, not a detail page). ES is built from the ES taxonomy, so the ES
  // bleph pages stay in the sitemap while hidden ES pages fall out.
  const enSlugs = getAllProcedures()
    .filter((p) => !p.hidden)
    .map((p) => p.slug);
  const esSlugs = getVisibleCategories(getSite("es").serviceCategories)
    .flatMap((c) => c.procedures)
    .filter((p) => !p.href)
    .map((p) => p.slug);

  const procedureEntries: MetadataRoute.Sitemap = [
    ...enSlugs.map((slug) => ({
      url: `${BASE_URL}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...esSlugs.map((slug) => ({
      url: `${BASE_URL}/es/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  // English-only blog: index + published posts.
  const blogEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "daily" as const, priority: 0.7 },
    ...getPublishedPosts().map((p) => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      lastModified: new Date(`${p.date}T06:00:00-05:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...staticEntries, ...blepharoplastyEntry, ...procedureEntries, ...blogEntries];
}
