import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers, Compass, Building } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/scavex-founder");

export default function ScavexFounderPage() {
  return (
    <>
      <StructuredData slug="/scavex-founder" />

      {/* Monumental Dark-Gold Founder Hero */}
      <section className="relative bg-[#121519] py-14 text-[#f8f7f4] lg:py-20">
        <div
          aria-hidden="true"
          className="bg-charcoal-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-founder" dark />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VerifiedEntityPill dark label="Primary Identity · Scavex Company Founder" />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Senthilbalaji P. — Founder of Scavex
              </h1>
              <p className="mt-4 font-editorial text-xl leading-relaxed text-[#d4ad4e]">
                Architecting Scavex Ventures India Private Limited as a Versatile Multi-Vision
                Enterprise spanning 26 commercial sectors.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#cbd2dc]">
                On December 16, 2020, Senthilbalaji P. incorporated{" "}
                <strong className="text-white">Scavex Ventures India Private Limited</strong> in
                Udumalpet, Tamil Nadu. Acting as Founder and Managing Director, he established an
                organisational platform designed to convert multi-disciplinary expertise—from naval
                architecture and industrial trade to Vedic astrology and artificial intelligence
                consulting—into structured commercial divisions.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/story-behind-scavex"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#d4ad4e] px-5 py-2.5 text-sm font-bold text-[#0a0b0d] hover:bg-[#e6c66d]"
                >
                  <span>Read the Founding Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#d4ad4e]"
                >
                  <span>Official Founder Page on Scavex.in</span>
                  <ArrowUpRight className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[380px] lg:col-span-5">
              <ExecutivePortrait
                priority
                variant="dark"
                caption="Founder of Scavex · Incorporated Dec 16, 2020"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founding Vision & Organisational Purpose */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
                Founding Thesis
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#111418]">
                Why Scavex Was Established
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Prior to Scavex Ventures, Senthilbalaji P. observed that individuals, regional
                enterprises, and emerging sectors frequently struggled with fragmented advisory—forced
                to navigate disconnected consultants for engineering, commercial trade, compliance,
                digital platforms, and traditional counsel.
              </p>
              <div className="mt-6 rounded-xl border border-[#e3dfd6] bg-[#f8f7f4] p-6">
                <Image
                  src={SITE_CONFIG.scavexLogoPath}
                  alt={SITE_CONFIG.scavexLogoAlt}
                  width={220}
                  height={66}
                  className="h-auto w-44 object-contain"
                />
                <p className="mt-3 text-xs leading-relaxed text-[#555e6b]">
                  Corporate Identification Number (CIN):{" "}
                  <strong className="font-mono-tabular text-[#111418]">
                    {SITE_CONFIG.corporateRecord.cin}
                  </strong>{" "}
                  · Registered under ROC Coimbatore.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Compass,
                  num: "01",
                  title: "Multi-Vision Organisational Mandate",
                  text: "Instead of limiting Scavex to a single trade vertical, the founder registered a comprehensive Memorandum of Association spanning 26 commercial sectors alongside 11 institutional governance pillars.",
                },
                {
                  icon: Layers,
                  num: "02",
                  title: "From Tradition to Modern Technology",
                  text: "Scavex bridges heritage disciplines—such as Vedic astrology and Vasthu Shastra through Josiyar.in—with contemporary engineering, e-commerce, blockchain traceability, and AI consulting.",
                },
                {
                  icon: Building,
                  num: "03",
                  title: "Per Capita Income & Regional Growth",
                  text: "A core stated mission of Scavex is empowering individuals, entrepreneurs, and communities with structured commercial solutions aimed at boosting per capita income and sustainable development.",
                },
                {
                  icon: ArrowUpRight,
                  num: "04",
                  title: "Clear Separation of Roles",
                  text: "The founder intentionally separated commercial customer divisions (26 verticals) from statutory governance capabilities (Pillars 27–37) and community uplift initiatives (Scavex Uplift India Foundation).",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="rounded-xl border border-[#d8d2c5] bg-[#f8f7f4] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-bold text-[#856114]">
                        FOUNDING PILLAR {item.num}
                      </span>
                      <Icon className="h-4 w-4 text-[#135d47]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#111418]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Long-Term Founder Vision */}
      <section className="border-t border-[#e3dfd6] bg-[#fbf6ea] py-14">
        <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
            Founder-Led Long-Term Direction
          </p>
          <blockquote className="mt-4 font-editorial text-2xl leading-relaxed text-[#111418] sm:text-3xl">
            &ldquo;{SCAVEX_SUMMARY.vision}&rdquo;
          </blockquote>
          <p className="mt-4 text-sm font-semibold text-[#555e6b]">
            — Institutional Vision Statement, {SCAVEX_SUMMARY.legalName}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/scavex-ceo"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1c2026]"
            >
              Explore CEO Leadership Profile
            </Link>
            <Link
              href="/scavex-owner"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#856114]/40 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418]"
            >
              Corporate Ownership &amp; Role Clarification
            </Link>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-founder" />
    </>
  );
}
