import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { EXECUTIVE_BIOGRAPHY_CHAPTERS } from "@/content/biography";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/about-senthilbalaji");

export default function AboutSenthilbalajiPage() {
  return (
    <>
      <StructuredData slug="/about-senthilbalaji" />

      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/about-senthilbalaji" />
          <HeroStagger>
            <span className="badge-pill">
              02 · Neutral Executive Biography
            </span>
            <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
              About Senthilbalaji P.
            </h1>
            <RuleReveal className="mt-6 w-24" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#475569]">
              Founder, Managing Director, and Chief Executive Officer of Scavex Ventures India
              Private Limited—combining Mechanical Engineering and Naval Architecture discipline with
              traditional Vedic advisory and multi-sector company building.
            </p>
          </HeroStagger>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Portrait & Marginalia Dossier */}
            <aside className="lg:col-span-4">
              <div className="space-y-8 lg:sticky lg:top-28">
                <ExecutivePortrait
                  priority
                  caption="Mr. P. SenthilBalaji · Founder & CEO"
                />

                <div className="rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#0066FF] bg-[#F8FAFC] p-6">
                  <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[#0066FF]">
                    Verified Profile Ledger
                  </p>
                  <dl className="mt-4 divide-y divide-[#E2E8F0] text-sm">
                    <div className="py-2.5">
                      <dt className="text-xs text-[#475569]">Official Name</dt>
                      <dd className="font-semibold text-[#0F172A]">
                        Senthilbalaji P. (Mr. P. SenthilBalaji)
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#475569]">Executive Title</dt>
                      <dd className="font-semibold text-[#0F172A]">
                        Founder &amp; Managing Director / CEO
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#475569]">Technical Base</dt>
                      <dd className="text-[#0F172A]">
                        Mechanical Engineering · Naval Architecture
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#475569]">Maritime Supervision</dt>
                      <dd className="text-[#0F172A]">
                        Vik-Sandvik (Wärtsilä) · RV Sindhu Sadhana
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#475569]">Domicile</dt>
                      <dd className="text-[#0F172A]">Udumalpet, Tamil Nadu, India</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </aside>

            {/* Long-Form Broadsheet Biography */}
            <article className="space-y-10 lg:col-span-8">
              <div className="border-b border-[#E2E8F0] pb-10">
                <p className="editorial-dropcap text-lg leading-relaxed text-[#0F172A]">
                  Senthilbalaji P. is an Indian business founder and corporate executive headquartered
                  in Udumalpet, Tamil Nadu, serving as the Founder and Chief Executive Officer
                  (Managing Director) of Scavex Ventures India Private Limited. Prior to formalising
                  Scavex in December 2020, he built an analytical foundation in mechanical and
                  maritime engineering alongside long-standing practice in Vedic astrology and
                  multi-sector advisory.
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#475569]">
                  Following graduation in Mechanical Engineering and specialised Shipbuilding and
                  Naval Architecture training, he served as Design Engineer at Vik-Sandvik Ship
                  Design Consultant (Wärtsilä) and as Owner&apos;s Representative for the Government
                  of India oceanographic research vessel <em>RV Sindhu Sadhana</em> (IMO 9608855)
                  belonging to CSIR–National Institute of Oceanography, Goa.
                </p>
              </div>

              <div className="divide-y divide-[#E2E8F0]">
                {EXECUTIVE_BIOGRAPHY_CHAPTERS.slice(0, 6).map((ch) => (
                  <EditorialReveal key={ch.id} className="py-8">
                    <div className="grid gap-4 md:grid-cols-12">
                      <div className="md:col-span-4">
                        <span className="font-mono-tabular text-xs font-semibold text-[#0066FF]">
                          SECTION {ch.number}
                        </span>
                        <h2 className="font-editorial mt-1 text-2xl font-medium text-[#0066FF]">
                          {ch.title}
                        </h2>
                        <p className="mt-2 font-editorial text-sm italic text-[#475569]">
                          {ch.summary}
                        </p>
                      </div>
                      <div className="space-y-3 text-base leading-relaxed text-[#0F172A] md:col-span-8">
                        {ch.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </EditorialReveal>
                ))}
              </div>

              <div className="border border-[#E2E8F0] bg-[#F1F5F9] p-8">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                  Continue Reading
                </p>
                <p className="font-editorial mt-2 text-2xl text-[#0066FF]">
                  Read the complete 9-chapter monograph or verify corporate records on Scavex.in.
                </p>
                <div className="mt-6 flex flex-wrap gap-5">
                  <Link
                    href="/senthilbalaji-profile"
                    className="inline-flex min-h-[44px] items-center gap-2 btn-light-primary !text-xs"
                  >
                    <span>Full 9-Chapter Biography</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm"
                  >
                    Verified Profile on Scavex.in &#8599;
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/about-senthilbalaji" />
    </>
  );
}
