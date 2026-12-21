import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase, Building2, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/entrepreneur-profile");

export default function EntrepreneurProfilePage() {
  const verifiedVentures = [
    {
      year: "2017",
      name: "CRM Business Solution & Traders",
      role: "Founder",
      scope: "Spirituality, Political Strategy, Cinema, and Sports (Cricket) advisory & commercial delivery.",
      note: "Represented Senthilbalaji P.'s early structured commercial venture prior to corporate incorporation.",
    },
    {
      year: "Dec 16, 2020",
      name: "Scavex Ventures India Private Limited",
      role: "Founder & Managing Director (CEO)",
      scope: "26 commercial divisions spanning engineering, maritime, media, finance, agriculture, technology, and advisory.",
      note: "Incorporated in Udumalpet, Tamil Nadu under CIN U24290TZ2020PTC035201.",
    },
    {
      year: "Active Platform",
      name: "Josiyar.in",
      role: "Platform Steward & Practising Vedic Astrologer",
      scope: "Online horoscope generation, Vedic astrology consultations, Vasthu guidance, and authentic spiritual products.",
      note: "Operated as a dedicated brand under Scavex Ventures India Private Limited.",
    },
    {
      year: "Social Initiative",
      name: "Scavex Uplift India Foundation",
      role: "Institutional Founder",
      scope: "Entrepreneurship development, social welfare programmes, and awareness/facilitation for eligible government schemes.",
      note: "Operates distinctly from Scavex commercial divisions; explicitly not a government agency.",
    },
  ];

  return (
    <>
      <StructuredData slug="/entrepreneur-profile" />

      {/* Swiss-Grid Entrepreneur Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/entrepreneur-profile" />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VerifiedEntityPill label="Entrepreneurial Biography · Documented Ventures Only" />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
                Entrepreneurial Profile — Senthilbalaji P.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Transitioning from technical marine engineering at Vik-Sandvik (Wärtsilä) and
                national research vessel supervision into multi-sector entrepreneurship—building
                CRM Business Solution &amp; Traders (2017) and Scavex Ventures India Private
                Limited (2020).
              </p>
            </div>
            <div className="mx-auto w-full max-w-[300px] lg:col-span-4">
              <ExecutivePortrait
                priority
                variant="minimal"
                caption="Entrepreneur & Founder · Tamil Nadu, India"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Documented Ventures Grid */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
              Verified Venture Record
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#111418]">
              Documented Organisations &amp; Initiatives Built
            </h2>
            <p className="mt-2 text-sm text-[#555e6b]">
              Only verified, documented organisations and initiatives associated with Senthilbalaji
              P. are listed here. No unverified investments, exits, or third-party affiliations are
              claimed.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {verifiedVentures.map((v) => (
              <article
                key={v.name}
                className="rounded-xl border border-[#d8d2c5] bg-white p-7 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular rounded bg-[#121519] px-2.5 py-1 text-xs font-bold text-[#d4ad4e]">
                    {v.year}
                  </span>
                  <span className="text-xs font-semibold text-[#135d47]">{v.role}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#111418]">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2e343d]">{v.scope}</p>
                <p className="mt-3 border-t border-[#efeae0] pt-3 text-xs text-[#555e6b]">
                  {v.note}
                </p>
              </article>
            ))}
          </div>

          {/* Entrepreneurial Approach */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-[#d8d2c5] bg-white p-6">
              <Briefcase className="h-5 w-5 text-[#856114]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#111418]">
                Problem-Driven Diversification
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Rather than restricting operations to a single niche, Senthilbalaji P. designed an
                umbrella enterprise capable of addressing interconnected technical, commercial, and
                advisory needs under one corporate umbrella.
              </p>
            </div>

            <div className="rounded-xl border border-[#d8d2c5] bg-white p-6">
              <Building2 className="h-5 w-5 text-[#135d47]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#111418]">
                Institutional Formalisation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Evolving from a proprietor-style trading &amp; advisory firm in 2017 to a registered
                private limited company in 2020 reflects a deliberate commitment to corporate
                governance and scalability.
              </p>
            </div>

            <div className="rounded-xl border border-[#d8d2c5] bg-white p-6">
              <Sparkles className="h-5 w-5 text-[#856114]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#111418]">
                Regional Roots, Broad Scope
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Anchored in Udumalpet, Tamil Nadu, Scavex serves regional and national clients while
                maintaining Memorandum provisions for cross-border collaboration and digital
                distribution.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/story-behind-scavex"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <span>Read the Story Behind Scavex</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.officialExternalLinks.josiyar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#121519]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418]"
            >
              <span>Visit Josiyar.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/entrepreneur-profile" />
    </>
  );
}
