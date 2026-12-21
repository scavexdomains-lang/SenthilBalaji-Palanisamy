import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/founder-and-ceo");

export default function FounderAndCeoPage() {
  return (
    <>
      <StructuredData slug="/founder-and-ceo" />

      {/* Split Bifurcated Mandate Hero */}
      <section className="border-b border-[#E7E3DB] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/founder-and-ceo" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
                  06 · Dual Executive Profile
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Founder &amp; CEO — Senthilbalaji P.
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#202329]">
                  A consolidated executive profile examining the twin institutional responsibilities
                  held by <strong>Senthilbalaji P.</strong> (also styled{" "}
                  <em>Mr. P. SenthilBalaji</em> and <em>Senthilbalaji Palanisamy</em>) as Founder and
                  Chief Executive Officer of <strong>Scavex Ventures India Private Limited</strong>.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <HeroStagger delay={0.1}>
                <div className="inline-block border border-[#E7E3DB] bg-[#F8F7F3] px-5 py-4 text-left">
                  <p className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.18em] text-[#7D6435]">
                    Verified Registry Identity
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#172B45]">
                    {SITE_CONFIG.corporateRecord.cin}
                  </p>
                  <p className="mt-0.5 text-xs text-[#666A70]">
                    Inc. {SITE_CONFIG.corporateRecord.incorporationDateDisplay} · ROC Coimbatore
                  </p>
                </div>
              </HeroStagger>
            </div>
          </div>
        </div>
      </section>

      {/* Bifurcated Split Comparison: Founder Mandate vs CEO Oversight */}
      <section className="border-b border-[#E7E3DB] bg-[#F8F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid border border-[#E7E3DB] bg-white lg:grid-cols-2">
            {/* Left Split: Founder Mandate */}
            <div className="border-b border-[#E7E3DB] p-8 sm:p-12 lg:border-r lg:border-b-0">
              <EditorialReveal>
                <div className="flex items-center gap-3">
                  <Compass className="h-5 w-5 text-[#7D6435]" aria-hidden="true" />
                  <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                    Dimension I · Institutional Architect
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-3xl font-medium text-[#172B45]">
                  The Founder Mandate
                </h2>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-[#202329]">
                  Having incorporated Scavex Ventures India Private Limited on{" "}
                  {SITE_CONFIG.corporateRecord.incorporationDateDisplay}, Senthilbalaji P. established
                  the foundational charter that brings together analytical engineering and traditional
                  cultural advisory under one verifiable corporate roof.
                </p>
                <dl className="mt-8 space-y-4 border-t border-[#E7E3DB] pt-6 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E7E3DB]/60 pb-3">
                    <dt className="text-[#666A70]">Preceding Venture</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      CRM Business Solution &amp; Traders (2017)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E7E3DB]/60 pb-3">
                    <dt className="text-[#666A70]">Charter Scope</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      {SCAVEX_SUMMARY.divisionsCount} Divisions · {SCAVEX_SUMMARY.servicesCount} Services
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#666A70]">Statutory Pillars</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      {SCAVEX_SUMMARY.governancePillarsCount} MOA Sections ({SCAVEX_SUMMARY.governanceTopicsCount} Topics)
                    </dd>
                  </div>
                </dl>
                <div className="mt-8">
                  <Link href="/scavex-founder" className="editorial-link text-sm">
                    <span>Read Dedicated Founder Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </EditorialReveal>
            </div>

            {/* Right Split: CEO Oversight */}
            <div className="bg-[#F0EEE8]/45 p-8 sm:p-12">
              <EditorialReveal delay={0.1}>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#172B45]" aria-hidden="true" />
                  <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                    Dimension II · Chief Executive Stewardship
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-3xl font-medium text-[#172B45]">
                  The Chief Executive Mandate
                </h2>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-[#202329]">
                  As Managing Director holding the Chief Executive Officer mandate alongside
                  fellow Managing Director Varadaraj Sinduja, Senthilbalaji P. directs strategic
                  resource allocation, technical quality standards, and commercial compliance across
                  Scavex&apos;s operating divisions and associated initiatives.
                </p>
                <dl className="mt-8 space-y-4 border-t border-[#E7E3DB] pt-6 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E7E3DB]/60 pb-3">
                    <dt className="text-[#666A70]">Executive Focus</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      Multi-Division Supervision &amp; Governance
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E7E3DB]/60 pb-3">
                    <dt className="text-[#666A70]">Technical Background</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      Naval Architecture (Vik-Sandvik / CSIR-NIO)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#666A70]">Headquarters</dt>
                    <dd className="text-right font-medium text-[#172B45]">
                      Udumalpet, Tirupur District, Tamil Nadu
                    </dd>
                  </div>
                </dl>
                <div className="mt-8">
                  <Link href="/scavex-ceo" className="editorial-link text-sm">
                    <span>Read Dedicated CEO Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Portrait & Priorities Band */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="mx-auto w-full max-w-[360px] lg:col-span-5">
              <ExecutivePortrait caption="Senthilbalaji P. · Founder & Chief Executive Officer" />
            </div>
            <div className="lg:col-span-7">
              <ExecutiveSectionHeader
                index="Leadership Priorities"
                title="Translating Technical Rigour into Institutional Continuity"
                subtitle="Every Scavex operating unit answers to disciplined governance rather than ad-hoc expansion."
              />
              <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-[#202329]">
                <p>
                  Having supervised complex vessel design specifications and represented the
                  Government of India&apos;s CSIR–National Institute of Oceanography during the
                  delivery of <em>RV Sindhu Sadhana</em> (IMO 9608855), Senthilbalaji P. applies
                  the same engineering accountability to corporate administration.
                </p>
                <p>
                  In parallel, his long-standing practice in the Siddhar Boghar Vedic astrology
                  tradition informs calm, ethical client counsel across{" "}
                  <a
                    href={SITE_CONFIG.officialExternalLinks.josiyar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#B69A65] underline-offset-4 hover:text-[#172B45]"
                  >
                    Josiyar.in
                  </a>{" "}
                  while keeping strict operational boundaries between commercial divisions and the
                  non-government <strong>Scavex Uplift India Foundation</strong>.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 border-t border-[#E7E3DB] pt-6">
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm"
                >
                  <span>Verify on Scavex.in</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/senthilbalaji-profile" className="editorial-link text-sm">
                  <span>Full 9-Chapter Executive Monograph</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/founder-and-ceo" />
        </div>
      </section>
    </>
  );
}
