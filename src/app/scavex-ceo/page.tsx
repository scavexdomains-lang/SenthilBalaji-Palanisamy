import Link from "next/link";
import { ArrowRight, Briefcase, CheckSquare, FileCheck2, Network, Scale, Target } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/scavex-ceo");

export default function ScavexCeoPage() {
  const ceoMandates = [
    {
      icon: Target,
      code: "01",
      title: "Strategic Direction & Capital Allocation",
      desc: "Establishing multi-year operational priorities across Scavex's 26 divisions, balancing emerging technology consulting with traditional advisory and industrial trade.",
    },
    {
      icon: Network,
      code: "02",
      title: "Divisional Oversight & Alignment",
      desc: "Coordinating specialist leads and commercial units—from Maritime & Shipbuilding and Corporate Management to Josiyar.in—ensuring consistent service standards.",
    },
    {
      icon: Scale,
      code: "03",
      title: "Governance & Statutory Integrity",
      desc: "Maintaining strict compliance across corporate filings, contractual commitments, and the 11 institutional capability pillars defined under Scavex's Memorandum of Association.",
    },
    {
      icon: Briefcase,
      code: "04",
      title: "Institutional & Government Liaison",
      desc: "Guiding lawful stakeholder engagement, corporate partnerships, and transparent documentation frameworks for commercial and institutional clients.",
    },
    {
      icon: FileCheck2,
      code: "05",
      title: "Disciplined Decision-Making",
      desc: "Applying engineering feasibility analysis, regulatory awareness, and risk assessment before committing organisational resources to new initiatives.",
    },
    {
      icon: CheckSquare,
      code: "06",
      title: "Brand Stewardship & Public Trust",
      desc: "Protecting the credibility of Scavex Ventures, Josiyar.in, and Scavex Uplift India Foundation through clear public disclosures and realistic commitments.",
    },
  ];

  return (
    <>
      <StructuredData slug="/scavex-ceo" />

      {/* Obsidian Executive Command Header */}
      <section className="border-b border-[#b88c2e]/30 bg-[#0a0b0d] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-ceo" dark />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VerifiedEntityPill dark label="Chief Executive Officer · Managing Director" />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Senthilbalaji P. — CEO of Scavex
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#cbd2dc]">
                Serving as Chief Executive Officer and Managing Director of{" "}
                <strong className="text-white">{SCAVEX_SUMMARY.legalName}</strong>, Senthilbalaji
                P. leads executive management, divisional coordination, and corporate development
                across a multi-sector organisation headquartered in Udumalpet, Tamil Nadu.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-white/10 bg-[#121519] p-4">
                  <p className="font-mono-tabular text-xs text-[#d4ad4e]">EXECUTIVE MANDATE</p>
                  <p className="mt-1 font-display text-base font-bold">Managing Director / CEO</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#121519] p-4">
                  <p className="font-mono-tabular text-xs text-[#d4ad4e]">COMMERCIAL SPAN</p>
                  <p className="mt-1 font-display text-base font-bold">26 Active Divisions</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#121519] p-4">
                  <p className="font-mono-tabular text-xs text-[#d4ad4e]">GOVERNANCE BASE</p>
                  <p className="mt-1 font-display text-base font-bold">11 MOA Pillars (27–37)</p>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[340px] lg:col-span-4">
              <ExecutivePortrait
                priority
                variant="dark"
                caption="CEO & Managing Director · Scavex Ventures"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6-Pillar CEO Responsibility Matrix */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
              Executive Responsibilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#111418]">
              Chief Executive Governance &amp; Operational Priorities
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ceoMandates.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.code}
                  className="rounded-xl border border-[#d8d2c5] bg-white p-7 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular rounded bg-[#121519] px-2.5 py-1 text-xs font-bold text-[#d4ad4e]">
                      MANDATE {item.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#135d47]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#111418]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Decision-Making Approach */}
      <section className="border-t border-[#e3dfd6] bg-white py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-[#d8d2c5] bg-[#121519] p-8 text-white lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#d4ad4e]">
                Decision Architecture
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                How Executive Decisions Are Evaluated at Scavex
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#cbd2dc] sm:text-base">
                Drawing directly from engineering project supervision—where vessel design and
                national research missions demand verifiable specifications—CEO decision-making at
                Scavex emphasises factual feasibility, statutory legality, transparent client terms,
                and long-term reputational durability over short-term expediency.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 lg:col-span-5">
              <Link
                href="/corporate-leadership"
                className="inline-flex min-h-[46px] items-center justify-between rounded-md bg-[#d4ad4e] px-5 py-3 text-sm font-bold text-[#0a0b0d] hover:bg-[#e6c66d]"
              >
                <span>Corporate Leadership &amp; Governance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/scavex-business-activities"
                className="inline-flex min-h-[46px] items-center justify-between rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#d4ad4e]"
              >
                <span>Explore 26 Business Divisions</span>
                <ArrowRight className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-ceo" />
    </>
  );
}
