import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers, Shield } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  ASSOCIATED_INITIATIVES,
  SCAVEX_GOVERNANCE_PILLARS,
  SCAVEX_SUMMARY,
} from "@/content/scavex-facts";
import {
  Breadcrumbs,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/about-scavex");

export default function AboutScavexPage() {
  return (
    <>
      <StructuredData slug="/about-scavex" />

      {/* Institutional Annual-Report Presentation Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/about-scavex" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VerifiedEntityPill label="Organisation Overview · Scavex Ventures India Pvt. Ltd." />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
                {SCAVEX_SUMMARY.legalName}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Incorporated on {SCAVEX_SUMMARY.incorporatedOn} by Founder and Managing Director{" "}
                <strong className="text-[#111418]">Senthilbalaji P.</strong>, Scavex operates as a
                Versatile Multi-Vision Company headquartered in {SCAVEX_SUMMARY.headquarters}.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#135d47] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0d4534]"
                >
                  <span>Visit Official Website (Scavex.in)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/scavex-business-activities"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#121519]/25 bg-[#f8f7f4] px-5 py-2.5 text-xs font-semibold text-[#111418]"
                >
                  <span>Browse 26 Commercial Divisions</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-8 lg:col-span-4">
              <Image
                src={SITE_CONFIG.scavexLogoPath}
                alt={SITE_CONFIG.scavexLogoAlt}
                width={280}
                height={84}
                priority
                fetchPriority="high"
                className="h-auto w-52 object-contain"
              />
              <span className="font-mono-tabular mt-4 text-xs text-[#555e6b]">
                CIN: {SITE_CONFIG.corporateRecord.cin}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Duality */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#d8d2c5] bg-white p-8">
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#135d47]">
                Official Mission
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                Versatile Multi-Vision Execution Across 26 Sectors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {SCAVEX_SUMMARY.mission}
              </p>
            </div>

            <div className="rounded-xl border border-[#b88c2e]/40 bg-[#121519] p-8 text-white">
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#d4ad4e]">
                Official Vision
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Responsible Multi-Industry Growth
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cbd2dc] sm:text-base">
                {SCAVEX_SUMMARY.vision}
              </p>
            </div>
          </div>

          {/* Dual Organisational Wings */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#d8d2c5] bg-white p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-[#856114]">
                <Layers className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Wing 01 · 26 Commercial Business Divisions
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Scavex&apos;s customer-facing operations span 26 specialised commercial divisions,
                organised across 116 subcategories and 313 service offerings—covering engineering
                consultancy, maritime &amp; shipbuilding, film &amp; entertainment, Vedic astrology
                &amp; wellness, public affairs, corporate management, agri-tech, industrial trade,
                and blockchain/AI advisory.
              </p>
              <Link
                href="/scavex-business-activities"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:underline"
              >
                <span>Inspect all 26 divisions interactively</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-[#d8d2c5] bg-white p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-[#135d47]">
                <Shield className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Wing 02 · {SCAVEX_GOVERNANCE_PILLARS.length} MOA Governance Pillars (27–37)
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Maintained cleanly apart from customer service divisions, Scavex&apos;s registered
                Memorandum of Association encompasses 11 institutional capability areas covering 84
                governance topics—from joint ventures and IP rights to treasury, employee welfare,
                and global branch administration.
              </p>
              <Link
                href="/corporate-leadership"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:underline"
              >
                <span>Review all 11 corporate governance pillars</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Associated Initiatives */}
          <div className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[#111418]">
              Associated Brands &amp; Social Initiatives
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {ASSOCIATED_INITIATIVES.map((init) => (
                <div
                  key={init.name}
                  className="flex flex-col justify-between rounded-xl border border-[#d8d2c5] bg-white p-7"
                >
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#856114]">
                      {init.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#111418]">
                      {init.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {init.description}
                    </p>
                    {init.disclaimer && (
                      <p className="mt-3 rounded border border-[#e3dfd6] bg-[#f8f7f4] p-3 text-xs text-[#555e6b]">
                        {init.disclaimer}
                      </p>
                    )}
                  </div>
                  <a
                    href={init.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:underline"
                  >
                    <span>{init.urlLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/about-scavex" />
    </>
  );
}
