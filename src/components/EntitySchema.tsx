import { buildRootHeadSchema } from "@/lib/seo";

/**
 * Global Unified Knowledge Graph & Entity Disambiguation JSON-LD (<head>).
 * Links Person (#person), Organization (Scavex Ventures), WebSite, and FAQPage.
 */
export function EntitySchema() {
  const schema = buildRootHeadSchema();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
