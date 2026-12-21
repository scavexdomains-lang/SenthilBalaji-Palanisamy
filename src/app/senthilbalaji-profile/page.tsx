import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { EXECUTIVE_BIOGRAPHY_CHAPTERS, VERIFIED_MILESTONES } from "@/content/biography";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/senthilbalaji-profile");

export default function SenthilbalajiProfilePage() {
  return (
    <>
      <StructuredData slug="/senthilbalaji-profile" />

      {/* Reference Monograph Header */}
      <section className="border-b border-[#e3dfd6] bg-[#121519] pt-10 pb-16 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/senthilbalaji-profile" dark />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VerifiedEntityPill dark label="Comprehensive Executive Biography · 9-Chapter Reference" />
              <h1 className="mt-5 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Senthilbalaji P.: Founder, CEO and Professional Profile
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd2dc] sm:text-lg">
                A complete, structured biographical monograph documenting executive identity,
                technical and traditional disciplines, corporate stewardship at Scavex Ventures
                India Private Limited, and long-horizon professional direction.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[280px] lg:col-span-4">
              <ExecutivePortrait
                priority
                variant="dark"
                caption="Executive Reference Monograph"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Index + 9-Chapter Monograph */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sticky Quick-Jump Monograph Index */}
            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-xs lg:sticky lg:top-28">
                <div className="flex items-center gap-2 text-[#856114]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <h2 className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase">
                    Monograph Contents
                  </h2>
                </div>
                <nav aria-label="Biography Chapters" className="mt-4">
                  <ol className="space-y-2 text-sm">
                    {EXECUTIVE_BIOGRAPHY_CHAPTERS.map((ch) => (
                      <li key={ch.id}>
                        <a
                          href={`#${ch.id}`}
                          className="flex items-baseline gap-2.5 rounded px-2 py-1.5 text-[#2e343d] transition-colors hover:bg-[#f8f7f4] hover:text-[#111418]"
                        >
                          <span className="font-mono-tabular text-xs font-bold text-[#856114]">
                            {ch.number}
                          </span>
                          <span className="font-medium">{ch.title}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#career-ledger"
                        className="flex items-baseline gap-2.5 rounded px-2 py-1.5 text-[#2e343d] transition-colors hover:bg-[#f8f7f4] hover:text-[#111418]"
                      >
                        <span className="font-mono-tabular text-xs font-bold text-[#135d47]">
                          10
                        </span>
                        <span className="font-medium">Verified Career Ledger</span>
                      </a>
                    </li>
                  </ol>
                </nav>
              </div>
            </aside>

            {/* Full 9 Chapters + Career Ledger */}
            <div className="space-y-6 lg:col-span-8">
              {EXECUTIVE_BIOGRAPHY_CHAPTERS.map((ch) => (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="rounded-xl border border-[#d8d2c5] bg-white p-7 sm:p-9"
                >
                  <span className="font-mono-tabular text-xs font-bold tracking-widest text-[#856114]">
                    CHAPTER {ch.number}
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-[#111418]">
                    {ch.title}
                  </h2>
                  <p className="mt-1 font-editorial text-base italic text-[#135d47]">
                    {ch.summary}
                  </p>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[#2e343d]">
                    {ch.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Chapter 10: Verified Career Table */}
              <section
                id="career-ledger"
                className="rounded-xl border border-[#d8d2c5] bg-white p-7 sm:p-9"
              >
                <span className="font-mono-tabular text-xs font-bold tracking-widest text-[#135d47]">
                  APPENDIX · VERIFIED CHRONOLOGY
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#111418]">
                  Documented Academic &amp; Career Milestones
                </h2>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="visually-hidden">
                      Verified career milestones of Senthilbalaji P.
                    </caption>
                    <thead>
                      <tr className="border-b border-[#d8d2c5] text-xs uppercase tracking-wider text-[#555e6b]">
                        <th scope="col" className="py-3 pr-4 font-semibold">
                          Period
                        </th>
                        <th scope="col" className="py-3 pr-4 font-semibold">
                          Role / Milestone
                        </th>
                        <th scope="col" className="py-3 font-semibold">
                          Institution / Entity
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#efeae0]">
                      {VERIFIED_MILESTONES.map((m) => (
                        <tr key={m.title}>
                          <td className="font-mono-tabular py-3.5 pr-4 align-top text-xs font-semibold text-[#856114]">
                            {m.period}
                          </td>
                          <td className="py-3.5 pr-4 align-top font-semibold text-[#111418]">
                            {m.title}
                            <p className="mt-1 text-xs font-normal text-[#475569]">{m.details}</p>
                          </td>
                          <td className="py-3.5 align-top text-xs text-[#2e343d]">
                            {m.organisation}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#efeae0] pt-5">
                  <Link
                    href="/media-profile"
                    className="inline-flex min-h-[42px] items-center rounded-md bg-[#121519] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Media &amp; Press Reference
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#121519]/20 px-4 py-2 text-xs font-semibold text-[#111418]"
                  >
                    <span>Scavex.in/founder</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/senthilbalaji-profile" />
    </>
  );
}
