import type { MetadataRoute } from "next";
import { PAGES_REGISTRY } from "@/content/pages-registry";
import { buildCanonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21T00:00:00.000Z");

  return PAGES_REGISTRY.map((page) => ({
    url: buildCanonicalUrl(page.slug),
    lastModified,
    changeFrequency: page.slug === "/" ? "weekly" : "monthly",
    priority:
      page.slug === "/"
        ? 1.0
        : ["/about-senthilbalaji", "/scavex-founder", "/scavex-ceo", "/scavex-owner", "/founder-and-ceo", "/about-scavex", "/senthilbalaji-profile"].includes(
            page.slug
          )
        ? 0.9
        : 0.8,
  }));
}
