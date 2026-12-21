import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Globe, Layers, ShieldAlert } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { Breadcrumbs, PageTailCrossLinks } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/innovation-enterprise");

export default function InnovationEnterprisePage() {
  return (
    <>
      <StructuredData slug="/innovation-enterprise" />

      {/* Blueprint Architectural Header */}
      <section className="bg-charcoal-grid border-b border-white/10 bg-[#0a0b0d] pt-10 pb-16 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/innovation-enterprise" dark />
          <p className="font-mono-tabular text-xs font-bold tracking-[0.18em] uppercase text-[#d4ad4e]">
            Systems Thinking &amp; Applied Modernisation
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Innovation and Enterprise Development
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd2dc] sm:text-lg">
            Senthilbalaji P.&apos;s perspective on modernising traditional advisory and regional
            commerce through structured digital systems, e-commerce engineering, AI workflow
            consultancy, and disciplined enterprise processes.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-xl border border-[#d8d2c5] bg-white p-7">
              <Cpu className="h-6 w-6 text-[#135d47]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#111418]">
                Applied Technology Consultancy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Through Scavex&apos;s Agri &amp; E-Commerce Technology and Blockchain &amp; Crypto
                Tech divisions, enterprise development focuses on practical digital tooling: AI
                business workflows, supply-chain traceability, e-commerce scaling, and electronics
                systems integration.
              </p>
            </article>

            <article className="rounded-xl border border-[#d8d2c5] bg-white p-7">
              <Globe className="h-6 w-6 text-[#856114]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#111418]">
                Modernising Cultural Services: Josiyar.in
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Traditional Vedic astrology and horoscope consultation have historically operated
                informally. Through{" "}
                <a
                  href={SITE_CONFIG.officialExternalLinks.josiyar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#135d47] underline"
                >
                  Josiyar.in
                </a>
                , Scavex delivers structured digital horoscope generation, online consultation
                booking, and verified spiritual product access under corporate accountability.
              </p>
            </article>

            <article className="rounded-xl border border-[#d8d2c5] bg-white p-7">
              <Layers className="h-6 w-6 text-[#135d47]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#111418]">
                Engineering-Led Process Design
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Innovation inside Scavex prioritises operational clarity—mapping 313 specialised
                services across 26 clean divisions so clients and corporate partners can locate
                exact capabilities without ambiguity.
              </p>
            </article>
          </div>

          {/* Factual Integrity Disclosure */}
          <div className="mt-10 rounded-xl border border-[#b88c2e]/40 bg-[#fbf6ea] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#856114]" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#111418]">
                  Commitment to Verifiable Technology Claims
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2e343d]">
                  In keeping with institutional transparency, this executive portfolio does not
                  claim unverified patents, proprietary inventions, or speculative technological
                  breakthroughs. Section 30 of Scavex&apos;s corporate capabilities establishes the
                  statutory framework for future intellectual property stewardship as technologies
                  and industrial processes are formally developed or licensed.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/scavex-business-activities"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <span>Inspect All 26 Scavex Divisions</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.officialExternalLinks.josiyar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#121519]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418]"
            >
              <span>Visit Josiyar.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/innovation-enterprise" />
    </>
  );
}
