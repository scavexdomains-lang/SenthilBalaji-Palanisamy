import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import { Breadcrumbs, PageTailCrossLinks, VerifiedEntityPill } from "@/components/ExecutivePrimitives";
import { InteractiveDivisionsExplorer } from "@/components/InteractiveDivisionsExplorer";

export const metadata = buildPageMetadata("/scavex-business-activities");

export default function ScavexBusinessActivitiesPage() {
  return (
    <>
      <StructuredData slug="/scavex-business-activities" />

      {/* Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-business-activities" />
          <VerifiedEntityPill label="26 Divisions · 116 Subcategories · 313 Specialised Services" />
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Scavex Business Activities
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Founder overview of the {SCAVEX_SUMMARY.divisionsCount} verified commercial divisions
            operated under {SCAVEX_SUMMARY.legalName}. Spanning advisory, maritime engineering,
            cultural media, Vedic astrology, agricultural trade, healthcare supplies, and emerging
            technology, each division maintains dedicated service pathways.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.officialExternalLinks.scavexServices}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#135d47] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0d4534]"
            >
              <span>Full Service Catalogue on Scavex.in</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/scavex-development"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#121519]/20 bg-[#f8f7f4] px-5 py-2.5 text-xs font-semibold text-[#111418]"
            >
              Organisational Architecture
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Filterable 26-Division Directory */}
      <section className="bg-[#f8f7f4] py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <InteractiveDivisionsExplorer />
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-business-activities" />
    </>
  );
}
