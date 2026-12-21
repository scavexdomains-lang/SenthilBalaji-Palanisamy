import Link from "next/link";
import { ArrowRight, Building2, Layers, Shield, Users } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import { Breadcrumbs, PageTailCrossLinks } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/scavex-development");

export default function ScavexDevelopmentPage() {
  return (
    <>
      <StructuredData slug="/scavex-development" />

      {/* Architectural Blueprint Header */}
      <section className="border-b border-[#e3dfd6] bg-[#f8f7f4] pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-development" />
          <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#135d47]">
            Company Building &amp; Organisational Architecture
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Scavex Organisational Development
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            How Senthilbalaji P. structured {SCAVEX_SUMMARY.legalName} to coordinate multi-sector
            commercial planning, operational workflows, and statutory governance without
            conflating commercial delivery with public welfare or internal corporate administration.
          </p>
        </div>
      </section>

      {/* 3-Tier Organisational Architecture Blueprint */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#111418] sm:text-3xl">
            Three-Tier Organisational Separation Model
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#555e6b]">
            Verified corporate structure published across Scavex Ventures&apos; official channels
            (note: unverified employee counts, turnover, or growth percentages are intentionally
            omitted).
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-[#135d47]/30 bg-[#eef5f2] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-bold text-[#135d47]">TIER 01</span>
                <Layers className="h-5 w-5 text-[#135d47]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#111418]">
                Commercial Divisions (01–26)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2e343d]">
                26 sector-specific divisions grouped across 116 subcategories and 313 service tracks.
                Includes dedicated digital brands such as Josiyar.in for astrology &amp; spiritual
                services.
              </p>
            </div>

            <div className="rounded-xl border border-[#b88c2e]/40 bg-[#121519] p-7 text-white">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-bold text-[#d4ad4e]">TIER 02</span>
                <Shield className="h-5 w-5 text-[#d4ad4e]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Statutory Governance (27–37)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd2dc]">
                11 institutional Memorandum of Association capability areas spanning 84 governance
                topics: partnerships, M&amp;A, IP rights, corporate banking, property, employee
                welfare, and branch networks.
              </p>
            </div>

            <div className="rounded-xl border border-[#d8d2c5] bg-[#fbf6ea] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-bold text-[#856114]">TIER 03</span>
                <Users className="h-5 w-5 text-[#856114]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#111418]">
                Social &amp; Welfare Initiative
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2e343d]">
                Scavex Uplift India Foundation operates independently from commercial verticals to
                support entrepreneurship awareness and eligible government scheme documentation
                facilitation.
              </p>
            </div>
          </div>

          {/* Operational Priorities */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7">
              <Building2 className="h-5 w-5 text-[#856114]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-bold text-[#111418]">
                Business Processes &amp; Desk Routing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Incoming enquiries at Scavex&apos;s Udumalpet corporate desk are categorised by
                division or governance pillar so technical, advisory, legal, and media enquiries
                reach appropriate specialists cleanly during Monday–Friday IST business hours.
              </p>
            </div>

            <div className="rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7">
              <h3 className="font-display text-xl font-bold text-[#111418]">
                Future Organisational Direction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Organisational development priorities include strengthening regional branch
                readiness (MOA Section 37), refining digital delivery platforms, and cultivating
                authorised agency and distribution channels (MOA Section 36) as divisions mature.
              </p>
              <div className="mt-5">
                <Link
                  href="/business-vision"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:underline"
                >
                  <span>Read Business Vision &amp; Strategy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-development" />
    </>
  );
}
