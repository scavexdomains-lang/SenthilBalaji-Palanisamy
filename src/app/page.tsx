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
  Sparkles,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  ExecutivePortrait,
  ExecutiveSectionHeader,
} from "@/components/EditorialPrimitives";
import {
  EditorialReveal,
  HeroStagger,
  ParallaxPortraitFrame,
} from "@/components/ExecutiveMotion";
import { HomePerspectivesExplorer } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <StructuredData slug="/" />

      {/* 01 · EXECUTIVE COVER */}
      <section className="hero-light-modern py-14 sm:py-20 lg:py-22">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DEC8] bg-[#FAF7F2] px-3.5 py-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <span className="badge-dot-pulse" aria-hidden="true" />
                  <span className="font-mono-tabular text-xs font-bold tracking-tight text-[#0F172A]">
                    Official Personal Website · Founder &amp; CEO
                  </span>
                </div>
              </HeroStagger>

              <HeroStagger delay={0.05}>
                <h1 className="font-editorial mt-5 text-5xl font-black tracking-[-0.04em] text-[#0F172A] sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
                  Senthilbalaji{" "}
                  <span className="hero-light-gradient">Palanisamy</span>
                </h1>
              </HeroStagger>

              <HeroStagger delay={0.1}>
                <p className="font-editorial mt-4 text-xl font-bold tracking-tight text-[#8A6D3B] sm:text-2xl">
                  Founder &amp; Managing Director (CEO), Scavex Ventures
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:text-[1.0625rem]">
                  Indian corporate executive, Mechanical Engineer &amp; Naval Architect, and
                  practising Vedic Astrologer leading{" "}
                  <strong className="text-[#0F172A]">Scavex Ventures India Private Limited</strong>{" "}
                  and <strong className="text-[#0F172A]">Josiyar.in</strong> from Tamil Nadu.
                </p>
              </HeroStagger>

              <HeroStagger delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link href="/about-senthilbalaji" className="btn-light-primary">
                    <span>Executive Profile</span>
                    <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </Link>
                  <Link href="/about-scavex" className="btn-light-secondary">
                    <span>About Scavex</span>
                  </Link>
                  <Link
                    href="/gallery"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F3F4F6] px-5 py-3 text-sm font-bold text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#B89860] hover:bg-[#FAF7F2]"
                  >
                    <Camera className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Gallery</span>
                  </Link>
                </div>
              </HeroStagger>

              <HeroStagger delay={0.2}>
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-7 sm:grid-cols-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        Dec 16, 2020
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
                        {SCAVEX_SUMMARY.divisionsCount} Divisions
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">
                        {SCAVEX_SUMMARY.servicesCount} Services
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Compass className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        Vik-Sandvik
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">Naval Architecture</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        IMO 9608855
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">RV Sindhu Sadhana</p>
                    </div>
                  </div>
                </div>
              </HeroStagger>
            </div>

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

      {/* 02 · THREE CORE DISCIPLINES (CONCISE OVERVIEW) */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Executive Domains"
            title="Three Verified Pillars of Practice"
            subtitle="Explore each domain in depth by opening its dedicated section page."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <EditorialReveal>
              <div className="coral-card flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-5 inline-block font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    01 · Maritime &amp; Mechanical Base
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                    Engineering &amp; Ship Design
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Mechanical Engineering graduate with Shipbuilding &amp; Naval Architecture
                    training; Design Engineer at Vik-Sandvik (Wärtsilä) and Owner&apos;s
                    Representative for CSIR–NIO Goa vessel <em>RV Sindhu Sadhana</em>.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link href="/about-senthilbalaji" className="editorial-link text-xs">
                    <span>Open Full Biography Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.05}>
              <div className="coral-card flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-5 inline-block font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    02 · Corporate Stewardship
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                    Scavex Ventures Leadership
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Founded CRM Business Solution &amp; Traders (2017) before incorporating{" "}
                    {SCAVEX_SUMMARY.legalName} on December 16, 2020—organising{" "}
                    {SCAVEX_SUMMARY.divisionsCount} divisions and {SCAVEX_SUMMARY.governancePillarsCount}{" "}
                    statutory MOA pillars.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link href="/about-scavex" className="editorial-link text-xs">
                    <span>Open Scavex Corporate Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="coral-card flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-5 inline-block font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    03 · Vedic &amp; Cultural Guidance
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                    Josiyar.in &amp; Vasthu Practice
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Accomplished Vedic Astrologer in the Siddhar Boghar lineage leading{" "}
                    <a
                      href={SITE_CONFIG.officialExternalLinks.josiyar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0F172A] underline decoration-[#B89860]"
                    >
                      Josiyar.in
                    </a>{" "}
                    with 19 structured advisory services across horoscope, numerology, prashanam, and
                    Vasthu.
                  </p>
                </div>
                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link href="/entrepreneur-profile" className="editorial-link text-xs">
                    <span>Open Venture Ledger Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 03 · DEDICATED SECTION PORTAL GRID */}
      <section className="border-y border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="badge-pill">Dedicated Pages</span>
              <h2 className="font-editorial mt-2.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Navigate Directly to Any Section
              </h2>
            </div>
            <Link href="/senthilbalaji-profile" className="btn-light-secondary !min-h-[40px] !text-xs">
              <BookOpen className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
              <span>Read Full 9-Chapter Monograph</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { tag: "Page 03", title: "Scavex Founder", sub: "Founding mandate & timeline", href: "/scavex-founder" },
              { tag: "Page 04", title: "Scavex CEO", sub: "Executive oversight & board", href: "/scavex-ceo" },
              { tag: "Page 05", title: "Scavex Owner Clarification", sub: "MCA & directorship record", href: "/scavex-owner" },
              { tag: "Page 13", title: "26 Business Divisions", sub: "Searchable capability catalog", href: "/scavex-business-activities" },
              { tag: "Page 12", title: "Corporate Governance", sub: "MOA Pillars Sections 27–37", href: "/corporate-leadership" },
              { tag: "Gallery", title: "Executive Photo Gallery", sub: "Portraits & identity visuals", href: "/gallery" },
              { tag: "Page 18", title: "Media & Press Kit", sub: "Approved 50/120-word bios", href: "/media-profile" },
              { tag: "Page 19", title: "Executive Contact", sub: "Udumalpet office & desk", href: "/contact-senthilbalaji" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="coral-card group flex items-center justify-between gap-3 p-5 hover:-translate-y-0.5"
              >
                <div>
                  <span className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    {item.tag}
                  </span>
                  <p className="font-editorial mt-1 text-base font-bold text-[#0F172A] group-hover:text-[#8A6D3B]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{item.sub}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F172A]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · PORTRAIT & GALLERY HIGHLIGHT */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-8 rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-sm lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-5">
              <span className="badge-pill">Visual Archive</span>
              <h2 className="font-editorial mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Official Portraits &amp; Corporate Identity
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Inspect verified portraits of Senthilbalaji P., Scavex Ventures institutional emblems,
                Josiyar.in platform branding, and maritime/heritage visuals in the standalone Gallery.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/gallery" className="btn-light-primary !text-xs">
                  <Camera className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  <span>Open Gallery Page</span>
                </Link>
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light-secondary !text-xs"
                >
                  <span>Visit Scavex.in</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-7">
              {[
                { src: "/images/senthilbalaji-josiyar-portrait.jpg", alt: "Official portrait of Senthilbalaji P.", top: true },
                { src: "/images/scavex-emblem.jpg", alt: "Scavex official emblem", top: false },
                { src: "/images/maritime-domain.jpg", alt: "Maritime vessel engineering visual", top: false },
              ].map((img) => (
                <Link
                  key={img.src}
                  href="/gallery"
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F3F4F6]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 240px"
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                      img.top ? "object-top" : "object-center"
                    }`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 · EXECUTIVE PERSPECTIVES PREVIEW */}
      <section className="border-t border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Strategic Outlook"
            title="Leadership Perspectives"
            subtitle="Switch tabs below for a focused preview, or click any link inside to open its dedicated standalone essay."
          />
          <div className="mt-8">
            <HomePerspectivesExplorer />
          </div>
        </div>
      </section>
    </>
  );
}
