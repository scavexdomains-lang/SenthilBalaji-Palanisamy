import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import {
  Breadcrumbs,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/leadership-philosophy");

const ESSAY_SECTIONS = [
  {
    numeral: "I",
    title: "Governance Before Expansion",
    body: "Growth without statutory architecture produces fragile organisations. Leadership at Scavex begins by writing clear institutional rules before commercial scaling: documented Memorandum of Association objects, transparent director roles, and strict separation between commercial enterprise and welfare foundations.",
  },
  {
    numeral: "II",
    title: "Precision Borrowed from Naval Architecture",
    body: "A sea-going research vessel does not permit informal assumptions; load limits, classification compliance, and redundancy are engineered upfront. Executive oversight applies that exact standard to multi-sector operations—verifying feasibility, legal boundaries, and execution accountability at every stage.",
  },
  {
    numeral: "III",
    title: "Stewardship of People & Specialist Autonomy",
    body: "A Versatile Multi-Vision enterprise cannot operate through top-down micromanagement alone. Executive leadership sets ethical guardrails and treasury discipline, while specialist teams—whether engineers, legal advisors, or classical astrologers—exercise craft-level autonomy within their domains.",
  },
  {
    numeral: "IV",
    title: "Multi-Generational Endurance Over Short-Term Hype",
    body: "Enduring enterprises measure decisions against five- and ten-year institutional durability rather than fleeting market trends. Professional ethics, truthful public representation, and steady capability building remain non-negotiable standards.",
  },
];

export default function LeadershipPhilosophyPage() {
  return (
    <>
      <StructuredData slug="/leadership-philosophy" />

      {/* Centered Magazine Essay Masthead */}
      <article className="bg-white">
        <header className="hero-light-modern pt-10 pb-16">
          <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
            <Breadcrumbs slug="/leadership-philosophy" />
            <div className="mx-auto max-w-[780px] text-center">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
                  09 · Executive Thought Leadership
                </span>
                <h1 className="font-editorial mt-4 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Leadership Philosophy
                </h1>
                <p className="mt-4 font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#475569]">
                  By Senthilbalaji P. · Founder &amp; CEO of Scavex
                </p>
                <RuleReveal className="mx-auto mt-6 w-28" />
                <p className="font-editorial mt-6 text-xl leading-relaxed text-[#0F172A] sm:text-2xl">
                  &ldquo;Building Organisations. Creating Opportunities. Shaping the Future.&rdquo;
                </p>
              </HeroStagger>
            </div>
          </div>
        </header>

        {/* Narrow-Measure Monograph Body */}
        <section className="py-20">
          <div className="mx-auto max-w-[760px] px-4 sm:px-6">
            <EditorialReveal>
              <p className="editorial-dropcap text-[1.0625rem] leading-[1.85] text-[#0F172A]">
                Effective executive leadership rarely announces itself through slogans; it becomes
                visible in how complex institutions make difficult decisions when no one is
                watching. Across engineering supervision, client advisory, and corporate stewardship
                at Scavex Ventures India Private Limited, four disciplined commitments anchor daily
                executive judgement.
              </p>
            </EditorialReveal>

            <div className="mt-14 space-y-14">
              {ESSAY_SECTIONS.map((sec, idx) => (
                <EditorialReveal key={sec.numeral} delay={idx * 0.04}>
                  <div className="border-t border-[#E2E8F0] pt-10">
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                      Essay {sec.numeral}
                    </span>
                    <h2 className="font-editorial mt-2 text-3xl font-extrabold text-[#0F172A]">
                      {sec.title}
                    </h2>
                    <p className="mt-4 text-[1.02rem] leading-[1.85] text-[#0F172A]">{sec.body}</p>
                  </div>
                </EditorialReveal>
              ))}
            </div>

            <div className="mt-16 rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-8 sm:p-10">
              <span className="badge-pill !text-[0.65rem]">
                Related Executive Chapters
              </span>
              <div className="mt-4 flex flex-wrap gap-6">
                <Link href="/corporate-leadership" className="editorial-link text-sm">
                  <span>Corporate Leadership &amp; MOA Pillars</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/professional-principles" className="editorial-link text-sm">
                  <span>Professional Principles Charter</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 pb-16 sm:px-6">
          <PageTailCrossLinks slug="/leadership-philosophy" />
        </section>
      </article>
    </>
  );
}
