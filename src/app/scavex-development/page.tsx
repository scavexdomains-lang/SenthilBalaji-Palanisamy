import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_GOVERNANCE_PILLARS, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { OrgArchitectureDiagram } from "@/components/ArchitecturalGraphics";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/scavex-development");

export default function ScavexDevelopmentPage() {
  return (
    <>
      <StructuredData slug="/scavex-development" />

      <section className="border-b border-[#E7E3DB] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-development" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  16 · Institutional Building
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Scavex Organisational Development
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
                  How <strong>Scavex Ventures India Private Limited</strong> structures
                  organisational planning, specialist divisions, and statutory operational processes
                  under Founder &amp; CEO <strong>Senthilbalaji P.</strong>
                </p>
                <p className="mt-4 border-l-2 border-[#B69A65] pl-4 text-xs leading-relaxed text-[#666A70]">
                  Disclosure Standard: Unverified headcount, revenue figures, contract values, or
                  growth percentages are intentionally excluded in favour of documented corporate
                  architecture.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-5">
              <OrgArchitectureDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Organisational Design Architecture */}
      <section className="bg-[#F8F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Organisational Structure"
            title="Four Institutional Pillars of Scavex Development"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              {
                tag: "Tier 01 · Board Stewardship",
                title: "Two-Director Statutory Governance",
                copy: "Incorporated under ROC Coimbatore with P. SenthilBalaji (Founder & MD / CEO) and Varadaraj Sinduja (MD, DIN: 08997670) overseeing corporate resolution, compliance, and fiduciary stewardship.",
              },
              {
                tag: "Tier 02 · Divisional Taxonomy",
                title: `${SCAVEX_SUMMARY.divisionsCount} Divisions & ${SCAVEX_SUMMARY.subcategoriesCount} Subcategories`,
                copy: `Structured separation across ${SCAVEX_SUMMARY.servicesCount} documented services allows advisory, engineering, agri-tech, trade, and digital operations to maintain distinct standards.`,
              },
              {
                tag: "Tier 03 · MOA Capacity Framework",
                title: `${SCAVEX_SUMMARY.governancePillarsCount} Operational Enablers (${SCAVEX_SUMMARY.governanceTopicsCount} Topics)`,
                copy: "Dedicated sections (Sections 27–37) cover joint ventures, IP stewardship, treasury governance, employee welfare funds, distribution agencies, and regional branches.",
              },
              {
                tag: "Tier 04 · Ecosystem Separation",
                title: "Commercial, Digital & Social Clarity",
                copy: "Josiyar.in delivers digital Vedic advisory while Scavex Uplift India Foundation coordinates community welfare and scheme awareness—strictly distinct from government bodies.",
              },
            ].map((block, i) => (
              <EditorialReveal key={block.tag} delay={i * 0.05}>
                <div className="h-full border border-[#E7E3DB] bg-white p-8">
                  <span className="font-mono-tabular text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#7D6435]">
                    {block.tag}
                  </span>
                  <h2 className="font-editorial mt-2 text-2xl font-medium text-[#172B45]">
                    {block.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#202329]">{block.copy}</p>
                </div>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-14 border border-[#E7E3DB] bg-white p-8">
            <p className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
              Process Reference · Agency, Branches &amp; Employee Welfare (MOA Sections 34–37)
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-4">
              {SCAVEX_GOVERNANCE_PILLARS.slice(-4).map((g) => (
                <div key={g.section} className="border-t border-[#E7E3DB] pt-4">
                  <span className="font-mono-tabular text-xs font-semibold text-[#172B45]">
                    Sec. {g.section} · {g.topicsCount} Topics
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#172B45]">{g.title}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-6 border-t border-[#E7E3DB] pt-6">
              <Link href="/corporate-leadership" className="editorial-link text-sm">
                <span>View All 11 MOA Governance Pillars</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/scavex-business-activities" className="editorial-link text-sm">
                <span>Explore 26 Divisions Directory</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PageTailCrossLinks slug="/scavex-development" />
        </div>
      </section>
    </>
  );
}
