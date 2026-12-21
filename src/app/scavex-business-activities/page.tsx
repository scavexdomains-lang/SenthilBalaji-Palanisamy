import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import { InteractiveDivisionsDirectory } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/scavex-business-activities");

export default function ScavexBusinessActivitiesPage() {
  return (
    <>
      <StructuredData slug="/scavex-business-activities" />

      <section className="border-b border-[#E7E3DB] bg-[#F8F7F3] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-business-activities" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  13 · Commercial Operations Directory
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Scavex Business Activities
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#202329]">
                  An executive overview of all{" "}
                  <strong>{SCAVEX_SUMMARY.divisionsCount} commercial divisions</strong> (spanning{" "}
                  {SCAVEX_SUMMARY.subcategoriesCount} subcategories and{" "}
                  {SCAVEX_SUMMARY.servicesCount} services) published by Scavex Ventures India
                  Private Limited under Founder &amp; CEO <strong>Senthilbalaji P.</strong>
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexServices}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                <span>Official Scavex.in Service Catalog</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 26 Divisions Filter Directory */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Divisions 01 – 26"
            title="Verified Sector Capabilities by Cluster"
            subtitle="Filter across Advisory & Governance, Engineering & Infrastructure, Culture, Media & Spiritual, Technology & Commerce, and Industry, Agri & Health."
          />

          <div className="mt-10">
            <InteractiveDivisionsDirectory />
          </div>

          <div className="mt-12 border-t border-[#E7E3DB] pt-8 flex flex-wrap gap-6">
            <Link href="/about-scavex" className="editorial-link text-sm">
              <span>About Scavex Ventures</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/corporate-leadership" className="editorial-link text-sm">
              <span>Corporate Governance Pillars (Sections 27–37)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <PageTailCrossLinks slug="/scavex-business-activities" />
        </div>
      </section>
    </>
  );
}
