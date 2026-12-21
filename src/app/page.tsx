import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Camera,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import {
  EditorialReveal,
  HeroStagger,
  ParallaxPortraitFrame,
} from "@/components/ExecutiveMotion";
import { MeridianEmblem } from "@/components/ArchitecturalGraphics";
import { HomePerspectivesExplorer } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <StructuredData slug="/" />

      {/* 01 · EXECUTIVE LIGHT HERO */}
      <section className="hero-light-modern py-14 sm:py-20 lg:py-24">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Executive Headline & Metrics */}
            <div className="lg:col-span-7">
              <HeroStagger>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DEC8] bg-[#FAF7F2] px-3.5 py-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <span className="badge-dot-pulse" aria-hidden="true" />
                  <span className="font-mono-tabular text-xs font-bold tracking-tight text-[#0F172A]">
                    Founder &amp; CEO · Scavex Ventures India Pvt. Ltd.
                  </span>
                </div>
              </HeroStagger>

              <HeroStagger delay={0.05}>
                <h1 className="font-editorial mt-6 text-5xl font-black tracking-[-0.04em] text-[#0F172A] sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
                  Senthilbalaji{" "}
                  <span className="hero-light-gradient">Palanisamy</span>
                </h1>
              </HeroStagger>

              <HeroStagger delay={0.1}>
                <p className="font-editorial mt-4 text-xl font-bold tracking-tight text-[#8A6D3B] sm:text-2xl">
                  Founder &amp; Chief Executive Officer, Scavex
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:text-[1.0625rem]">
                  {SITE_CONFIG.supportingStatement} Combining formal training in Mechanical
                  Engineering and Naval Architecture with multi-sector corporate leadership and
                  traditional Vedic advisory stewardship.
                </p>
              </HeroStagger>

              <HeroStagger delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link href="/about-senthilbalaji" className="btn-light-primary">
                    <span>Explore Profile</span>
                    <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </Link>
                  <Link href="/gallery" className="btn-light-secondary">
                    <Camera className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Photo Gallery</span>
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F3F4F6] px-5 py-3 text-sm font-bold text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#B89860] hover:bg-[#FAF7F2]"
                  >
                    <span>Scavex.in</span>
                    <ArrowUpRight className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                  </a>
                </div>
              </HeroStagger>

              {/* Executive Credential Bar */}
              <HeroStagger delay={0.2}>
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        Dec 2020
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">Scavex Founded</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        26 Divisions
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">313 Services</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Compass className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        Naval Arch.
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">Vik-Sandvik</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        2014 Vessel
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">RV Sindhu Sadhana</p>
                    </div>
                  </div>
                </div>
              </HeroStagger>
            </div>

            {/* Right Portrait Frame */}
            <div className="lg:col-span-5">
              <ParallaxPortraitFrame className="mx-auto max-w-[430px]">
                <ExecutivePortrait
                  priority
                  aspect="tall"
                  caption="Founder & Chief Executive Officer · Scavex"
                />
              </ParallaxPortraitFrame>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK-JUMP USER-FRIENDLY NAVIGATION STRIP */}
      <section className="pt-10 pb-4">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BookOpen,
                kicker: "Profile & Monograph",
                title: "Executive Biography",
                href: "/senthilbalaji-profile",
              },
              {
                icon: ShieldCheck,
                kicker: "Corporate Mandate",
                title: "Scavex Founder & CEO",
                href: "/founder-and-ceo",
              },
              {
                icon: Building2,
                kicker: "Enterprise Scope",
                title: "26 Business Divisions",
                href: "/scavex-business-activities",
              },
              {
                icon: Camera,
                kicker: "Verified Visuals",
                title: "Executive Gallery",
                href: "/gallery",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="coral-card group flex items-center justify-between gap-3 px-5 py-4 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B] transition-colors group-hover:bg-[#0F172A] group-hover:text-[#D4BA8B]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                        {item.kicker}
                      </p>
                      <p className="font-editorial text-sm font-bold text-[#0F172A]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F172A]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 · FEATURED EXECUTIVE IDENTITY CARD */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)] sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#B89860]/[0.08] blur-3xl"
            />
            <div className="relative z-10 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="badge-pill">Executive Dossier</span>
                <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                  Institutional Identity &amp; Engineering Base
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  Officially recorded in corporate filings as{" "}
                  <strong className="text-[#0F172A]">Mr. P. SenthilBalaji</strong>, he unites
                  maritime engineering discipline with multi-sector corporate administration.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/senthilbalaji-profile" className="btn-light-primary !text-xs">
                    <span>Read 9-Chapter Monograph</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  </Link>
                  <Link href="/scavex-founder" className="btn-light-secondary !text-xs">
                    <span>Founder Profile</span>
                  </Link>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                <EditorialReveal>
                  <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-6">
                    <p className="editorial-dropcap text-sm leading-relaxed text-[#334155]">
                      Before incorporating Scavex Ventures India Private Limited in December 2020,
                      Senthilbalaji P. graduated in Mechanical Engineering and completed specialised
                      Shipbuilding and Naval Architecture coursework. His technical tenure includes
                      serving as a Design Engineer at Vik-Sandvik Ship Design Consultant
                      (Wärtsilä) and acting as Owner&apos;s Representative for{" "}
                      <em>RV Sindhu Sadhana</em> (IMO 9608855).
                    </p>
                  </div>
                </EditorialReveal>
                <EditorialReveal delay={0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-6">
                    <p className="text-sm leading-relaxed text-[#334155]">
                      Alongside engineering, he developed deep traditional proficiency as a
                      practising Vedic astrologer and Vasthu advisor—stewarding{" "}
                      <a
                        href={SITE_CONFIG.officialExternalLinks.josiyar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#0F172A] underline decoration-[#B89860] underline-offset-4 hover:text-[#8A6D3B]"
                      >
                        Josiyar.in
                      </a>
                      . In 2017, he founded CRM Business Solution &amp; Traders before establishing
                      Scavex Ventures to unite 26 commercial divisions under disciplined governance.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-[#E2E8F0] pt-4 text-xs font-bold text-[#8A6D3B]">
                      <Link href="/scavex-ceo" className="hover:text-[#0F172A] hover:underline">
                        CEO Mandate &#8594;
                      </Link>
                      <Link href="/scavex-owner" className="hover:text-[#0F172A] hover:underline">
                        Ownership Clarification &#8594;
                      </Link>
                    </div>
                  </div>
                </EditorialReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER PORTRAIT & GALLERY PREVIEW STRIP */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="section-pill-header">
            <div>
              <span className="font-mono-tabular text-[0.7rem] font-bold tracking-[0.12em] uppercase text-[#8A6D3B]">
                Visual Identity
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Official Portraits &amp; Executive Gallery
              </h2>
            </div>
            <Link href="/gallery" className="section-pill-badge">
              <span>Open Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                src: "/images/senthilbalaji-josiyar-portrait.jpg",
                title: "Senthilbalaji P. — Studio Portrait",
                tag: "Official Portrait",
                portrait: true,
              },
              {
                src: "/images/founder-senthilbalaji.jpg",
                title: "Scavex Founder Executive Portrait",
                tag: "Scavex Profile",
                portrait: true,
              },
              {
                src: "/images/scavex-emblem.jpg",
                title: "Scavex Institutional Emblem",
                tag: "Corporate Identity",
                portrait: false,
              },
              {
                src: "/images/maritime-domain.jpg",
                title: "Maritime & Vessel Engineering",
                tag: "Domain Record",
                portrait: false,
              },
            ].map((card) => (
              <Link
                key={card.src}
                href="/gallery"
                className="coral-card group overflow-hidden p-2.5 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F3F4F6]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                      card.portrait ? "object-top" : "object-center"
                    }`}
                  />
                </div>
                <div className="mt-3 px-1.5 pb-1">
                  <span className="font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    {card.tag}
                  </span>
                  <p className="font-editorial mt-0.5 text-sm font-bold text-[#0F172A] group-hover:text-[#8A6D3B]">
                    {card.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · VISION CALLOUT CARD */}
      <section className="py-8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <EditorialReveal>
            <div className="rounded-3xl border border-[#E7DEC8] bg-gradient-to-br from-[#FAF7F2] via-white to-[#F3F4F6] px-6 py-14 text-center shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)] sm:px-14">
              <div className="mb-5 flex justify-center">
                <MeridianEmblem className="h-14 w-14" />
              </div>
              <span className="badge-pill">Organisational Vision Statement</span>
              <blockquote className="font-editorial mx-auto mt-5 max-w-3xl text-2xl leading-[1.35] font-extrabold text-[#0F172A] sm:text-3xl">
                &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
              </blockquote>
              <p className="mt-5 font-mono-tabular text-xs font-bold tracking-[0.1em] uppercase text-[#8A6D3B]">
                — Institutional Vision · {SCAVEX_SUMMARY.legalName}
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 04 · SCAVEX INSTITUTIONAL SPREAD */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="02 · Enterprise"
            title="Scavex Ventures India Private Limited"
          />

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <div className="coral-card overflow-hidden p-3">
                  <div className="overflow-hidden rounded-xl bg-[#F3F4F6]">
                    <Image
                      src="/images/corporate-office.jpg"
                      alt="Modern corporate architecture representing Scavex Ventures India Private Limited"
                      width={920}
                      height={612}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-2 pb-1">
                    <Image
                      src={SITE_CONFIG.scavexLogoPath}
                      alt={SITE_CONFIG.scavexLogoAlt}
                      width={160}
                      height={48}
                      loading="lazy"
                      className="h-auto w-28 object-contain"
                    />
                    <span className="badge-pill !text-[0.65rem]">
                      CIN: {SITE_CONFIG.corporateRecord.cin}
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <EditorialReveal delay={0.08}>
                <h3 className="font-editorial text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  26 Commercial Divisions &amp; 11 Governance Pillars
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Incorporated on <strong className="text-[#0F172A]">{SCAVEX_SUMMARY.incorporatedOn}</strong>{" "}
                  under the Registrar of Companies, Coimbatore, Scavex is led by Founder &amp;
                  Managing Director <strong className="text-[#0F172A]">Senthilbalaji P.</strong>{" "}
                  alongside co-director Varadaraj Sinduja.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                  The enterprise separates its <strong>26 commercial divisions</strong> cleanly
                  from its <strong>11 statutory Memorandum of Association governance pillars</strong>{" "}
                  and its social outreach initiative, Scavex Uplift India Foundation.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link href="/scavex-company-association" className="btn-light-primary">
                    <span>Official Association</span>
                    <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </Link>
                  <Link href="/scavex-business-activities" className="btn-light-secondary">
                    <span>Browse 26 Divisions</span>
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · INTERACTIVE LEADERSHIP PERSPECTIVES */}
      <section className="border-y border-[#E2E8F0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="03 · Leadership"
            title="Executive Perspectives"
            subtitle="Select a pillar below to inspect how engineering discipline, governance clarity, and cultural synthesis guide Senthilbalaji P.'s executive mandate."
          />
          <div className="mt-10">
            <HomePerspectivesExplorer />
          </div>
        </div>
      </section>

      {/* 06 · PUBLICATIONS & BRIEFINGS LEDGER */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="04 · Briefings"
            title="Official Monographs &amp; Public Reference"
            subtitle="Authoritative executive profiles published on this portal. No fabricated press releases or unverified media mentions are displayed."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              {
                date: "2026 · Profile",
                type: "Executive Monograph",
                title: "Comprehensive 9-Chapter Biography of Senthilbalaji P.",
                href: "/senthilbalaji-profile",
              },
              {
                date: "2026 · Governance",
                type: "Corporate Clarification",
                title: "Distinction Between Founder, CEO, Board Director, and Shareholder at Scavex",
                href: "/scavex-owner",
              },
              {
                date: "2026 · Visuals",
                type: "Executive Gallery",
                title: "Verified Founder Portraits, Corporate Identity Marks & Domain Heritage",
                href: "/gallery",
              },
              {
                date: "2026 · Press Desk",
                type: "Media Reference",
                title: "Approved 50-Word & 120-Word Biographies and Press Contact Desk",
                href: "/media-profile",
              },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="coral-card group flex items-center justify-between gap-4 p-6 hover:-translate-y-0.5"
              >
                <div>
                  <span className="badge-pill !text-[0.65rem]">
                    {row.date} · {row.type}
                  </span>
                  <h3 className="font-editorial mt-3 text-lg font-bold text-[#0F172A] group-hover:text-[#8A6D3B]">
                    {row.title}
                  </h3>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#8A6D3B] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · CLOSING CTA BANNER */}
      <section className="pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#E7DEC8] bg-gradient-to-r from-[#FAF7F2] to-white p-8 shadow-sm lg:flex-row lg:items-center lg:p-12">
            <div>
              <span className="badge-pill">Executive Desk</span>
              <h2 className="font-editorial mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Institutional Enquiries &amp; Press Communication
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#475569]">
                Direct corporate correspondence is routed through Scavex Ventures India Private
                Limited in Udumalpet, Tamil Nadu during Monday–Friday IST business hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/contact-senthilbalaji" className="btn-light-primary">
                <span>Contact Desk</span>
                <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
              </Link>
              <Link href="/media-profile" className="btn-light-secondary">
                <span>Media Kit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/" />
    </>
  );
}
