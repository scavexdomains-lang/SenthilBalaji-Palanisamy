import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs, PageTailCrossLinks, VerifiedEntityPill } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/professional-principles");

const PRINCIPLES = [
  {
    code: "P-01",
    name: "Integrity in Representation",
    summary:
      "Maintaining factual accuracy in corporate credentials, service scopes, and institutional disclosures—never overstating statutory roles or unverified outcomes.",
  },
  {
    code: "P-02",
    name: "Accountability in Execution",
    summary:
      "Anchoring consultancy and commercial delivery in clear documentation, defined deliverables, and responsible follow-through.",
  },
  {
    code: "P-03",
    name: "Professionalism Across Domains",
    summary:
      "Applying consistent corporate conduct whether advising on maritime engineering, industrial trade, public affairs, or traditional Vedic counsel.",
  },
  {
    code: "P-04",
    name: "Organisational Responsibility",
    summary:
      "Upholding structured corporate separation between commercial divisions, statutory governance pillars, and community welfare initiatives.",
  },
  {
    code: "P-05",
    name: "Long-Term Thinking",
    summary:
      "Prioritising multi-year institutional stability, sustainable client trust, and measured capacity building over short-term expediency.",
  },
  {
    code: "P-06",
    name: "Lawful Business Ethics",
    summary:
      "Operating all commercial services, government liaison advisory, financial facilitation, and digital platforms strictly within Indian statutory frameworks.",
  },
  {
    code: "P-07",
    name: "Continuous Development",
    summary:
      "Advancing from mechanical engineering and naval architecture into multi-sector business administration and digital systems through ongoing learning.",
  },
];

export default function ProfessionalPrinciplesPage() {
  return (
    <>
      <StructuredData slug="/professional-principles" />

      {/* Ivory & Gold Charter Header */}
      <section className="border-b border-[#e3dfd6] bg-[#fbf6ea] pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/professional-principles" />
          <VerifiedEntityPill label="Executive Charter · Confirmed Standards" />
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Professional Principles and Values
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#2e343d] sm:text-lg">
            Seven foundational standards reflected across Senthilbalaji P.&apos;s executive tenure
            and the publicly articulated governance policies of Scavex Ventures India Private
            Limited.
          </p>
        </div>
      </section>

      {/* 7-Pillar Charter Grid */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <article
                key={p.code}
                className="flex flex-col justify-between rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7 transition-colors hover:border-[#b88c2e]"
              >
                <div>
                  <span className="font-mono-tabular inline-block rounded border border-[#b88c2e]/40 bg-white px-2.5 py-1 text-xs font-bold text-[#856114]">
                    {p.code}
                  </span>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#111418]">{p.name}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{p.summary}</p>
                </div>
              </article>
            ))}

            {/* 8th Grid Card: Editorial Anchor */}
            <div className="flex flex-col justify-between rounded-xl border border-[#b88c2e]/40 bg-[#121519] p-7 text-white">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#d4ad4e]">
                  Institutional Commitment
                </p>
                <h2 className="mt-3 font-editorial text-2xl font-medium leading-snug text-white">
                  Clarity in every mandate; accountability in every sector.
                </h2>
              </div>
              <div className="mt-6">
                <Link
                  href="/leadership-philosophy"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d4ad4e] hover:text-white"
                >
                  <span>Read Leadership Philosophy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/professional-principles" />
    </>
  );
}
