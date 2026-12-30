import type { MetadataRoute } from "next";
import { CORE_IDENTITY_IMAGES, MEDIA_MANIFEST } from "@/data/mediaManifest";
import { PAGES_REGISTRY } from "@/content/pages-registry";
import { SITE_URL } from "@/content/site-config";
import { buildCanonicalUrl } from "@/lib/seo";

const ALL_IMAGE_URLS = MEDIA_MANIFEST.map((img) => `${SITE_URL}${img.src}`);
const CORE_IMAGE_URLS = CORE_IDENTITY_IMAGES.map((img) => `${SITE_URL}${img.src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-30T00:00:00.000Z");

  const pageEntries: MetadataRoute.Sitemap = PAGES_REGISTRY.map((page) => {
    let images: string[] | undefined;
    if (page.slug === "/gallery" || page.slug === "/") {
      images = ALL_IMAGE_URLS;
    } else if (
      [
        "/about-senthilbalaji",
        "/scavex-founder",
        "/scavex-ceo",
        "/founder-and-ceo",
        "/about-scavex",
        "/story-behind-scavex",
        "/scavex-company-association",
        "/media-profile",
        "/senthilbalaji-profile",
      ].includes(page.slug)
    ) {
      images = CORE_IMAGE_URLS;
    }

    return {
      url: buildCanonicalUrl(page.slug),
      lastModified,
      changeFrequency: page.slug === "/" || page.slug === "/gallery" ? "weekly" : "monthly",
      priority:
        page.slug === "/"
          ? 1.0
          : [
                "/gallery",
                "/about-senthilbalaji",
                "/scavex-founder",
                "/scavex-ceo",
                "/scavex-owner",
                "/founder-and-ceo",
                "/about-scavex",
                "/senthilbalaji-profile",
              ].includes(page.slug)
            ? 0.9
            : 0.8,
      ...(images ? { images } : {}),
    };
  });

  const mediaDetailEntries: MetadataRoute.Sitemap = MEDIA_MANIFEST.map((item) => ({
    url: `${SITE_URL}/gallery/${item.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: item.representativeOfPage ? 0.85 : 0.75,
    images: [`${SITE_URL}${item.src}`],
  }));

  return [...pageEntries, ...mediaDetailEntries];
}
