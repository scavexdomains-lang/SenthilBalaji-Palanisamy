import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
  RuleReveal,
} from "@/components/ExecutiveMotion";
import { MeridianEmblem } from "@/components/ArchitecturalGraphics";
import { HomePerspectivesExplorer } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <StructuredData slug="/" />

      {/* 01 · ASYMMETRIC MAGAZINE EXECUTIVE COVER */}
      <section className="bg-ivory-grid relative border-b border-[#E7E3DB] bg-[#F8F7F3] py-12 sm:py-16 lg:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <HeroStagger>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E3DB] pb-4">
              <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-[#7D6435]">
                Official Digital Headquarters · Senthilbalaji P.
              </span>
              <span className="font-mono-tabular text-[0.7rem] tracking-[0.14em] uppercase text-[#666A70]">
                Udumalpet, Tamil Nadu · India
              </span>
            </div>
          </HeroStagger>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
            {/* Editorial Name Masthead & Positioning */}
            <div className="lg:col-span-7">
              <HeroStagger delay={0.06}>
                <h1 className="font-editorial text-5xl font-medium tracking-[-0.02em] text-[#172B45] sm:text-6xl lg:text-[4.65rem] lg:leading-[0.98]">
                  SENTHILBALAJI P.
                </h1>
              </HeroStagger>

              <RuleReveal className="mt-7 w-28" delay={0.12} />

              <HeroStagger delay={0.14}>
                <p className="mt-7 font-corporate text-lg font-semibold tracking-tight text-[#202329] sm:text-2xl">
                  Founder &amp; Chief Executive Officer
                </p>
                <p className="mt-1 font-editorial text-2xl italic text-[#7D6435]">
                  Scavex Ventures India Private Limited
                </p>
              </HeroStagger>

              <HeroStagger delay={0.2}>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-[#666A70] sm:text-lg">
                  {SITE_CONFIG.supportingStatement} Combining formal training in Mechanical
                  Engineering and Naval Architecture with institutional corporate leadership and
                  traditional Vedic advisory stewardship.
                </p>
              </HeroStagger>

              <HeroStagger delay={0.26}>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    href="/about-senthilbalaji"
                    className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#172B45] bg-[#172B45] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#0F1F34]"
                  >
                    <span>Explore Professional Profile</span>
                    <ArrowRight className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                  </Link>
                  <Link href="/about-scavex" className="editorial-link text-sm">
                    <span>About Scavex</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </HeroStagger>

              {/* Editorial Fact Ledger Strip (Not Generic Cards) */}
              <HeroStagger delay={0.32}>
                <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#E7E3DB] pt-7 sm:grid-cols-4">
                  <div>
                    <dt className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.14em] text-[#666A70]">
                      Corporate Role
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#172B45]">
                      Founder &amp; MD / CEO
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.14em] text-[#666A70]">
                      Engineering
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#172B45]">
                      Naval Architecture
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.14em] text-[#666A70]">
                      Vessel Record
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#172B45]">
                      RV Sindhu Sadhana
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tabular text-[0.65rem] uppercase tracking-[0.14em] text-[#666A70]">
                      Enterprise Base
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#172B45]">
                      Est. Dec 16, 2020
                    </dd>
                  </div>
                </dl>
              </HeroStagger>
            </div>

            {/* Asymmetric Tall Portrait Composition */}
            <div className="lg:col-span-5">
              <ParallaxPortraitFrame className="mx-auto max-w-[440px]">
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

      {/* 02 · BROADSHEET EXECUTIVE INTRODUCTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal>
              <ExecutiveSectionHeader
                index="01 · Executive Dossier"
                title="Institutional Identity & Background"
              />
              <p className="mt-5 text-sm leading-relaxed text-[#666A70]">
                Officially recorded in corporate filings as{" "}
                <strong className="text-[#202329]">Mr. P. SenthilBalaji</strong>, he unites
                maritime engineering discipline with multi-sector corporate administration.
              </p>
              <div className="mt-6">
                <Link href="/senthilbalaji-profile" className="editorial-link text-xs uppercase tracking-wider">
                  <span>Read 9-Chapter Monograph</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              <EditorialReveal>
                <p className="editorial-dropcap text-base leading-relaxed text-[#202329]">
                  Before incorporating Scavex Ventures India Private Limited in December 2020,
                  Senthilbalaji P. graduated in Mechanical Engineering and completed specialised
                  Shipbuilding and Naval Architecture coursework. His technical tenure includes
                  serving as a Design Engineer at Vik-Sandvik Ship Design Consultant (Wärtsilä)
                  and acting as Owner&apos;s Representative for the Government of India
                  oceanographic research vessel <em>RV Sindhu Sadhana</em> (IMO 9608855).
                </p>
              </EditorialReveal>
              <EditorialReveal delay={0.08}>
                <p className="text-base leading-relaxed text-[#202329]">
                  Alongside his engineering background, he developed deep traditional proficiency as
                  a practising Vedic astrologer and Vasthu advisor—stewarding the digital platform{" "}
                  <a
                    href={SITE_CONFIG.officialExternalLinks.josiyar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#172B45] underline decoration-[#B69A65]"
                  >
                    Josiyar.in
                  </a>
                  . In 2017, he founded CRM Business Solution &amp; Traders before establishing
                  Scavex Ventures to unite 26 commercial divisions under disciplined corporate
                  governance.
                </p>
                <div className="mt-6 flex flex-wrap gap-5 border-t border-[#E7E3DB] pt-4 text-xs font-semibold uppercase tracking-wider text-[#172B45]">
                  <Link href="/scavex-founder" className="hover:text-[#7D6435]">
                    Founder Profile &#8594;
                  </Link>
                  <Link href="/scavex-ceo" className="hover:text-[#7D6435]">
                    CEO Mandate &#8594;
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · MONUMENTAL FOUNDER STATEMENT */}
      <section className="border-y border-[#E7E3DB] bg-[#F0EEE8] py-20 lg:py-24">
        <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6">
          <EditorialReveal>
            <div className="mb-6 flex justify-center">
              <MeridianEmblem className="h-14 w-14" />
            </div>
            <p className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-[#7D6435]">
              Organisational Thesis · Verified Statement
            </p>
            <blockquote className="font-editorial mt-5 text-2xl leading-[1.35] font-medium text-[#172B45] sm:text-4xl">
              &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
            </blockquote>
            <p className="mt-6 font-mono-tabular text-xs tracking-[0.14em] uppercase text-[#666A70]">
              — Institutional Vision, {SCAVEX_SUMMARY.legalName}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* 04 · SCAVEX INSTITUTIONAL SPREAD */}
      <section className="bg-[#F8F7F3] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <div className="relative border border-[#E7E3DB] bg-white p-3">
                  <Image
                    src="/images/corporate-office.jpg"
                    alt="Modern corporate architecture representing Scavex Ventures India Private Limited"
                    width={920}
                    height={612}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                  <div className="mt-3 flex items-center justify-between border-t border-[#E7E3DB] pt-3">
                    <Image
                      src={SITE_CONFIG.scavexLogoPath}
                      alt={SITE_CONFIG.scavexLogoAlt}
                      width={160}
                      height={48}
                      loading="lazy"
                      className="h-auto w-32 object-contain"
                    />
                    <span className="font-mono-tabular text-[0.68rem] text-[#666A70]">
                      CIN: {SITE_CONFIG.corporateRecord.cin}
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <EditorialReveal delay={0.08}>
                <ExecutiveSectionHeader
                  index="02 · Institutional Association"
                  title="Scavex Ventures India Private Limited"
                />
                <p className="mt-6 text-base leading-relaxed text-[#202329]">
                  Incorporated on <strong>{SCAVEX_SUMMARY.incorporatedOn}</strong> under the
                  Registrar of Companies, Coimbatore, Scavex is led by Founder &amp; Managing
                  Director <strong>Senthilbalaji P.</strong> alongside co-director Varadaraj
                  Sinduja.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#666A70]">
                  The enterprise separates its <strong>26 commercial divisions</strong> cleanly
                  from its <strong>11 statutory Memorandum of Association governance pillars</strong>{" "}
                  and its social outreach initiative, Scavex Uplift India Foundation.
                </p>
                <div className="mt-8 flex flex-wrap gap-5">
                  <Link
                    href="/scavex-company-association"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:bg-[#0F1F34]"
                  >
                    <span>Official Association</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm"
                  >
                    <span>Visit Scavex.in</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · INTERACTIVE LEADERSHIP & PERSPECTIVES */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="03 · Leadership & Vision"
            title="Executive Perspectives"
            subtitle="Select an architectural pillar below to inspect how engineering discipline, governance clarity, and cultural synthesis guide Senthilbalaji P.'s executive mandate."
          />
          <div className="mt-10">
            <HomePerspectivesExplorer />
          </div>
        </div>
      </section>

      {/* 06 · VERIFIED PUBLICATIONS & UPDATES LEDGER */}
      <section className="border-t border-[#E7E3DB] bg-[#F8F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="04 · Verified Publications & Briefings"
            title="Official Monographs & Public Reference"
            subtitle="Authoritative executive documents published on this portal. No fabricated press releases or unverified media mentions are displayed."
          />

          <div className="mt-8 divide-y divide-[#E7E3DB] border-y border-[#E7E3DB] bg-white">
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
                date: "2026 · Chronicle",
                type: "Documented History",
                title: "From Mechanical Engineering & RV Sindhu Sadhana to Scavex Ventures (2020)",
                href: "/story-behind-scavex",
              },
              {
                date: "2026 · Press Desk",
                type: "Media Reference",
                title: "Approved 50-Word & 120-Word Biographies and Official Executive Portrait",
                href: "/media-profile",
              },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="group grid items-center gap-3 px-5 py-5 transition-colors hover:bg-[#F8F7F3] sm:grid-cols-12"
              >
                <span className="font-mono-tabular text-xs text-[#7D6435] sm:col-span-2">
                  {row.date}
                </span>
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#666A70] sm:col-span-3">
                  {row.type}
                </span>
                <span className="font-editorial text-lg font-medium text-[#172B45] group-hover:underline sm:col-span-6">
                  {row.title}
                </span>
                <span className="flex justify-end text-[#172B45] sm:col-span-1">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · CLOSING EXECUTIVE CORRESPONDENCE */}
      <section className="border-t border-[#E7E3DB] bg-[#F0EEE8] py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono-tabular text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
              Executive Desk
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl font-medium text-[#172B45]">
              Institutional Enquiries &amp; Press Communication
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#666A70]">
              Direct corporate correspondence is routed through Scavex Ventures India Private
              Limited in Udumalpet, Tamil Nadu during Monday–Friday IST business hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact-senthilbalaji"
              className="inline-flex min-h-[48px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#0F1F34]"
            >
              <span>Contact Desk</span>
              <ArrowRight className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
            </Link>
            <Link
              href="/media-profile"
              className="inline-flex min-h-[48px] items-center border border-[#D4CEC2] bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#172B45] hover:border-[#172B45]"
            >
              Media Kit
            </Link>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/" />
    </>
  );
}
