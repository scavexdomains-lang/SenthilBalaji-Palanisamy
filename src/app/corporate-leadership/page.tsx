import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_GOVERNANCE_PILLARS, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/corporate-leadership");

export default function CorporateLeadershipPage() {
  return (
    <>
      <StructuredData slug="/corporate-leadership" />

      {/* Institutional Governance Header */}
      <section className="border-b border-[#E7E3DB] bg-[#F0EEE8] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/corporate-leadership" />
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  12 · Institutional Governance &amp; Board Stewardship
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Corporate Leadership
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#202329]">
                  Inside the formal executive governance, statutory Memorandum of Association
                  framework, and administrative standards directed by{" "}
                  <strong>Senthilbalaji P.</strong> at{" "}
                  <strong>{SITE_CONFIG.verifiedContact.corporateName}</strong>.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4">
              <div className="border border-[#E7E3DB] bg-white p-6">
                <div className="flex items-center gap-2 text-[#172B45]">
                  <Building2 className="h-4 w-4 text-[#7D6435]" aria-hidden="true" />
                  <span className="font-mono-tabular text-[0.65rem] font-semibold uppercase tracking-[0.16em]">
                    Board Directors on Record
                  </span>
                </div>
                <ul className="mt-4 space-y-3 text-sm">
                  {SITE_CONFIG.corporateRecord.directors.map((d) => (
                    <li key={d.name} className="border-t border-[#E7E3DB] pt-2.5">
                      <p className="font-medium text-[#172B45]">{d.name}</p>
                      <p className="text-xs text-[#666A70]">{d.role}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11 MOA Corporate Governance Pillars (Sections 27-37) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Sections 27 – 37 · Corporate Architecture"
            title={`The ${SCAVEX_SUMMARY.governancePillarsCount} Institutional Governance Pillars (${SCAVEX_SUMMARY.governanceTopicsCount} Statutory Topics)`}
            subtitle="Structured administrative mandates enabling compliant expansion across partnerships, IP, finance, property, employee welfare, and global establishments."
          />

          <div className="mt-12 grid border-t border-l border-[#E7E3DB] md:grid-cols-2 lg:grid-cols-3">
            {SCAVEX_GOVERNANCE_PILLARS.map((pillar, i) => (
              <EditorialReveal key={pillar.section} delay={(i % 6) * 0.03}>
                <div className="flex h-full flex-col justify-between border-r border-b border-[#E7E3DB] bg-white p-7 transition-colors hover:bg-[#F8F7F3]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7D6435]">
                        Section {pillar.section}
                      </span>
                      <span className="font-mono-tabular text-[0.65rem] text-[#666A70]">
                        {pillar.topicsCount} Topics
                      </span>
                    </div>
                    <h2 className="font-editorial mt-3 text-xl font-medium text-[#172B45]">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#202329]">{pillar.summary}</p>
                  </div>
                </div>
              </EditorialReveal>
            ))}

            {/* Closing 12th Grid Cell as Summary Link */}
            <div className="flex flex-col justify-between border-r border-b border-[#E7E3DB] bg-[#F0EEE8] p-7">
              <div>
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#7D6435]">
                  Statutory Verification
                </span>
                <h2 className="font-editorial mt-3 text-2xl font-medium text-[#172B45]">
                  Chief Executive Mandate &amp; Scavex Authority
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202329]">
                  Explore how corporate governance translates into daily CEO oversight and registered
                  director accountability.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link href="/scavex-ceo" className="editorial-link text-xs">
                  <span>View Scavex CEO Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link href="/scavex-company-association" className="editorial-link text-xs">
                  <span>Official Company Association</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/corporate-leadership" />
        </div>
      </section>
    </>
  );
}
