import Link from "next/link";
import { ArrowUpRight, Landmark, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_GOVERNANCE_PILLARS, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import { Breadcrumbs, PageTailCrossLinks, VerifiedEntityPill } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/corporate-leadership");

export default function CorporateLeadershipPage() {
  return (
    <>
      <StructuredData slug="/corporate-leadership" />

      {/* Boardroom Institutional Header */}
      <section className="border-b border-white/10 bg-[#121519] pt-10 pb-16 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/corporate-leadership" dark />
          <VerifiedEntityPill dark label="Institutional Governance · MOA Pillars 27–37" />
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Corporate Leadership &amp; Institutional Oversight
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd2dc] sm:text-lg">
            At {SCAVEX_SUMMARY.legalName}, executive administration goes beyond front-line service
            delivery. Under Senthilbalaji P.&apos;s leadership alongside Managing Director Varadaraj
            Sinduja, institutional governance is anchored in 11 Memorandum of Association capability
            pillars encompassing 84 statutory governance topics.
          </p>
        </div>
      </section>

      {/* Oversight Principles + 11 MOA Pillars */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Statutory Accountability",
                text: "Maintaining clear separation between corporate governance mandates and customer-facing commercial services under ROC Coimbatore jurisdiction.",
              },
              {
                title: "Risk & Treasury Discipline",
                text: "Structuring banking instruments, contract guarantees, property stewardship, and capital commitments through documented board oversight.",
              },
              {
                title: "Employee & Partner Safeguards",
                text: "Providing dedicated institutional frameworks for employee welfare reserves, provident funds, and authorised agency/dealer agreements.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-[#d8d2c5] bg-white p-6">
                <ShieldCheck className="h-5 w-5 text-[#135d47]" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-bold text-[#111418]">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d8d2c5] pb-5">
            <div>
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
                Corporate &amp; Statutory Capabilities (27–37)
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#111418]">
                11 Institutional Governance Pillars
              </h2>
            </div>
            <a
              href={SITE_CONFIG.officialExternalLinks.scavexCorporate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:underline"
            >
              <span>View Corporate Hub on Scavex.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SCAVEX_GOVERNANCE_PILLARS.map((pillar) => (
              <article
                key={pillar.section}
                className="rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular rounded bg-[#121519] px-2.5 py-1 text-xs font-bold text-[#d4ad4e]">
                    SECTION {pillar.section}
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#135d47]">
                    {pillar.topicsCount} Topics
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111418]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{pillar.summary}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#b88c2e]/40 bg-[#fbf6ea] p-6">
            <div className="flex items-center gap-3">
              <Landmark className="h-6 w-6 shrink-0 text-[#856114]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#111418]">
                Need clarity on corporate designations, board structure, or statutory identity?
              </p>
            </div>
            <Link
              href="/scavex-owner"
              className="inline-flex min-h-[42px] items-center rounded-md bg-[#121519] px-4 py-2 text-xs font-semibold text-white"
            >
              Read Corporate Clarification
            </Link>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/corporate-leadership" />
    </>
  );
}
