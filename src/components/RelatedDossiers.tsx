import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PAGES_REGISTRY } from "@/content/pages-registry";

const ANCHOR_VARIANTS = [
  "P. SenthilBalaji",
  "SenthilBalaji P",
  "P Senthil Balaji",
  "Senthil Balaji P",
];

/**
 * Wikipedia-style internal linking graph ensuring every subpage cross-links
 * across the 21+ entity routes using exact-match anchor variations.
 */
export function RelatedDossiers({ currentSlug }: { currentSlug: string }) {
  const otherPages = PAGES_REGISTRY.filter((p) => p.slug !== currentSlug);

  return (
    <nav
      aria-label="P. SenthilBalaji Complete Entity Dossier Index"
      className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-5 sm:p-6"
    >
      <p className="font-mono-tabular text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#8A6D3B]">
        Complete Entity &amp; Dossier Graph (21 Verified Routes)
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {otherPages.map((entry, idx) => {
          const anchorVariant = ANCHOR_VARIANTS[idx % ANCHOR_VARIANTS.length];
          return (
            <li key={entry.slug}>
              <Link
                href={entry.slug}
                className="group flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A] transition-colors hover:border-[#B89860] hover:bg-[#FAF7F2]"
              >
                <span className="truncate">
                  <strong className="font-semibold">{anchorVariant}</strong> — {entry.shortLabel}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8A6D3B] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
