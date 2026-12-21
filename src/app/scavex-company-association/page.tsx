import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { ASSOCIATED_INITIATIVES, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/scavex-company-association");

const ENTITY_RELATIONS = [
  {
    subject: "Senthilbalaji P. (Mr. P. SenthilBalaji / Senthilbalaji Palanisamy)",
    relation: "Founder & Managing Director / Chief Executive Officer",
    target: "Scavex Ventures India Private Limited",
    evidence: `Incorporated ${SITE_CONFIG.corporateRecord.incorporationDateDisplay} · CIN ${SITE_CONFIG.corporateRecord.cin}`,
    url: SITE_CONFIG.officialExternalLinks.scavexFounder,
  },
  {
    subject: "Senthilbalaji P.",
    relation: "Guiding Vedic Astrologer & Platform Steward",
    target: "Josiyar.in (Astrology & Spiritual Ecosystem)",
    evidence: "19 structured Vedic astrology, Vasthu, numerology & spiritual consultation services",
    url: SITE_CONFIG.officialExternalLinks.josiyar,
  },
  {
    subject: "Scavex Ventures India Private Limited",
    relation: "Associated Social & Entrepreneurship Initiative",
    target: "Scavex Uplift India Foundation",
    evidence: "Non-government community initiative & eligible scheme documentation facilitation",
    url: SITE_CONFIG.officialExternalLinks.scavexInitiatives,
  },
];

export default function ScavexCompanyAssociationPage() {
  return (
    <>
      <StructuredData slug="/scavex-company-association" />

      <section className="border-b border-[#E7E3DB] bg-[#F0EEE8] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-company-association" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  17 · Entity Verification &amp; Official Record
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Senthilbalaji P. &amp; Scavex — Official Company Association
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
                  Primary public entity verification linking{" "}
                  <strong>{SITE_CONFIG.brandName}</strong> to{" "}
                  <strong>{SITE_CONFIG.verifiedContact.corporateName}</strong> (
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#B69A65] underline-offset-4 hover:text-[#172B45]"
                  >
                    scavex.in
                  </a>
                  ), documenting verified corporate designations, registration particulars, and
                  official company links.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 border border-[#E7E3DB] bg-white p-6">
                <Image
                  src={SITE_CONFIG.scavexLogoPath}
                  alt={SITE_CONFIG.scavexLogoAlt}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <div>
                  <span className="inline-flex items-center gap-1 font-mono-tabular text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#7D6435]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Corporate Entity
                  </span>
                  <p className="mt-1 font-editorial text-lg font-medium text-[#172B45]">
                    {SCAVEX_SUMMARY.legalName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Entity Verification Matrix */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Official Corporate Graph"
            title="Verified Institutional Relationships"
          />

          <div className="mt-10 overflow-x-auto border border-[#E7E3DB]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7E3DB] bg-[#F8F7F3]">
                  <th className="p-4 font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#666A70]">
                    Principal / Entity
                  </th>
                  <th className="p-4 font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#666A70]">
                    Verified Relationship
                  </th>
                  <th className="p-4 font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#666A70]">
                    Associated Organisation
                  </th>
                  <th className="p-4 font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#666A70]">
                    Official Reference
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E3DB]">
                {ENTITY_RELATIONS.map((rel) => (
                  <tr key={rel.target} className="bg-white hover:bg-[#F8F7F3]/60">
                    <td className="p-5 font-medium text-[#172B45]">{rel.subject}</td>
                    <td className="p-5 text-[#202329]">{rel.relation}</td>
                    <td className="p-5">
                      <p className="font-medium text-[#172B45]">{rel.target}</p>
                      <p className="mt-1 text-xs text-[#666A70]">{rel.evidence}</p>
                    </td>
                    <td className="p-5">
                      <a
                        href={rel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-xs"
                      >
                        <span>Visit Official Link</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Official External URL Directory & Corporate Particulars */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="border border-[#E7E3DB] bg-[#F8F7F3] p-8 lg:col-span-6">
              <h2 className="font-editorial text-2xl font-medium text-[#172B45]">
                Registered Corporate Particulars
              </h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#E7E3DB] pb-2.5">
                  <dt className="text-[#666A70]">Legal Name</dt>
                  <dd className="text-right font-medium text-[#172B45]">
                    {SITE_CONFIG.verifiedContact.corporateName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E7E3DB] pb-2.5">
                  <dt className="text-[#666A70]">CIN</dt>
                  <dd className="font-mono-tabular font-medium text-[#172B45]">
                    {SITE_CONFIG.corporateRecord.cin}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E7E3DB] pb-2.5">
                  <dt className="text-[#666A70]">Registrar</dt>
                  <dd className="text-right text-[#202329]">{SITE_CONFIG.corporateRecord.roc}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#666A70]">Registered Address</dt>
                  <dd className="max-w-xs text-right text-[#202329]">
                    {SITE_CONFIG.verifiedContact.registeredOffice}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[#E7E3DB] bg-white p-8 lg:col-span-6">
              <h2 className="font-editorial text-2xl font-medium text-[#172B45]">
                Official Scavex Digital Links
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Scavex Official Website", href: SITE_CONFIG.officialExternalLinks.scavexHome },
                  { label: "Scavex Founder Page", href: SITE_CONFIG.officialExternalLinks.scavexFounder },
                  { label: "Scavex About Page", href: SITE_CONFIG.officialExternalLinks.scavexAbout },
                  { label: "Scavex 26 Services", href: SITE_CONFIG.officialExternalLinks.scavexServices },
                  { label: "Scavex Corporate Profile", href: SITE_CONFIG.officialExternalLinks.scavexCorporate },
                  { label: "Josiyar.in Platform", href: ASSOCIATED_INITIATIVES[0].url },
                ].map((ext) => (
                  <a
                    key={ext.href}
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#E7E3DB] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#172B45] transition-colors hover:border-[#172B45] hover:bg-[#F8F7F3]"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7D6435]" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/scavex-owner" className="editorial-link text-sm">
                  <span>Clarification on Ownership &amp; Directorship</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/scavex-company-association" />
        </div>
      </section>
    </>
  );
}
