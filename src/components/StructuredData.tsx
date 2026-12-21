import { buildStructuredData } from "@/lib/seo";

export function StructuredData({ slug }: { slug: string }) {
  const schema = buildStructuredData(slug);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
