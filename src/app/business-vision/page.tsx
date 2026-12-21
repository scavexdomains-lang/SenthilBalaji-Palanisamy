import Link from "next/link";
import { ArrowRight, Compass, Layers, TrendingUp, Cpu } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import { Breadcrumbs, PageTailCrossLinks } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/business-vision");

export default function BusinessVisionPage() {
  return (
    <>
      <StructuredData slug="/business-vision" />

      {/* Strategic Visual Storytelling Header */}
      <section className="bg-architectural-grid border-b border-[#e3dfd6] bg-[#f8f7f4] pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/business-vision" />
          <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#135d47]">
            Strategic Outlook &amp; Enterprise Planning
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Business Vision and Strategy
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#475569]">
            How Senthilbalaji P. approaches long-term enterprise development, multi-sector business
            opportunities, and organisational resilience—clearly distinguishing personal strategic
            perspectives from formally published company mandates.
          </p>
        </div>
      </section>

      {/* Distinction Banner: Personal Perspective vs Formal Company Strategy */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#b88c2e]/40 bg-[#fbf6ea] p-8">
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#856114]">
                Perspective 01 · Founder&apos;s Personal Business Outlook
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                Practical Diversification &amp; Regional Capacity Building
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2e343d] sm:text-base">
                From an executive standpoint, Senthilbalaji P. emphasises building businesses that
                connect real-world regional demand—agriculture, industrial equipment, infrastructure,
                wellness, and cultural services—with disciplined management and digital workflows.
                Rather than relying on a single cyclical market, multi-sector competence builds
                durability.
              </p>
            </div>

            <div className="rounded-2xl border border-[#135d47]/30 bg-[#eef5f2] p-8">
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#135d47]">
                Perspective 02 · Formally Published Scavex Mandate
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                Official Scavex Ventures Mission &amp; Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2e343d] sm:text-base">
                Formally published corporate strategy at{" "}
                <strong>{SCAVEX_SUMMARY.legalName}</strong> centres on operating 26 specialised
                commercial divisions &ldquo;from Astrology to Artificial Intelligence&rdquo; aimed
                at boosting per capita income and driving responsible national economic development,
                governed under 11 institutional MOA capability pillars.
              </p>
            </div>
          </div>

          {/* 4 Strategic Horizons */}
          <div className="mt-14">
            <h2 className="font-display text-3xl font-bold text-[#111418]">
              Core Pillars of Long-Term Enterprise Strategy
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[
                {
                  icon: Layers,
                  horizon: "Horizon 01 · Structural Breadth",
                  title: "Coordinated Multi-Sector Architecture",
                  text: "Grouping 26 divisions into coherent clusters—Advisory & Governance, Engineering & Infrastructure, Culture & Wellness, Technology & Commerce, and Industry/Agri/Health—allows specialist focus within one shared corporate backbone.",
                },
                {
                  icon: Cpu,
                  horizon: "Horizon 02 · Digital Accessibility",
                  title: "Technology-Enabled Service Delivery",
                  text: "Applying digital platforms (exemplified by Josiyar.in), e-commerce systems, and AI workflow consultancy to transform traditionally fragmented or location-bound services into structured, accessible offerings.",
                },
                {
                  icon: TrendingUp,
                  horizon: "Horizon 03 · Economic Participation",
                  title: "Enterprise Opportunities & Per Capita Uplift",
                  text: "Supporting entrepreneurs, MSMEs, and regional stakeholders with commercial consulting, scheme awareness facilitation, and structured supply networks to broaden productive economic participation.",
                },
                {
                  icon: Compass,
                  horizon: "Horizon 04 · Institutional Longevity",
                  title: "Measured Growth & Governance Readiness",
                  text: "Prioritising statutory compliance, transparent agency/distribution frameworks, IP stewardship, and conservative financial planning over unverified rapid expansion.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.horizon}
                    className="rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-bold text-[#856114]">
                        {item.horizon}
                      </span>
                      <Icon className="h-5 w-5 text-[#135d47]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#111418]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 rounded-xl border border-[#d8d2c5] bg-[#121519] p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold">
                  Explore Innovation &amp; Organisational Execution
                </h2>
                <p className="mt-2 text-sm text-[#cbd2dc]">
                  See how Scavex operationalises these strategic priorities across divisions and
                  digital development initiatives.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/innovation-enterprise"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#d4ad4e] px-5 py-2.5 text-xs font-bold text-[#0a0b0d]"
                >
                  <span>Innovation &amp; Enterprise</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/scavex-development"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-white/25 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Organisational Development
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/business-vision" />
    </>
  );
}
