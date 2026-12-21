import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { VERIFIED_MILESTONES } from "@/content/biography";
import { Breadcrumbs, PageTailCrossLinks } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/story-behind-scavex");

export default function StoryBehindScavexPage() {
  return (
    <>
      <StructuredData slug="/story-behind-scavex" />

      {/* Editorial Feature Header */}
      <section className="border-b border-[#e3dfd6] bg-[#fbf6ea] pt-10 pb-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/story-behind-scavex" />
          <p className="font-mono-tabular text-xs font-bold tracking-[0.18em] uppercase text-[#856114]">
            Documented Organisational Chronicle
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-[#111418] sm:text-5xl">
            The Story Behind Scavex
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#2e343d]">
            An accurate, milestone-anchored account of how Senthilbalaji P.&apos;s background in
            engineering, maritime supervision, Vedic advisory, and commercial consulting converged
            into Scavex Ventures India Private Limited.
          </p>
        </div>
      </section>

      {/* Vertical Chronological Feature Timeline */}
      <article className="bg-white py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 rounded-xl border border-[#e3dfd6] bg-[#f8f7f4] p-6 text-sm leading-relaxed text-[#475569]">
            <strong className="text-[#111418]">Editorial Note on Factual Integrity:</strong> This
            chronicle records documented academic, engineering, entrepreneurial, and incorporation
            milestones without fictionalised anecdotes or unverified personal narratives.
          </div>

          <div className="relative space-y-12 border-s-2 border-[#b88c2e]/40 ps-6 sm:ps-10">
            {VERIFIED_MILESTONES.map((milestone, idx) => (
              <section key={milestone.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#b88c2e] bg-[#121519] sm:-left-[49px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tabular rounded bg-[#121519] px-2.5 py-1 text-xs font-bold text-[#d4ad4e]">
                    CHAPTER 0{idx + 1} · {milestone.period}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#135d47]">
                    {milestone.category}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#111418]">
                  {milestone.title}
                </h2>
                <p className="mt-1 font-editorial text-base italic text-[#555e6b]">
                  {milestone.organisation}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#2e343d]">
                  {milestone.details}
                </p>
              </section>
            ))}
          </div>

          {/* Synthesis Block */}
          <div className="mt-16 rounded-2xl border border-[#d8d2c5] bg-[#121519] p-8 text-white">
            <h2 className="font-display text-2xl font-bold">
              Continuing Direction: Building Institutional Durability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd2dc] sm:text-base">
              From its incorporation on December 16, 2020 onward, Scavex Ventures has continued to
              organise specialised capabilities—uniting industrial and engineering consultation with
              cultural advisory, digital platforms like Josiyar.in, and community initiatives under
              Scavex Uplift India Foundation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/scavex-founder"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#d4ad4e] px-5 py-2.5 text-xs font-bold text-[#0a0b0d]"
              >
                <span>Founder Profile</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about-scavex"
                className="inline-flex min-h-[44px] items-center rounded-md border border-white/25 px-5 py-2.5 text-xs font-semibold text-white"
              >
                About Scavex Ventures
              </Link>
            </div>
          </div>
        </div>
      </article>

      <PageTailCrossLinks slug="/story-behind-scavex" />
    </>
  );
}
