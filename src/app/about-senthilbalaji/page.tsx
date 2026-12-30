import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, GraduationCap, Ship, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { EXECUTIVE_BIOGRAPHY_CHAPTERS } from "@/content/biography";
import { JOSIYAR_SERVICES } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal } from "@/components/ExecutiveMotion";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/about-senthilbalaji");

export default function AboutSenthilbalajiPage() {
  return (
    <>
      <StructuredData slug="/about-senthilbalaji" />

      {/* Distinct Compact Page Header Band */}
      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/about-senthilbalaji" />
          <span className="badge-pill">Page 02 · Executive Biography &amp; Credentials</span>
          <h1 className="font-editorial mt-3 text-3xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            About Senthilbalaji P.
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Personal background, Mechanical Engineering &amp; Naval Architecture credentials,
            Government of India research vessel supervision, and classical Vedic advisory practice.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Portrait & Quick Facts */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <ExecutivePortrait priority caption="Mr. P. SenthilBalaji · Profile" />

                <div className="coral-card p-6">
                  <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8A6D3B]">
                    Verified Personal Record
                  </p>
                  <dl className="mt-4 divide-y divide-[#F1F5F9] text-sm">
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Full Styling</dt>
                      <dd className="font-bold text-[#0F172A]">
                        Senthilbalaji P. (Senthilbalaji Palanisamy)
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Corporate Name</dt>
                      <dd className="font-semibold text-[#0F172A]">Mr. P. SenthilBalaji</dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Education</dt>
                      <dd className="text-[#334155]">
                        B.E. Mechanical Engg · Naval Architecture (IIT Madras assoc.)
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Ship Design Firm</dt>
                      <dd className="text-[#334155]">Vik-Sandvik Ship Design Consultant (Wärtsilä)</dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Vessel Supervision</dt>
                      <dd className="text-[#334155]">RV Sindhu Sadhana (IMO 9608855 · CSIR-NIO)</dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-xs text-[#64748B]">Domicile</dt>
                      <dd className="text-[#334155]">Udumalpet, Tirupur District, Tamil Nadu</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </aside>

            {/* Focused Biography Sections */}
            <article className="space-y-12 lg:col-span-8">
              <div className="coral-card p-7 sm:p-9">
                <span className="badge-pill">Academic &amp; Engineering Foundation</span>
                <h2 className="font-editorial mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  From Mechanical Design to Full-Ocean-Depth Marine Supervision
                </h2>
                <div className="mt-5 space-y-4 text-[0.98rem] leading-[1.8] text-[#334155]">
                  <p className="editorial-dropcap">
                    Senthilbalaji P. completed formal graduation in Mechanical Engineering followed
                    by specialised coursework in Shipbuilding and Naval Architecture associated
                    with IIT Madras—developing analytical mastery in marine hydrodynamics, hull
                    integrity, and technical specification review.
                  </p>
                  <p>
                    Entering the maritime sector, he served as Design Engineer at{" "}
                    <strong>Vik-Sandvik Ship Design Consultant (Wärtsilä)</strong> before taking
                    responsibility as <strong>Owner&apos;s Representative</strong> for India&apos;s
                    indigenously built, all-weather oceanographic research vessel{" "}
                    <em>RV Sindhu Sadhana</em> (IMO 9608855, 80m length, 4,154 GT, 10 scientific
                    laboratories, Dynamic Positioning System) operated by{" "}
                    <strong>CSIR–National Institute of Oceanography (NIO), Goa</strong>.
                  </p>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                    <GraduationCap className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-[#0F172A]">Mechanical &amp; Naval</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">Engineering &amp; Shipbuilding</p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                    <Compass className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-[#0F172A]">Vik-Sandvik</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">Wärtsilä Ship Design</p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                    <Ship className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-[#0F172A]">CSIR–NIO Goa</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">RV Sindhu Sadhana (2014)</p>
                  </div>
                </div>
              </div>

              {/* Traditional Practice & Josiyar.in */}
              <div className="coral-card p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="badge-pill">Traditional Vedic Stewardship</span>
                    <h2 className="font-editorial mt-3 text-2xl font-extrabold text-[#0F172A]">
                      Vedic Astrology Practice &amp; Josiyar.in (19 Services)
                    </h2>
                  </div>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.josiyar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-secondary !min-h-[38px] !text-xs"
                  >
                    <span>Visit Josiyar.in</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  Practising in the classical lineage of Siddhar Boghar (styled{" "}
                  <em>Senthilbalaji.P</em> on{" "}
                  <strong className="text-[#0F172A]">Josiyar.in</strong>), he offers confidential,
                  research-grounded advisory across horoscope interpretation, numerology, prashanam,
                  and Vasthu Shastra through 19 specialised service areas:
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {JOSIYAR_SERVICES.map((svc) => (
                    <span
                      key={svc}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#0F172A]"
                    >
                      <Sparkles className="h-3 w-3 text-[#8A6D3B]" aria-hidden="true" />
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Chapters 05-09 Exclusive Deep Dive */}
              <div>
                <ExecutiveSectionHeader
                  index="Executive Philosophy & Direction"
                  title="Priorities, Working Style &amp; Long-Term Outlook"
                />
                <div className="mt-6 space-y-4">
                  {EXECUTIVE_BIOGRAPHY_CHAPTERS.slice(4).map((ch) => (
                    <EditorialReveal key={ch.id}>
                      <div className="coral-card p-6 sm:p-7">
                        <span className="font-mono-tabular text-xs font-bold text-[#8A6D3B]">
                          CHAPTER {ch.number} · {ch.summary}
                        </span>
                        <h3 className="font-editorial mt-1.5 text-xl font-bold text-[#0F172A]">
                          {ch.title}
                        </h3>
                        <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                          {ch.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    </EditorialReveal>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/senthilbalaji-profile" className="btn-light-primary !text-xs">
                  <span>Open Complete 9-Chapter Monograph</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                </Link>
                <Link href="/scavex-founder" className="btn-light-secondary !text-xs">
                  <span>Next: Scavex Founder Story</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/about-senthilbalaji" />
    </>
  );
}
