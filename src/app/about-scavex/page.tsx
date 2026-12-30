import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { ASSOCIATED_INITIATIVES, SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal } from "@/components/ExecutiveMotion";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/about-scavex");

export default function AboutScavexPage() {
  return (
    <>
      <StructuredData slug="/about-scavex" />

      {/* Distinct Compact Organisational Banner */}
      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/about-scavex" />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="badge-pill">Page 07 · Corporate Entity &amp; Structure</span>
              <h1 className="font-editorial mt-3 text-3xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
                {SCAVEX_SUMMARY.legalName}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
                Official corporate profile of the Versatile Multi-Vision company founded on{" "}
                <strong>{SCAVEX_SUMMARY.incorporatedOn}</strong> in{" "}
                <strong>{SCAVEX_SUMMARY.headquarters}</strong>, operating{" "}
                <strong>{SCAVEX_SUMMARY.divisionsCount} divisions</strong> and{" "}
                <strong>{SCAVEX_SUMMARY.servicesCount} structured services</strong>.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light-primary !text-xs"
              >
                <span>Visit Official Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
              </a>
              <Link href="/scavex-business-activities" className="btn-light-secondary !text-xs">
                <span>Browse All 26 Divisions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Facts & Corporate Emblem */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="coral-card p-7">
                <div className="flex items-center gap-4 border-b border-[#F1F5F9] pb-5">
                  <Image
                    src="/images/scavex-emblem.jpg"
                    alt="Scavex Ventures India Private Limited official corporate emblem founded by P. SenthilBalaji (SenthilBalaji P)"
                    title="Scavex Ventures Official Corporate Emblem — Founded by P. SenthilBalaji"
                    width={64}
                    height={64}
                    unoptimized
                    className="h-14 w-14 rounded-xl border border-[#E2E8F0] object-cover"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#15803D]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Active Corporate Registry
                    </span>
                    <p className="font-editorial text-xl font-bold text-[#0F172A]">
                      Scavex Ventures
                    </p>
                  </div>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2.5">
                    <dt className="text-[#64748B]">Corporate ID (CIN)</dt>
                    <dd className="font-mono-tabular font-bold text-[#0F172A]">
                      {SITE_CONFIG.corporateRecord.cin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2.5">
                    <dt className="text-[#64748B]">Incorporation Date</dt>
                    <dd className="font-medium text-[#0F172A]">{SCAVEX_SUMMARY.incorporatedOn}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2.5">
                    <dt className="text-[#64748B]">Registrar</dt>
                    <dd className="text-right text-[#334155]">{SITE_CONFIG.corporateRecord.roc}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2.5">
                    <dt className="text-[#64748B]">Company Class</dt>
                    <dd className="text-right text-[#334155]">Private Limited (Non-Govt)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">Service Architecture</dt>
                    <dd className="font-semibold text-[#0F172A]">
                      {SCAVEX_SUMMARY.divisionsCount} Divisions · {SCAVEX_SUMMARY.servicesCount} Services
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <EditorialReveal>
                <div className="coral-card p-8">
                  <span className="badge-pill">Published Corporate Mission</span>
                  <p className="font-editorial mt-4 text-xl leading-snug font-bold text-[#0F172A] sm:text-2xl">
                    &ldquo;{SCAVEX_SUMMARY.mission}&rdquo;
                  </p>
                </div>
              </EditorialReveal>
              <EditorialReveal delay={0.05}>
                <div className="rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-8">
                  <span className="badge-pill">Long-Term Institutional Vision</span>
                  <p className="font-editorial mt-4 text-xl leading-snug font-bold text-[#0F172A] sm:text-2xl">
                    &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
                  </p>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Associated Ecosystem Brands & Foundation */}
      <section className="border-t border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Ecosystem Entities"
            title="Associated Brands &amp; Social Initiatives"
            subtitle="Scavex Ventures maintains strict structural separation between commercial divisions, digital astrology, and community welfare."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="coral-card overflow-hidden p-3">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#F3F4F6]">
                  <Image
                    src="/images/scavex-ventures-p-senthilbalaji-corporate-hq.jpg"
                    alt="Scavex Ventures India Private Limited corporate headquarters led by P. SenthilBalaji in Udumalpet, Tamil Nadu"
                    title="Scavex Ventures Corporate Headquarters — Udumalpet, Tamil Nadu"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                    <Building2 className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                    Udumalpet, Tirupur District, Tamil Nadu
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {ASSOCIATED_INITIATIVES.map((item) => (
                <div key={item.name} className="coral-card p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-bold text-[#0F172A]">{item.name}</h3>
                    <span className="badge-pill !text-[0.62rem]">{item.category}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.description}</p>
                  {item.disclaimer && (
                    <p className="mt-3 border-l-2 border-[#B89860] pl-3 text-xs leading-relaxed text-[#64748B]">
                      Disclosure: {item.disclaimer}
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

              <div className="pt-2">
                <Link href="/corporate-leadership" className="btn-light-secondary !text-xs">
                  <span>Inspect 11 MOA Corporate Governance Pillars (Sections 27–37)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/about-scavex" />
    </>
  );
}
