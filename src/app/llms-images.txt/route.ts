import { ALL_MEDIA_ASSETS } from "@/content/media-registry";
import { SITE_CONFIG, SITE_URL } from "@/content/site-config";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# P. SenthilBalaji (SenthilBalaji P) — Verified Visual Asset & Image Index (LLMO / AEO)`,
    ``,
    `> Complete machine-readable catalog of all ${ALL_MEDIA_ASSETS.length} verified images published on ${SITE_URL}.`,
    `> Subject: ${SITE_CONFIG.disambiguatingDescription}`,
    ``,
    `## Canonical Sources`,
    `- Visual Archive Page: ${SITE_URL}/gallery`,
    `- Homepage Showcase: ${SITE_URL}/#gallery`,
    `- Image XML Sitemap: ${SITE_URL}/image-sitemap.xml`,
    `- Entity JSON: ${SITE_URL}/.well-known/entity.json`,
    ``,
    `## All Verified Images (${ALL_MEDIA_ASSETS.length} Assets)`,
    ``,
  ];

  for (const img of ALL_MEDIA_ASSETS) {
    lines.push(
      `### ${img.id} — ${img.title}`,
      `- Image URL: ${SITE_URL}${img.src}`,
      `- Photo Dossier Page: ${SITE_URL}/gallery/${img.slug}`,
      `- Dimensions: ${img.width}x${img.height}`,
      `- Category: ${img.category}`,
      `- Location: ${img.location}`,
      `- Alt: ${img.alt}`,
      `- Caption: ${img.caption}`,
      `- Keywords: ${img.keywords.join(", ")}`,
      ``
    );
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
