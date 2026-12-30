import { MEDIA_MANIFEST } from "@/data/mediaManifest";
import { SITE_CONFIG, SITE_URL } from "@/content/site-config";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const pubDate = "Wed, 30 Dec 2026 00:00:00 +0530";
  const itemsXml = MEDIA_MANIFEST.map((img) => {
    const pageUrl = `${SITE_URL}/gallery/${img.slug}`;
    const imgUrl = `${SITE_URL}${img.src}`;
    const mime = img.src.endsWith(".png") ? "image/png" : "image/jpeg";
    return `  <item>
    <title>${escapeXml(img.title)}</title>
    <link>${escapeXml(pageUrl)}</link>
    <guid isPermaLink="true">${escapeXml(pageUrl)}</guid>
    <pubDate>${pubDate}</pubDate>
    <description>${escapeXml(img.caption)}</description>
    <category>${escapeXml(img.category)}</category>
    <media:content url="${escapeXml(imgUrl)}" type="${mime}" medium="image" width="${img.width}" height="${img.height}">
      <media:title type="plain">${escapeXml(img.title)}</media:title>
      <media:description type="plain">${escapeXml(img.caption)}</media:description>
      <media:keywords>${escapeXml(img.keywords.join(", "))}</media:keywords>
      <media:credit role="photographer">${escapeXml(SITE_CONFIG.brandName)}</media:credit>
      <media:copyright>${escapeXml(SITE_CONFIG.verifiedContact.corporateName)}</media:copyright>
    </media:content>
    <media:thumbnail url="${escapeXml(imgUrl)}" width="${img.width}" height="${img.height}" />
  </item>`;
  }).join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>P. SenthilBalaji (SenthilBalaji P) — Official Media &amp; Visual Archive</title>
  <link>${escapeXml(`${SITE_URL}/gallery`)}</link>
  <atom:link href="${escapeXml(`${SITE_URL}/media-feed.xml`)}" rel="self" type="application/rss+xml" />
  <description>${escapeXml(SITE_CONFIG.disambiguatingDescription)}</description>
  <language>en-in</language>
  <lastBuildDate>${pubDate}</lastBuildDate>
${itemsXml}
</channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
