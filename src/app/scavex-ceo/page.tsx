import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/scavex-ceo");

export default function ScavexCeoPage() {
  const responsibilities = [
    {
      num: "01",
      area: "Strategic Direction",
      scope: "Multi-year operational alignment across Scavex's 26 commercial sectors, balancing technical consultancy with trade and digital platforms.",
    },
    {
      num: "02",
      area: "Divisional Oversight",
      scope: "Coordinating specialist practitioners and service desks across 116 subcategories while preserving explicit divisional accountability.",
    },
    {
      num: "03",
      area: "Executive Decision Discipline",
      scope: "Evaluating commercial engagements through engineering feasibility, regulatory soundness, and conservative risk management.",
    },
    {
      num: "04",
      area: "Board & Statutory Governance",
      scope: "Serving as Managing Director alongside co-director Varadaraj Sinduja under ROC Coimbatore corporate compliance.",
    },
    {
      num: "05",
      area: "Institutional Partnerships",
      scope: "Representing corporate interests in lawful alliances, vendor frameworks, and institutional dialogue under MOA Pillars 27–37.",
    },
    {
      num: "06",
      area: "Brand & Disclosure Integrity",
      scope: "Maintaining transparent public boundaries across Scavex.in, Josiyar.in, and Scavex Uplift India Foundation.",
    },
  ];

  return (
    <>
      <StructuredData slug="/scavex-ceo" />

      <section className="border-b border-[#E7E3DB] bg-[#F8F7F3] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-ceo" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
                  04 · Executive Leadership Profile
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Senthilbalaji P. — CEO of Scavex
                </h1>
                <RuleReveal className="mt-6 w-24" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#666A70]">
                  As Chief Executive Officer and Managing Director of{" "}
                  <strong className="text-[#202329]">{SCAVEX_SUMMARY.legalName}</strong>,
                  Senthilbalaji P. oversees corporate strategy, divisional coordination, and
                  long-term institutional governance from Udumalpet, Tamil Nadu.
                </p>
              </HeroStagger>
            </div>
            <div className="mx-auto w-full max-w-[320px] lg:col-span-4">
              <ExecutivePortrait priority caption="CEO & Managing Director · Scavex" />
            </div>
          </div>
        </div>
      </section>

      {/* Boardroom Ruled Ledger */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Executive Responsibilities"
            title="Chief Executive Mandate & Governance"
          />

          <div className="mt-8 divide-y divide-[#E7E3DB] border-y border-[#E7E3DB]">
            {responsibilities.map((r) => (
              <EditorialReveal
                key={r.num}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#7D6435] md:col-span-2">
                  MANDATE {r.num}
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#172B45] md:col-span-4">
                  {r.area}
                </h3>
                <p className="text-base leading-relaxed text-[#666A70] md:col-span-6">{r.scope}</p>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-14 border border-[#E7E3DB] bg-[#F0EEE8] p-8 sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#7D6435]">
                  Decision-Making Approach
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-medium text-[#172B45] sm:text-3xl">
                  Engineering-Driven Verification &amp; Calm Stewardship
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202329] sm:text-base">
                  Experience in ship design and government research vessel supervision established a
                  simple rule for executive management: inspect specifications carefully, respect
                  regulatory boundaries, and protect long-term institutional credibility.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
                <Link
                  href="/corporate-leadership"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  <span>Corporate Oversight</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-ceo" />
    </>
  );
}
