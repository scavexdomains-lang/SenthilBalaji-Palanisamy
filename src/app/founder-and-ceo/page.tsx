import Link from "next/link";
import { ArrowRight, Compass, Cpu } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { VERIFIED_MILESTONES } from "@/content/biography";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/founder-and-ceo");

export default function FounderAndCeoPage() {
  return (
    <>
      <StructuredData slug="/founder-and-ceo" />

      {/* Consolidated Dual-Mandate Split Hero */}
      <section className="border-b border-[#e3dfd6] bg-[#f8f7f4] pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/founder-and-ceo" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VerifiedEntityPill label="Consolidated Executive Profile · Founder & CEO" />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
                Founder and Chief Executive Officer — Senthilbalaji P.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
                A unified view of how Senthilbalaji P. pairs his founding vision for Scavex
                Ventures India Private Limited with ongoing executive leadership as Managing
                Director and Chief Executive Officer.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/scavex-founder"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <span>Dedicated Founder Profile</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                </Link>
                <Link
                  href="/scavex-ceo"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#121519]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418]"
                >
                  <span>Dedicated CEO Mandate</span>
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[360px] lg:col-span-5">
              <ExecutivePortrait
                priority
                variant="framed"
                caption="Founder & CEO · Scavex Ventures India Pvt. Ltd."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bifurcated Mandate Comparison */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#b88c2e]/40 bg-[#121519] p-8 text-white">
              <div className="flex items-center gap-3 text-[#d4ad4e]">
                <Compass className="h-6 w-6" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-bold tracking-widest uppercase">
                  Mandate Part A
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold">
                The Founder Identity
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cbd2dc]">
                Conceived Scavex Ventures India Private Limited after founding CRM Business Solution
                &amp; Traders in 2017. Defined the company&apos;s Multi-Vision institutional thesis
                bridging traditional knowledge systems with modern industry.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#e5e7eb]">
                <li>• Incorporated Scavex Ventures on December 16, 2020 in Udumalpet, Tamil Nadu</li>
                <li>• Architected 26 commercial divisions and 11 statutory governance pillars</li>
                <li>• Established Josiyar.in and Scavex Uplift India Foundation initiatives</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#d8d2c5] bg-[#f8f7f4] p-8 text-[#111418]">
              <div className="flex items-center gap-3 text-[#135d47]">
                <Cpu className="h-6 w-6" aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-bold tracking-widest uppercase">
                  Mandate Part B
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold">
                The Chief Executive Role
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Exercises day-to-day strategic and institutional management as Managing Director /
                CEO—applying Mechanical Engineering and Naval Architecture discipline to corporate
                administration and client execution.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[#d8d2c5] pt-5 text-sm text-[#2e343d]">
                <li>• Oversees service standards across 116 subcategories and 313 service tracks</li>
                <li>• Coordinates board governance alongside Managing Director Varadaraj Sinduja</li>
                <li>• Stewards ethical disclosures, compliance, and long-term expansion</li>
              </ul>
            </div>
          </div>

          {/* Unified Timeline Strip */}
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-[#111418]">
              Verified Career Progression Underpinning Both Roles
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_MILESTONES.map((m) => (
                <div key={m.title} className="rounded-xl border border-[#d8d2c5] bg-white p-5">
                  <p className="font-mono-tabular text-xs font-bold text-[#856114]">{m.period}</p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#111418]">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#135d47]">{m.organisation}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#555e6b]">{m.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/founder-and-ceo" />
    </>
  );
}
