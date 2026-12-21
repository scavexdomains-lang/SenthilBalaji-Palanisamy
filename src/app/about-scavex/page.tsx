import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2 } from "lucide-react";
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

export const metadata = buildPageMetadata("/about-scavex");

export default function AboutScavexPage() {
  return (
    <>
      <StructuredData slug="/about-scavex" />

      {/* Institutional Annual Report Masthead */}
      <section className="border-b border-[#E7E3DB] bg-[#F8F7F3] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/about-scavex" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
                  07 · Institutional Overview
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  About Scavex Ventures India Private Limited
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
                  Founded and led by Chief Executive Officer{" "}
                  <strong>Senthilbalaji P.</strong> on {SCAVEX_SUMMARY.incorporatedOn},{" "}
                  <strong>{SCAVEX_SUMMARY.legalName}</strong> operates as a{" "}
                  <em>{SCAVEX_SUMMARY.positioning}</em> from Udumalpet, Tamil Nadu—integrating
                  analytical engineering, institutional advisory, industrial trade, and digital
                  innovation.
                </p>
                <div className="mt-8 flex flex-wrap gap-5">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexAbout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    <span>Official Scavex.in Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                  </a>
                  <Link
                    href="/scavex-business-activities"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#E7E3DB] bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#172B45] hover:border-[#172B45]"
                  >
                    <span>Explore 26 Operating Divisions</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7D6435]" aria-hidden="true" />
                  </Link>
                </div>
              </HeroStagger>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-[#E7E3DB] bg-white p-8">
                <div className="flex items-center gap-4 border-b border-[#E7E3DB] pb-5">
                  <Image
                    src={SITE_CONFIG.scavexLogoPath}
                    alt={SITE_CONFIG.scavexLogoAlt}
                    width={52}
                    height={52}
                    className="h-12 w-12 object-contain"
                  />
                  <div>
                    <p className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.16em] text-[#7D6435]">
                      Corporate Registry
                    </p>
                    <p className="font-editorial text-xl font-medium text-[#172B45]">
                      Scavex Ventures
                    </p>
                  </div>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#666A70]">CIN</dt>
                    <dd className="font-mono-tabular font-medium text-[#172B45]">
                      {SITE_CONFIG.corporateRecord.cin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#666A70]">Incorporated</dt>
                    <dd className="text-[#202329]">{SCAVEX_SUMMARY.incorporatedOn}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#666A70]">Structure</dt>
                    <dd className="text-right text-[#202329]">Private Limited (Non-Govt)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#666A70]">Catalog Scope</dt>
                    <dd className="text-[#202329]">
                      {SCAVEX_SUMMARY.divisionsCount} Divisions · {SCAVEX_SUMMARY.servicesCount} Services
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Annual Report Spread */}
      <section className="border-b border-[#E7E3DB] bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Corporate Charter"
            title="Stated Mission & Organisational Vision"
            subtitle="Published by Scavex Ventures India Private Limited across its official corporate documentation."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <EditorialReveal>
              <div className="h-full border-t-2 border-[#172B45] bg-[#F8F7F3] p-8 sm:p-10">
                <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  Corporate Mission
                </span>
                <p className="font-editorial mt-4 text-2xl leading-snug text-[#172B45]">
                  &ldquo;{SCAVEX_SUMMARY.mission}&rdquo;
                </p>
              </div>
            </EditorialReveal>
            <EditorialReveal delay={0.1}>
              <div className="h-full border-t-2 border-[#B69A65] bg-[#F0EEE8] p-8 sm:p-10">
                <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  Long-Term Vision
                </span>
                <p className="font-editorial mt-4 text-2xl leading-snug text-[#172B45]">
                  &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Associated Ecosystem & Corporate Photography */}
      <section className="bg-[#F8F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border border-[#E7E3DB] bg-white p-3">
                <div className="relative aspect-[3/2] overflow-hidden bg-[#F0EEE8]">
                  <Image
                    src="/images/corporate-office.jpg"
                    alt="Executive corporate infrastructure associated with Scavex Ventures India Private Limited"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 text-xs text-[#666A70]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#172B45]">
                    <Building2 className="h-3.5 w-3.5 text-[#7D6435]" aria-hidden="true" />
                    Registered HQ: Udumalpet, Tamil Nadu
                  </span>
                  <span className="font-mono-tabular">ROC Coimbatore</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExecutiveSectionHeader
                index="Associated Initiatives"
                title="Ecosystem Entities Guided Under Founder Stewardship"
              />
              <div className="mt-8 divide-y divide-[#E7E3DB] border-y border-[#E7E3DB] bg-white px-6 sm:px-8">
                {ASSOCIATED_INITIATIVES.map((item) => (
                  <div key={item.name} className="py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-medium text-[#172B45]">
                        {item.name}
                      </h3>
                      <span className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.16em] text-[#7D6435]">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-[#202329]">
                      {item.description}
                    </p>
                    {item.disclaimer && (
                      <p className="mt-2 border-l-2 border-[#B69A65] pl-3 text-xs leading-relaxed text-[#666A70]">
                        Notice: {item.disclaimer}
                      </p>
                    )}
                    <div className="mt-4">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-xs"
                      >
                        <span>{item.urlLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/about-scavex" />
        </div>
      </section>
    </>
  );
}
