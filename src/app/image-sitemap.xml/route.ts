import { MEDIA_MANIFEST, type MediaAsset } from "@/data/mediaManifest";
import { SITE_URL } from "@/content/site-config";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderImageTag(img: MediaAsset): string {
  return `    <image:image>
      <image:loc>${escapeXml(`${SITE_URL}${img.src}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
      <image:geo_location>${escapeXml(img.location)}</image:geo_location>
    </image:image>`;
}

export function GET() {
  const allImageNodes = MEDIA_MANIFEST.map(renderImageTag).join("\n");

  const perPhotoUrlEntries = MEDIA_MANIFEST.map(
    (img) => `  <url>
    <loc>${escapeXml(`${SITE_URL}/gallery/${img.slug}`)}</loc>
${renderImageTag(img)}
  </url>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(`${SITE_URL}/gallery`)}</loc>
${allImageNodes}
  </url>
  <url>
    <loc>${escapeXml(`${SITE_URL}/`)}</loc>
${allImageNodes}
  </url>
${perPhotoUrlEntries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
