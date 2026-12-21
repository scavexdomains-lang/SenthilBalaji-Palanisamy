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

      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-business-activities" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="badge-pill">
                  13 · Commercial Operations Directory
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Scavex Business Activities
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0F172A]">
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
                className="inline-flex min-h-[46px] items-center gap-2 btn-light-primary"
              >
                <span>Official Scavex.in Service Catalog</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 26 Divisions Filter Directory */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Divisions 01 – 26"
            title="Verified Sector Capabilities by Cluster"
            subtitle="Filter across Advisory & Governance, Engineering & Infrastructure, Culture, Media & Spiritual, Technology & Commerce, and Industry, Agri & Health."
          />

          <div className="mt-10">
            <InteractiveDivisionsDirectory />
          </div>

          <div className="mt-12 border-t border-[#E2E8F0] pt-8 flex flex-wrap gap-6">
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
