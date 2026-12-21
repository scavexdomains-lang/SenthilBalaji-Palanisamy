import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { ASSOCIATED_INITIATIVES, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/entrepreneur-profile");

const CONFIRMED_VENTURE_LEDGER = [
  {
    year: "Prior Career Base",
    entity: "Maritime & Marine Vessel Engineering",
    role: "Design Engineer (Vik-Sandvik / Wärtsilä) & Owner's Representative (CSIR–NIO)",
    status: "Verified Technical Foundation",
    summary:
      "Executed marine vessel engineering deliverables and represented the Government of India's CSIR–National Institute of Oceanography during the 2014 delivery of RV Sindhu Sadhana (IMO 9608855).",
  },
  {
    year: "2017",
    entity: "CRM Business Solution & Traders",
    role: "Founder",
    status: "Verified Entrepreneurial Predecessor",
    summary:
      "Founded in 2017 to coordinate commercial and advisory solutions across four domains: Spirituality, Politics, Cinema, and Sports (Cricket).",
  },
  {
    year: "Dec 16, 2020",
    entity: "Scavex Ventures India Private Limited",
    role: "Founder & Managing Director / CEO",
    status: "Active Corporate Flagship",
    summary: `Incorporated under ROC Coimbatore (CIN: ${SITE_CONFIG.corporateRecord.cin}) as a Versatile Multi-Vision Private Limited company organising ${SCAVEX_SUMMARY.divisionsCount} divisions and ${SCAVEX_SUMMARY.servicesCount} services.`,
  },
  {
    year: "Digital Ecosystem",
    entity: "Josiyar.in & Scavex Uplift India Foundation",
    role: "Guiding Astrologer & Founding Steward",
    status: "Associated Ecosystem",
    summary:
      "Lead guidance for Josiyar.in (19 Vedic advisory services) alongside separate, non-government social and entrepreneurship facilitation through Scavex Uplift India Foundation.",
  },
];

export default function EntrepreneurProfilePage() {
  return (
    <>
      <StructuredData slug="/entrepreneur-profile" />

      {/* Swiss Ledger Hero */}
      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/entrepreneur-profile" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="badge-pill">
                  11 · Venture &amp; Entrepreneurial Dossier
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Entrepreneurial Profile
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0F172A]">
                  A factual ledger of confirmed entrepreneurial formations and institutional
                  ventures built by <strong>Senthilbalaji P.</strong>—documenting verifiable
                  organisational evolution from 2017 advisory practice to Scavex Ventures India
                  Private Limited.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4">
              <div className="border-l-2 border-[#38BDF8] pl-5 text-xs leading-relaxed text-[#475569]">
                Editorial Disclosure: This dossier records only confirmed entities and registered
                positions. No unverified external investments, venture exits, or valuation figures are
                claimed.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ruled Venture Ledger */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Verified Chronology"
            title="Confirmed Venture &amp; Operational Record"
          />

          <div className="mt-10 border-t border-[#0066FF] bg-white">
            {CONFIRMED_VENTURE_LEDGER.map((row, idx) => (
              <EditorialReveal key={row.entity} delay={idx * 0.05}>
                <div className="grid gap-6 border-b border-[#E2E8F0] p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#0066FF]">
                      {row.year}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#475569]">{row.status}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <h2 className="font-editorial text-2xl font-bold text-[#0F172A]">
                      {row.entity}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      {row.role}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-[#0F172A]">{row.summary}</p>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Associated Ecosystem Verification */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Enterprise Approach"
            title="Multi-Sector Coordination Over Single-Track Ventures"
            subtitle="Connecting verified institutional entities without blurring statutory boundaries."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {ASSOCIATED_INITIATIVES.map((init) => (
              <div key={init.name} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8">
                <span className="badge-pill !text-[0.65rem]">
                  {init.category}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                  {init.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">{init.description}</p>
                {init.disclaimer && (
                  <p className="mt-3 text-xs text-[#475569]">{init.disclaimer}</p>
                )}
                <div className="mt-5">
                  <a
                    href={init.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs"
                  >
                    <span>{init.urlLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-6 border-t border-[#E2E8F0] pt-8">
            <Link href="/scavex-founder" className="editorial-link text-sm">
              <span>Scavex Founder Mandate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/scavex-owner" className="editorial-link text-sm">
              <span>Corporate Governance &amp; Ownership Record</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <PageTailCrossLinks slug="/entrepreneur-profile" />
        </div>
      </section>
    </>
  );
}
