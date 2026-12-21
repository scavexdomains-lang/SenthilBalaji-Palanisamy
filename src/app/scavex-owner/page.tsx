import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/scavex-owner");

export default function ScavexOwnerPage() {
  const comparisons = [
    {
      role: "Founder",
      definition:
        "The individual who conceived the enterprise, drafted its multi-vision mandate, and initiated incorporation on December 16, 2020.",
      status:
        "Verified: Senthilbalaji P. (Mr. P. SenthilBalaji) is the official Founder of Scavex Ventures India Private Limited.",
    },
    {
      role: "CEO / Managing Director",
      definition:
        "The senior-most executive officer entrusted with strategic leadership, operational alignment, and corporate administration.",
      status:
        "Verified: Publicly listed on scavex.in and corporate communications as Founder & Managing Director.",
    },
    {
      role: "Board Director",
      definition:
        "A fiduciary member of the statutory Board registered with the Ministry of Corporate Affairs (MCA) under the Companies Act, 2013.",
      status:
        "Verified: Serves on the Board alongside Managing Director Varadaraj Sinduja (DIN: 08997670).",
    },
    {
      role: "Shareholder (Equity Owner)",
      definition:
        "Legal holder of equity shares in a private limited company—a separate legal entity distinct from its individual officers.",
      status:
        "Statutory Note: Equity ownership is recorded strictly in official MCA/ROC filings; unverified shareholding percentages are not published here.",
    },
  ];

  return (
    <>
      <StructuredData slug="/scavex-owner" />

      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-owner" />
          <HeroStagger>
            <span className="badge-pill">
              05 · Corporate Identity &amp; Ownership Clarification
            </span>
            <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
              Scavex Ownership &amp; Leadership Identity
            </h1>
            <RuleReveal className="mt-6 w-24" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#475569]">
              Because public searches frequently ask about the &ldquo;Owner of Scavex&rdquo;, this
              reference explains the corporate structure of{" "}
              <strong className="text-[#0F172A]">{SITE_CONFIG.verifiedContact.corporateName}</strong>{" "}
              and clarifies Senthilbalaji P.&apos;s verified Founder and CEO / Managing Director
              designations.
            </p>
          </HeroStagger>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Statutory Record Sheet */}
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#0066FF] bg-[#F1F5F9] p-7">
                <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[#0066FF]">
                  Official Corporate Record
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                  {SITE_CONFIG.verifiedContact.corporateName}
                </h2>
                <dl className="mt-5 divide-y divide-[#CBD5E1] text-sm">
                  <div className="py-3">
                    <dt className="text-xs text-[#475569]">CIN</dt>
                    <dd className="font-mono-tabular mt-0.5 font-semibold text-[#0066FF]">
                      {SITE_CONFIG.corporateRecord.cin}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[#475569]">Incorporated</dt>
                    <dd className="mt-0.5 font-medium text-[#0F172A]">
                      {SITE_CONFIG.corporateRecord.incorporationDateDisplay}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[#475569]">Registrar</dt>
                    <dd className="mt-0.5 text-[#0F172A]">{SITE_CONFIG.corporateRecord.roc}</dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[#475569]">Board of Directors</dt>
                    <dd className="mt-1 space-y-1.5 text-xs">
                      {SITE_CONFIG.corporateRecord.directors.map((d) => (
                        <div key={d.name}>
                          <strong className="block text-[#0066FF]">{d.name}</strong>
                          <span className="text-[#475569]">{d.role}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 btn-light-primary !w-full !text-xs"
                  >
                    <span>Official Website: Scavex.in</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Legal Role Distinction Table */}
            <div className="lg:col-span-8">
              <ExecutiveSectionHeader
                index="Governance Distinction"
                title="Founder, CEO, Director & Shareholder"
              />
              <div className="mt-6 overflow-x-auto border border-[#E2E8F0]">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="visually-hidden">
                    Distinction between Founder, CEO, Director, and Shareholder
                  </caption>
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono-tabular text-xs uppercase tracking-wider text-[#0066FF]">
                      <th scope="col" className="p-4 font-semibold">
                        Role
                      </th>
                      <th scope="col" className="p-4 font-semibold">
                        Corporate Meaning
                      </th>
                      <th scope="col" className="p-4 font-semibold">
                        Verified Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {comparisons.map((row) => (
                      <tr key={row.role}>
                        <td className="p-4 align-top font-semibold text-[#0066FF]">{row.role}</td>
                        <td className="p-4 align-top text-[#475569]">{row.definition}</td>
                        <td className="p-4 align-top font-medium text-[#0F172A]">{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 flex flex-wrap gap-5">
                <Link href="/scavex-company-association" className="editorial-link text-sm">
                  Official Company Association Registry &#8594;
                </Link>
                <Link href="/contact-senthilbalaji" className="editorial-link text-sm">
                  Corporate Verification Enquiries &#8594;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-owner" />
    </>
  );
}
