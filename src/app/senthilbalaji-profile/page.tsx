import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  EXECUTIVE_BIOGRAPHY_CHAPTERS,
  VERIFIED_MILESTONES,
} from "@/content/biography";
import {
  Breadcrumbs,
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import { SocialShareAndPrintBar } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/senthilbalaji-profile");

export default function SenthilbalajiProfilePage() {
  return (
    <>
      <StructuredData slug="/senthilbalaji-profile" />

      {/* Monograph Title Spread */}
      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/senthilbalaji-profile" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="badge-pill">
                  20 · Comprehensive 9-Chapter Executive Monograph
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Senthilbalaji P. — Founder, CEO &amp; Professional Profile
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0F172A]">
                  The definitive structured biographical reference documenting{" "}
                  <strong>Senthilbalaji P.</strong> (<em>Senthilbalaji Palanisamy</em> ·{" "}
                  <em>Mr. P. SenthilBalaji</em>): academic engineering base, marine vessel design,
                  CSIR–NIO research vessel stewardship, traditional Vedic practice, and executive
                  leadership of <strong>Scavex Ventures India Private Limited</strong>.
                </p>
              </HeroStagger>
            </div>
            <div className="mx-auto w-full max-w-[320px] lg:col-span-4">
              <ExecutivePortrait priority caption="Senthilbalaji P. · Official Profile" />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Chapter Index + 9-Chapter Editorial Body */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 border border-[#E2E8F0] bg-[#F9FAFB] p-6">
                <p className="badge-pill !text-[0.65rem]">
                  Monograph Contents
                </p>
                <nav aria-label="Biography chapters" className="mt-4">
                  <ol className="space-y-2.5 text-sm">
                    {EXECUTIVE_BIOGRAPHY_CHAPTERS.map((chap) => (
                      <li key={chap.id}>
                        <a
                          href={`#${chap.id}`}
                          className="flex items-baseline gap-2.5 text-[#0F172A] transition-colors hover:text-[#0F172A]"
                        >
                          <span className="font-mono-tabular text-[0.68rem] font-semibold text-[#0F172A]">
                            {chap.number}
                          </span>
                          <span className="font-medium hover:underline decoration-[#B89860] underline-offset-4">
                            {chap.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
                  Fact-Checked Biography · Zero unverified claims, awards, or external speculations.
                </div>
              </div>
            </aside>

            {/* Right 9-Chapter Reading Experience */}
            <div className="space-y-14 lg:col-span-8">
              {EXECUTIVE_BIOGRAPHY_CHAPTERS.map((chap, idx) => (
                <EditorialReveal key={chap.id} delay={idx * 0.02}>
                  <article
                    id={chap.id}
                    className="scroll-mt-28 border-t border-[#E2E8F0] pt-8 first:border-t-0 first:pt-0"
                  >
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                      Chapter {chap.number}
                    </span>
                    <h2 className="font-editorial mt-2 text-3xl font-extrabold text-[#0F172A]">
                      {chap.title}
                    </h2>
                    <p className="mt-2 text-sm italic text-[#475569]">{chap.summary}</p>
                    <div className="mt-5 space-y-4">
                      {chap.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className={`text-[1.02rem] leading-[1.85] text-[#0F172A] ${
                            idx === 0 && pIdx === 0 ? "editorial-dropcap" : ""
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </article>
                </EditorialReveal>
              ))}

              {/* Verified Milestones Structured Summary */}
              <div className="rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#0F172A] pt-10">
                <ExecutiveSectionHeader
                  index="Chronological Verification"
                  title="Documented Career &amp; Leadership Milestones"
                />
                <div className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                  {VERIFIED_MILESTONES.map((m) => (
                    <div key={m.id} className="grid gap-3 py-5 sm:grid-cols-12">
                      <div className="sm:col-span-3">
                        <p className="font-mono-tabular text-xs font-semibold text-[#0F172A]">
                          {m.period}
                        </p>
                        <p className="mt-0.5 text-[0.7rem] text-[#475569]">{m.category}</p>
                      </div>
                      <div className="sm:col-span-9">
                        <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                          {m.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#475569]">
                          {m.organisation}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">{m.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <SocialShareAndPrintBar title="Senthilbalaji P. | Comprehensive Executive Monograph" />

              <div className="flex flex-wrap gap-6 border-t border-[#E2E8F0] pt-6">
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm"
                >
                  <span>Scavex.in Official Founder Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/media-profile" className="editorial-link text-sm">
                  <span>Executive Press Kit &amp; Bio Snippets</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/senthilbalaji-profile" />
        </div>
      </section>
    </>
  );
}
