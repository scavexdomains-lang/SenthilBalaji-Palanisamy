import Link from "next/link";
import Image from "next/image";
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Landmark,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY, SCAVEX_DIVISIONS } from "@/content/scavex-facts";
import { VERIFIED_MILESTONES } from "@/content/biography";
import {
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";
import { HeroReveal, Reveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  const featuredDivisions = SCAVEX_DIVISIONS.slice(0, 6);

  return (
    <>
      <StructuredData slug="/" />

      {/* Cinematic Executive Hero */}
      <section className="relative overflow-hidden bg-[#0a0b0d] text-[#f8f7f4]">
        <div
          aria-hidden="true"
          className="bg-charcoal-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#b88c2e]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroReveal>
                <VerifiedEntityPill
                  dark
                  label="Official Executive Website · Scavex Ventures India Pvt. Ltd."
                />
              </HeroReveal>

              <HeroReveal delay={0.05}>
                <p className="mt-6 font-editorial text-lg italic text-[#d4ad4e] sm:text-xl">
                  {SITE_CONFIG.brandName} — {SITE_CONFIG.roleTitle}
                </p>
                <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                  {SITE_CONFIG.headline}
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.1}>
                <p className="mt-5 max-w-2xl text-lg font-medium text-[#e5e7eb] sm:text-xl">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a8b1bd]">
                  {SITE_CONFIG.supportingStatement} Serving as Founder and Managing Director of{" "}
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#d4ad4e] underline decoration-[#d4ad4e]/40 underline-offset-4 hover:text-white"
                  >
                    Scavex Ventures India Private Limited
                  </a>
                  , he unites formal Mechanical Engineering and Naval Architecture discipline with
                  multi-sector corporate stewardship across 26 commercial divisions.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/about-senthilbalaji"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#d4ad4e] px-6 py-3 text-sm font-bold text-[#0a0b0d] transition-colors hover:bg-[#e6c66d]"
                  >
                    <span>Executive Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/scavex-founder"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 bg-[#121519] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d4ad4e] hover:text-[#d4ad4e]"
                  >
                    <span>Scavex Founder Mandate</span>
                  </Link>
                  <Link
                    href="/contact-senthilbalaji"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-[#cbd2dc] transition-colors hover:border-white/40 hover:text-white"
                  >
                    <span>Official Enquiries</span>
                  </Link>
                </div>
              </HeroReveal>
            </div>

            <div className="lg:col-span-5">
              <HeroReveal delay={0.12}>
                <div className="mx-auto max-w-[420px]">
                  <ExecutivePortrait
                    priority
                    variant="dark"
                    caption="Founder & Managing Director (CEO) · Scavex Ventures"
                  />
                </div>
              </HeroReveal>
            </div>
          </div>

          {/* Verified Executive Ledger Strip */}
          <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                kicker: "Engineering Base",
                value: "Mechanical & Naval Arch.",
                detail: "Shipbuilding training & Vik-Sandvik (Wärtsilä) design tenure",
              },
              {
                kicker: "Maritime Delivery",
                value: "RV Sindhu Sadhana",
                detail: "Owner's Representative · Govt. of India (NIO Goa) · IMO 9608855",
              },
              {
                kicker: "Traditional Advisory",
                value: "Vedic Astrology & Josiyar.in",
                detail: "Horoscope, numerology, prashanam & Vasthu Shastra stewardship",
              },
              {
                kicker: "Corporate Institution",
                value: "Scavex (Dec 16, 2020)",
                detail: "26 Commercial Divisions · 11 Governance Pillars · Tamil Nadu",
              },
            ].map((item) => (
              <div
                key={item.kicker}
                className="rounded-lg border border-white/10 bg-[#121519]/90 p-5"
              >
                <p className="font-mono-tabular text-[0.7rem] font-semibold tracking-wider uppercase text-[#d4ad4e]">
                  {item.kicker}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9ca3af]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Leadership & Dual-Discipline Synthesis */}
      <section className="border-b border-[#e3dfd6] bg-[#f8f7f4] py-16 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
                  Executive Identity
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#111418] sm:text-4xl">
                  Analytical Engineering Meets Cultural &amp; Commercial Stewardship
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Senthilbalaji P.&apos;s executive leadership is anchored in technical accountability.
                  From marine vessel engineering and Government of India research ship supervision
                  to founding CRM Business Solution &amp; Traders in 2017 and incorporating Scavex
                  Ventures India Private Limited in 2020, every stage reflects structured institution
                  building.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/founder-and-ceo"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1c2026]"
                  >
                    <span>Founder &amp; CEO Profile</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/senthilbalaji-profile"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#121519]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418] hover:border-[#856114]"
                  >
                    <span>Complete Career Monograph</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Anchor,
                  title: "Maritime & Technical Precision",
                  desc: "Mechanical Engineering graduate with Shipbuilding & Naval Architecture training, Vik-Sandvik ship design experience, and Owner's Representative service for RV Sindhu Sadhana.",
                  href: "/story-behind-scavex",
                  cta: "Read documented chronicle",
                },
                {
                  icon: Sparkles,
                  title: "Vedic Advisory & Josiyar.in",
                  desc: "Accomplished Vedic astrologer and Vasthu advisor guiding individuals and organisations through calm, structured traditional analysis supported via Josiyar.in.",
                  href: "/innovation-enterprise",
                  cta: "Explore digital stewardship",
                },
                {
                  icon: Building2,
                  title: "Multi-Vision Company Architecture",
                  desc: "Structured Scavex Ventures across 26 commercial divisions, 116 subcategories, and 313 services—distinct from its 11 statutory MOA governance pillars.",
                  href: "/scavex-development",
                  cta: "View organisational blueprint",
                },
                {
                  icon: ShieldCheck,
                  title: "Transparent Corporate Identity",
                  desc: "Clear public record of CIN U24290TZ2020PTC035201, ROC Coimbatore registration, board directorship, and verified distinction between founder, CEO, and shareholder roles.",
                  href: "/scavex-owner",
                  cta: "Read governance clarification",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title}>
                    <div className="flex h-full flex-col justify-between rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-xs transition-all hover:border-[#b88c2e]">
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#121519] text-[#d4ad4e]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#111418]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {card.desc}
                        </p>
                      </div>
                      <Link
                        href={card.href}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#135d47] hover:text-[#856114]"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Scavex Ventures Institutional Association */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl border border-[#d8d2c5] bg-[#f8f7f4] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#135d47]">
                Associated Enterprise · Incorporated {SCAVEX_SUMMARY.incorporatedOn}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#111418]">
                {SCAVEX_SUMMARY.legalName}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {SCAVEX_SUMMARY.mission}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#e3dfd6] py-5">
                <div>
                  <p className="font-mono-tabular text-2xl font-bold text-[#111418] sm:text-3xl">
                    {SCAVEX_SUMMARY.divisionsCount}
                  </p>
                  <p className="text-xs font-medium text-[#555e6b]">Commercial Divisions</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-2xl font-bold text-[#111418] sm:text-3xl">
                    {SCAVEX_SUMMARY.servicesCount}
                  </p>
                  <p className="text-xs font-medium text-[#555e6b]">Specialised Services</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-2xl font-bold text-[#111418] sm:text-3xl">
                    {SCAVEX_SUMMARY.governancePillarsCount}
                  </p>
                  <p className="text-xs font-medium text-[#555e6b]">MOA Governance Pillars</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about-scavex"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#135d47] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0d4534]"
                >
                  <span>About Scavex</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/scavex-business-activities"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#121519]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418] hover:border-[#856114]"
                >
                  <span>Explore All 26 Divisions</span>
                </Link>
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#856114] hover:underline"
                >
                  <span>scavex.in</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[#e3dfd6] bg-white p-8 lg:col-span-5">
              <Image
                src={SITE_CONFIG.scavexLogoPath}
                alt={SITE_CONFIG.scavexLogoAlt}
                width={320}
                height={96}
                className="h-auto w-56 object-contain"
              />
              <p className="mt-5 text-center font-editorial text-sm italic text-[#475569]">
                &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
              </p>
              <p className="font-mono-tabular mt-4 text-[0.72rem] text-[#555e6b]">
                CIN: {SITE_CONFIG.corporateRecord.cin} · Udumalpet, Tamil Nadu
              </p>
            </div>
          </div>

          {/* Selected Commercial Divisions Snapshot */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDivisions.map((div) => (
              <div
                key={div.number}
                className="rounded-xl border border-[#e3dfd6] bg-white p-5 transition-colors hover:border-[#b88c2e]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-bold text-[#856114]">
                    DIVISION {div.number}
                  </span>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-[#135d47]">
                    {div.cluster}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-[#111418]">
                  {div.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555e6b]">
                  {div.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documented Career Timeline Preview */}
      <section className="border-t border-[#e3dfd6] bg-[#121519] py-16 text-[#f8f7f4] lg:py-22">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#d4ad4e]">
                Verified Career Progression
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Documented Milestones
              </h2>
            </div>
            <Link
              href="/story-behind-scavex"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d4ad4e] hover:text-white"
            >
              <span>Read the Story Behind Scavex</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_MILESTONES.map((m) => (
              <div
                key={m.title}
                className="rounded-xl border border-white/10 bg-[#1c2026] p-6"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#d4ad4e]">
                  {m.period}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {m.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#cbd2dc]">
                  {m.organisation}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">
                  {m.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Thought Leadership & Media Bar */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <Link
              href="/leadership-philosophy"
              className="group rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7 transition-all hover:border-[#856114]"
            >
              <Compass className="h-6 w-6 text-[#856114]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#111418] group-hover:text-[#135d47]">
                Leadership Philosophy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Seven executive axioms addressing disciplined judgement, institutional accountability,
                team clarity, and long-horizon decision-making.
              </p>
            </Link>

            <Link
              href="/business-vision"
              className="group rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-7 transition-all hover:border-[#856114]"
            >
              <Landmark className="h-6 w-6 text-[#135d47]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#111418] group-hover:text-[#135d47]">
                Business Vision &amp; Strategy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                How multi-sector resilience, enterprise formalisation, and technology adoption align
                with Scavex&apos;s institutional objectives.
              </p>
            </Link>

            <Link
              href="/media-profile"
              className="group rounded-xl border border-[#d8d2c5] bg-[#121519] p-7 text-white transition-all hover:border-[#d4ad4e]"
            >
              <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#d4ad4e]">
                Official Press Reference
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                Media Kit &amp; Contact Desk
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd2dc]">
                Access approved executive biographies, high-resolution portrait guidelines, and direct
                corporate communication channels.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/" />
    </>
  );
}
