import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Link2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/scavex-company-association");

export default function ScavexCompanyAssociationPage() {
  const officialEndpoints = [
    {
      label: "Scavex Official Corporate Website",
      url: SITE_CONFIG.officialExternalLinks.scavexHome,
      note: "Primary corporate domain for Scavex Ventures India Private Limited",
    },
    {
      label: "Official Founder Page on Scavex.in",
      url: SITE_CONFIG.officialExternalLinks.scavexFounder,
      note: "Corporate listing of Mr. P. SenthilBalaji as Founder & Managing Director",
    },
    {
      label: "Scavex Corporate Governance Hub",
      url: SITE_CONFIG.officialExternalLinks.scavexCorporate,
      note: "Memorandum of Association institutional pillars (Sections 27–37)",
    },
    {
      label: "Scavex Initiatives & Social Welfare",
      url: SITE_CONFIG.officialExternalLinks.scavexInitiatives,
      note: "Details on Scavex Uplift India Foundation and Josiyar.in",
    },
    {
      label: "Josiyar.in — Astrology & Spiritual Platform",
      url: SITE_CONFIG.officialExternalLinks.josiyar,
      note: "Official Vedic astrology brand operated under Scavex Ventures",
    },
  ];

  return (
    <>
      <StructuredData slug="/scavex-company-association" />

      {/* Header */}
      <section className="border-b border-[#e3dfd6] bg-[#121519] pt-10 pb-16 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-company-association" dark />
          <VerifiedEntityPill dark label="Official Entity Association & Registry Reference" />
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Official Company Association: Senthilbalaji P. &amp; Scavex
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd2dc] sm:text-lg">
            An authoritative cross-reference connecting the personal executive identity of{" "}
            <strong className="text-white">Senthilbalaji P.</strong> with the registered corporate
            entity <strong className="text-white">{SITE_CONFIG.verifiedContact.corporateName}</strong>{" "}
            and its verified web properties.
          </p>
        </div>
      </section>

      {/* Entity Pairing & Official Links */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Person Card */}
            <div className="rounded-xl border border-[#d8d2c5] bg-white p-6 lg:col-span-4">
              <ExecutivePortrait
                priority
                variant="minimal"
                caption="Person Entity · Senthilbalaji P."
              />
              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[#555e6b]">Personal Brand Name</dt>
                  <dd className="font-bold text-[#111418]">{SITE_CONFIG.brandName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#555e6b]">Corporate Naming Style</dt>
                  <dd className="font-semibold text-[#111418]">
                    {SITE_CONFIG.alternateOfficialName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#555e6b]">Verified Designations</dt>
                  <dd className="text-[#2e343d]">
                    Founder, Managing Director &amp; Chief Executive Officer
                  </dd>
                </div>
              </dl>
            </div>

            {/* Organisation & Official Endpoints */}
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efeae0] pb-5">
                  <div>
                    <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#135d47]">
                      Associated Corporate Entity
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
                      {SITE_CONFIG.verifiedContact.corporateName}
                    </h2>
                  </div>
                  <Image
                    src={SITE_CONFIG.scavexLogoPath}
                    alt={SITE_CONFIG.scavexLogoAlt}
                    width={180}
                    height={54}
                    className="h-auto w-36 object-contain"
                  />
                </div>

                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  <div className="rounded-lg bg-[#f8f7f4] p-4">
                    <dt className="text-xs font-medium text-[#555e6b]">CIN</dt>
                    <dd className="font-mono-tabular mt-1 font-bold text-[#111418]">
                      {SITE_CONFIG.corporateRecord.cin}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#f8f7f4] p-4">
                    <dt className="text-xs font-medium text-[#555e6b]">Incorporation Date</dt>
                    <dd className="mt-1 font-semibold text-[#111418]">
                      {SITE_CONFIG.corporateRecord.incorporationDateDisplay}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#f8f7f4] p-4 sm:col-span-2">
                    <dt className="text-xs font-medium text-[#555e6b]">Registered Office</dt>
                    <dd className="mt-1 text-[#2e343d]">
                      {SITE_CONFIG.verifiedContact.registeredOffice}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7">
                <div className="flex items-center gap-2 text-[#856114]">
                  <Link2 className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-[#111418]">
                    Verified Official External References
                  </h2>
                </div>
                <p className="mt-1 text-xs text-[#555e6b]">
                  Only genuine, verified institutional websites operated by Scavex Ventures are
                  listed below.
                </p>

                <ul className="mt-5 space-y-3">
                  {officialEndpoints.map((ep) => (
                    <li
                      key={ep.url}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-[#e3dfd6] bg-[#f8f7f4] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="flex items-center gap-2 text-sm font-bold text-[#111418]">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#135d47]"
                            aria-hidden="true"
                          />
                          <span>{ep.label}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-[#555e6b]">{ep.note}</p>
                      </div>
                      <a
                        href={ep.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-md border border-[#121519]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#135d47] hover:border-[#856114]"
                      >
                        <span>Open Link</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/scavex-owner"
                    className="inline-flex min-h-[42px] items-center rounded-md bg-[#121519] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Corporate Ownership Clarification
                  </Link>
                  <Link
                    href="/contact-senthilbalaji"
                    className="inline-flex min-h-[42px] items-center rounded-md border border-[#121519]/20 px-4 py-2 text-xs font-semibold text-[#111418]"
                  >
                    Contact Executive Desk
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-company-association" />
    </>
  );
}
