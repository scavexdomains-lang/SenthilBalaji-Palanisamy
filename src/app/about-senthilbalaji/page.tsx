import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { EXECUTIVE_BIOGRAPHY_CHAPTERS } from "@/content/biography";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/about-senthilbalaji");

export default function AboutSenthilbalajiPage() {
  return (
    <>
      <StructuredData slug="/about-senthilbalaji" />

      {/* Editorial Broadsheet Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/about-senthilbalaji" />
          <VerifiedEntityPill label="Official Executive Biography · Neutral Reference" />

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            About Senthilbalaji P.
          </h1>
          <p className="mt-4 max-w-3xl font-editorial text-xl leading-relaxed text-[#475569]">
            Founder, Managing Director, and Chief Executive Officer of Scavex Ventures India Private
            Limited—combining Mechanical Engineering and Naval Architecture discipline with
            multi-sector corporate leadership and traditional Vedic advisory.
          </p>
        </div>
      </section>

      {/* Broadsheet 12-Col Asymmetric Dossier + Biography */}
      <section className="bg-[#f8f7f4] py-14 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Dossier Sidebar */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <ExecutivePortrait
                  priority
                  variant="minimal"
                  caption="Senthilbalaji P. (Mr. P. SenthilBalaji)"
                />

                <div className="rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-xs">
                  <h2 className="font-mono-tabular text-xs font-bold tracking-[0.14em] uppercase text-[#856114]">
                    Verified Profile Summary
                  </h2>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    <div className="border-b border-[#efeae0] pb-2.5">
                      <dt className="text-xs font-medium text-[#555e6b]">Official Name</dt>
                      <dd className="mt-0.5 font-semibold text-[#111418]">
                        Senthilbalaji P. (Mr. P. SenthilBalaji)
                      </dd>
                    </div>
                    <div className="border-b border-[#efeae0] pb-2.5">
                      <dt className="text-xs font-medium text-[#555e6b]">Primary Role</dt>
                      <dd className="mt-0.5 font-semibold text-[#111418]">
                        Founder &amp; CEO (Managing Director), Scavex
                      </dd>
                    </div>
                    <div className="border-b border-[#efeae0] pb-2.5">
                      <dt className="text-xs font-medium text-[#555e6b]">Engineering Discipline</dt>
                      <dd className="mt-0.5 text-[#2e343d]">
                        Mechanical Engineering · Shipbuilding &amp; Naval Architecture
                      </dd>
                    </div>
                    <div className="border-b border-[#efeae0] pb-2.5">
                      <dt className="text-xs font-medium text-[#555e6b]">Traditional Practice</dt>
                      <dd className="mt-0.5 text-[#2e343d]">
                        Vedic Astrology, Numerology &amp; Vasthu Shastra (Josiyar.in)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#555e6b]">Headquarters</dt>
                      <dd className="mt-0.5 text-[#2e343d]">
                        Udumalpet, Tirupur District, Tamil Nadu, India
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </aside>

            {/* Right Biography Narrative */}
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7 sm:p-10">
                <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#135d47]">
                  Neutral Executive Profile
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                  Professional Introduction &amp; Leadership Context
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#2e343d]">
                  <p>
                    Senthilbalaji P. is an Indian entrepreneur and corporate executive based in
                    Tamil Nadu, known primarily as the Founder and Chief Executive Officer (Managing
                    Director) of Scavex Ventures India Private Limited. Prior to incorporating
                    Scavex in December 2020, he built a diverse foundation spanning maritime
                    engineering, technical vessel supervision, traditional Vedic advisory, and
                    independent commercial consulting.
                  </p>
                  <p>
                    His formal training began in Mechanical Engineering, followed by specialised
                    coursework in Shipbuilding and Naval Architecture. He went on to serve as a
                    Design Engineer at Vik-Sandvik Ship Design Consultant (Wärtsilä) and later acted
                    as Owner&apos;s Representative for the Government of India oceanographic research
                    vessel <em>RV Sindhu Sadhana</em> (IMO 9608855) operated for the National
                    Institute of Oceanography in Goa.
                  </p>
                  <p>
                    Alongside his technical career, Senthilbalaji P. cultivated extensive expertise
                    in classical Vedic astrology, horoscope analysis, numerology, prashanam, and
                    Vasthu Shastra. In 2017, he founded CRM Business Solution &amp; Traders to
                    serve clients across spirituality, political affairs, cinema, and sports—laying
                    the operational groundwork for Scavex Ventures.
                  </p>
                </div>
              </div>

              {/* Selected Chapters from Editable Biography */}
              <div className="grid gap-5">
                {EXECUTIVE_BIOGRAPHY_CHAPTERS.slice(0, 6).map((chapter) => (
                  <article
                    key={chapter.id}
                    className="rounded-xl border border-[#d8d2c5] bg-white p-6 sm:p-8"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tabular text-xs font-bold text-[#856114]">
                        {chapter.number}
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#111418]">
                        {chapter.title}
                      </h2>
                    </div>
                    <p className="mt-1 font-editorial text-sm italic text-[#555e6b]">
                      {chapter.summary}
                    </p>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2e343d] sm:text-[0.95rem]">
                      {chapter.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Business Interests & Priorities Box */}
              <div className="rounded-xl border border-[#b88c2e]/40 bg-[#fbf6ea] p-7">
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Current Professional Priorities &amp; Interests
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "Institutional governance across Scavex Ventures' 26 commercial divisions",
                    "Stewardship of Josiyar.in for structured digital Vedic astrology services",
                    "Technical, industrial, and maritime consultancy alignment",
                    "Entrepreneurship awareness via Scavex Uplift India Foundation",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#2e343d]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d47]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/senthilbalaji-profile"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#121519] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c2026]"
                  >
                    <span>Read Full 9-Part Career Monograph</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center rounded-md border border-[#121519]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111418]"
                  >
                    Verified Profile on Scavex.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/about-senthilbalaji" />
    </>
  );
}
