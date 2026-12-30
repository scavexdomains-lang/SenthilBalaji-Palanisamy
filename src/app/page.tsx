import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  GraduationCap,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Ship,
  Sparkles,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { ENTITY_FAQ_ITEMS, SITE_CONFIG } from "@/content/site-config";
import { EXECUTIVE_BIOGRAPHY_CHAPTERS } from "@/content/biography";
import {
  ASSOCIATED_INITIATIVES,
  JOSIYAR_SERVICES,
  SCAVEX_GOVERNANCE_PILLARS,
  SCAVEX_SUMMARY,
} from "@/content/scavex-facts";
import {
  ExecutivePortrait,
  ExecutiveSectionHeader,
} from "@/components/EditorialPrimitives";
import {
  EditorialReveal,
  HeroStagger,
  ParallaxPortraitFrame,
} from "@/components/ExecutiveMotion";
import {
  MeridianEmblem,
  OrgArchitectureDiagram,
} from "@/components/ArchitecturalGraphics";
import {
  ExecutiveContactForm,
  ExecutiveGalleryShowcase,
  HomePerspectivesExplorer,
  InteractiveDivisionsDirectory,
  InteractiveMilestoneTimeline,
  PressBioCopyKit,
} from "@/components/InteractiveExperiences";
import { RelatedDossiers } from "@/components/RelatedDossiers";
import { WikiInfobox } from "@/components/WikiInfobox";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <StructuredData slug="/" />

      {/* =========================================================
          01 · EXECUTIVE COVER — SINGLE H1 & PRIMARY ENTITIES
          ========================================================= */}
      <section id="cover" className="hero-light-modern py-14 sm:py-20 lg:py-24">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Top Brand Crest (Non-Navigational) */}
          <HeroStagger>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB]/80 pb-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/scavex-icon.png"
                  alt="P. SenthilBalaji Scavex Ventures official corporate mark"
                  title="P. SenthilBalaji Scavex Ventures official corporate mark"
                  width={34}
                  height={34}
                  unoptimized
                  priority
                  className="h-8 w-8 rounded-lg border border-[#E2E8F0] bg-white p-0.5 object-contain shadow-xs"
                />
                <div>
                  <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                    senthilbalajip.com
                  </p>
                  <p className="font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    Udumalpet · Tiruppur · Coimbatore Region, Tamil Nadu
                  </p>
                </div>
              </div>

              <span className="badge-pill">
                <span className="badge-dot-pulse" aria-hidden="true" />
                <span>Verified Executive Identity · Non-Political</span>
              </span>
            </div>
          </HeroStagger>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger delay={0.05}>
                <h1 className="font-editorial text-4xl font-black tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                  P. SenthilBalaji{" "}
                  <span className="hero-light-gradient">(SenthilBalaji P)</span>
                </h1>
              </HeroStagger>

              <HeroStagger delay={0.1}>
                <p className="font-editorial mt-4 text-lg font-bold tracking-tight text-[#8A6D3B] sm:text-2xl">
                  Founder &amp; Managing Director of Scavex Ventures · Naval Architect ·
                  Principal Astrologer at josiyar.in
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-[1.0625rem]">
                  Welcome to the official digital headquarters of{" "}
                  <strong className="text-[#0F172A]">P. SenthilBalaji</strong> —{" "}
                  <strong className="text-[#0F172A]">SenthilBalaji Palanisamy</strong> (also written{" "}
                  <strong className="text-[#0F172A]">SenthilBalaji P</strong>,{" "}
                  <strong className="text-[#0F172A]">P Senthil Balaji</strong>, and{" "}
                  <strong className="text-[#0F172A]">Senthil Balaji P</strong>). Trained in
                  Mechanical Engineering and Shipbuilding &amp; Naval Architecture associated with{" "}
                  <strong className="text-[#0F172A]">IIT Madras</strong>, he serves as Founder &amp;
                  MD of <strong className="text-[#0F172A]">{SCAVEX_SUMMARY.legalName}</strong> and
                  Principal Vedic Scientific Astrologer (<em>Senthilbalaji.P — The Guru of Kaliyuga</em>)
                  at <strong className="text-[#0F172A]">josiyar.in</strong> in Udumalpet, Tamil Nadu.
                </p>
              </HeroStagger>

              {/* Smooth On-Page Anchor Actions & Verified Official Links */}
              <HeroStagger delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a href="#about" className="btn-light-primary">
                    <span>Executive Profile &amp; Career</span>
                    <ArrowDown className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-secondary"
                  >
                    <Building2 className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Founder Profile on Scavex.in</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.josiyar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-secondary"
                  >
                    <Sparkles className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Josiyar.in Astrology Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                  </a>
                </div>
              </HeroStagger>

              {/* Key Verified Credentials Bar */}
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
                      <p className="text-[11px] font-semibold text-[#64748B]">Scavex Ventures MD</p>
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
                      <p className="text-[11px] font-semibold text-[#64748B]">
                        {SCAVEX_SUMMARY.servicesCount} Services · 11 Pillars
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7DEC8] bg-[#FAF7F2] text-[#8A6D3B]">
                      <Compass className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                        IIT Madras · Wärtsilä
                      </p>
                      <p className="text-[11px] font-semibold text-[#64748B]">Vik-Sandvik Design</p>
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
                  caption="SenthilBalaji Palanisamy · Founder & MD, Scavex Ventures"
                />
              </ParallaxPortraitFrame>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          02 · ENTITY DISAMBIGUATION & MARITIME / VEDIC CAREER PILLARS
          ========================================================= */}
      <section id="about" className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="01 · Identity & Maritime Career"
            title="Executive Profile &amp; Entity Disambiguation"
            subtitle="Clarifying the corporate, naval architectural, and astrological record of P. SenthilBalaji (SenthilBalaji P) — Founder &amp; MD in Udumalpet, Tamil Nadu."
          />

          {/* Clear Public Entity Disambiguation Notice */}
          <div className="mt-8 rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="font-mono-tabular text-[0.68rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                  Public Search &amp; Name Clarification
                </span>
                <h3 className="font-editorial mt-1.5 text-2xl font-bold text-[#0F172A]">
                  Distinct Private-Sector Executive — Not Politician V. Senthil Balaji
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  In regional web searches across Tamil Nadu and India,{" "}
                  <strong>P. SenthilBalaji</strong> (also queried as{" "}
                  <strong>SenthilBalaji P</strong>, <strong>P Senthil Balaji</strong>,{" "}
                  <strong>Senthil Balaji P</strong>, and <strong>Senthilbalaji.P</strong>) is an
                  independent entrepreneur, Mechanical Engineer, Naval Architect, and Vedic
                  Scientific Astrologer operating from Udumalpet (Tiruppur District, Tamil Nadu). He
                  is a separate individual and private corporate director with no affiliation to
                  Tamil Nadu politician V. Senthil Balaji.
                </p>
              </div>
              <div className="space-y-2 border-t border-[#E7DEC8] pt-4 text-xs lg:col-span-4 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-6">
                <p className="font-bold text-[#0F172A]">Verified Official Digital Footprint:</p>
                <p className="text-[#475569]">• Official Portfolio: senthilbalajip.com</p>
                <p className="text-[#475569]">
                  •{" "}
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0F172A] underline decoration-[#B89860]"
                  >
                    Founder Dossier on scavex.in/founder
                  </a>
                </p>
                <p className="text-[#475569]">
                  •{" "}
                  <a
                    href={SITE_CONFIG.officialExternalLinks.josiyarAbout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0F172A] underline decoration-[#B89860]"
                  >
                    Principal Astrologer on josiyar.in/about
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Verified Identity Ledger */}
            <div className="lg:col-span-4">
              <div className="coral-card p-6 sm:p-7">
                <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8A6D3B]">
                  Verified Credentials Summary
                </p>
                <dl className="mt-4 divide-y divide-[#F1F5F9] text-sm">
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Name Variations</dt>
                    <dd className="font-bold text-[#0F172A]">
                      P. SenthilBalaji · SenthilBalaji P · P Senthil Balaji · Senthil Balaji P
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Corporate Position</dt>
                    <dd className="font-semibold text-[#0F172A]">
                      Founder &amp; Managing Director (CEO), Scavex Ventures India Pvt. Ltd.
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Engineering &amp; Alumni Record</dt>
                    <dd className="text-[#334155]">
                      B.E. Mechanical Engineering · Naval Architecture (IIT Madras coursework)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Marine Design Tenure</dt>
                    <dd className="text-[#334155]">Vik-Sandvik Ship Design Consultant (Wärtsilä)</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">National Vessel Supervision</dt>
                    <dd className="text-[#334155]">
                      Owner&apos;s Rep · RV Sindhu Sadhana (IMO 9608855, CSIR–NIO Goa)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Traditional Title</dt>
                    <dd className="text-[#334155]">
                      Principal Astrologer at josiyar.in (The Guru of Kaliyuga)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Corporate Headquarters</dt>
                    <dd className="text-[#334155]">Udumalpet, Tiruppur District, Tamil Nadu</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Pillar 1: Maritime Engineering + Pillar 2: Vedic Scientific Astrology */}
            <div className="space-y-6 lg:col-span-8">
              <EditorialReveal>
                <div className="coral-card p-7 sm:p-9">
                  <span className="badge-pill">Maritime Engineering Career</span>
                  <h2 className="font-editorial mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                    IIT Madras Naval Architecture, Vik-Sandvik (Wärtsilä) &amp; RV Sindhu Sadhana
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-[1.8] text-[#334155] sm:text-base">
                    <p className="editorial-dropcap">
                      Long before launching diversified enterprises,{" "}
                      <strong>P. SenthilBalaji</strong> built a rigorous engineering foundation as a
                      Mechanical Engineering graduate with specialised Shipbuilding and Naval
                      Architecture training associated with <strong>IIT Madras</strong>. Working as
                      a Design Engineer with <strong>Vik-Sandvik Ship Design Consultant</strong>{" "}
                      (part of <strong>Wärtsilä</strong>), he mastered hull structural analysis,
                      hydrodynamic stability, classification standards (IRS &amp; DNV), and foreign
                      marine OEM coordination.
                    </p>
                    <p>
                      He notably served as <strong>Owner&apos;s Representative</strong> for India&apos;s
                      indigenous, full-ocean-depth multidisciplinary oceanographic research vessel{" "}
                      <em>RV Sindhu Sadhana</em> (<strong>IMO 9608855</strong>) operated by the
                      Government of India&apos;s{" "}
                      <strong>CSIR–National Institute of Oceanography (NIO), Goa</strong>—spanning
                      80 metres length, 4,154 GT, Dynamic Positioning, and ten scientific laboratories
                      supporting Make in India marine engineering.
                    </p>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <GraduationCap className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <h3 className="mt-2 text-xs font-bold text-[#0F172A]">IIT Madras</h3>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">
                        Shipbuilding &amp; Naval Architecture
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <Compass className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <h3 className="mt-2 text-xs font-bold text-[#0F172A]">Vik-Sandvik / Wärtsilä</h3>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">
                        Marine &amp; Hull Design Engineer
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <Ship className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <h3 className="mt-2 text-xs font-bold text-[#0F172A]">RV Sindhu Sadhana</h3>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">
                        IMO 9608855 · NIO Goa Owner&apos;s Rep
                      </p>
                    </div>
                  </div>
                </div>
              </EditorialReveal>

              {/* Pillar 3: Vedic Scientific Astrology (josiyar.in) */}
              <EditorialReveal delay={0.06}>
                <div className="coral-card p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="badge-pill">Vedic Scientific Astrology</span>
                      <h2 className="font-editorial mt-2.5 text-2xl font-extrabold text-[#0F172A]">
                        Josiyar.in — The Guru of Kaliyuga (Siddhar Boghar Lineage)
                      </h2>
                    </div>
                    <a
                      href={SITE_CONFIG.officialExternalLinks.josiyar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-light-secondary !min-h-[38px] !text-xs"
                    >
                      <span>Visit Josiyar.in Official Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    As Principal Vedic Scientific Astrologer (styled <em>Senthilbalaji.P</em>) on{" "}
                    <a
                      href={SITE_CONFIG.officialExternalLinks.josiyarAbout}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0F172A] underline decoration-[#B89860]"
                    >
                      josiyar.in/about
                    </a>
                    , <strong>SenthilBalaji P</strong> integrates logical analytical structure with
                    the classical Tamil <strong>Siddhar Boghar</strong> lineage (honouring Palani
                    Murugan Navapashana wisdom) and <strong>Sukrachariyar</strong> Sanjeevi Mantra
                    insights harmonising Venus (Sukra) and Rahu influences. His private
                    consultations serve corporate leaders, families, and the global NRI Tamil
                    diaspora across <strong>Vedic Numerology</strong>,{" "}
                    <strong>Prasanna Astrology</strong>, non-demolition{" "}
                    <strong>Vasthu Shastra</strong>, <strong>Gemology</strong>, Jathagam, and
                    Muhurtham timing:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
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
              </EditorialReveal>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {EXECUTIVE_BIOGRAPHY_CHAPTERS.slice(0, 4).map((ch) => (
              <div key={ch.id} className="coral-card p-6 sm:p-7">
                <span className="font-mono-tabular text-xs font-bold text-[#8A6D3B]">
                  CHAPTER {ch.number}
                </span>
                <h3 className="font-editorial mt-1.5 text-xl font-bold text-[#0F172A]">
                  {ch.title}
                </h3>
                <p className="mt-1 text-xs font-medium italic text-[#64748B]">{ch.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{ch.paragraphs[0]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 · VERIFIED CAREER CHRONOLOGY
          ========================================================= */}
      <section id="milestones" className="border-y border-[#E2E8F0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="02 · Chronology"
            title="Career Progression &amp; Verified Milestones"
            subtitle="Filter documented milestones from IIT Madras Naval Architecture coursework and RV Sindhu Sadhana to CRM Business Solution (2017) and Scavex Ventures (2020)."
          />
          <div className="mt-8">
            <InteractiveMilestoneTimeline />
          </div>
        </div>
      </section>

      {/* =========================================================
          04 · SCAVEX VENTURES — 26 DIVISIONS & 11 GOVERNANCE PILLARS
          ========================================================= */}
      <section id="scavex" className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="03 · Scavex Ventures (26 Divisions)"
            title={SCAVEX_SUMMARY.legalName}
            subtitle="Incorporated December 16, 2020 under ROC Coimbatore (CIN: U24290TZ2020PTC035201) — following CRM Business Solution & Traders (2017) across Politics, Cinema, Cricket, and Business."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="coral-card p-7">
                <div className="flex items-center gap-4 border-b border-[#F1F5F9] pb-5">
                  <Image
                    src="/images/scavex-emblem.jpg"
                    alt="Scavex Ventures India Private Limited corporate emblem — founded by P. SenthilBalaji"
                    title="Scavex Ventures India Private Limited corporate emblem — founded by P. SenthilBalaji"
                    width={64}
                    height={64}
                    unoptimized
                    className="h-14 w-14 rounded-xl border border-[#E2E8F0] object-cover"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#15803D]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      ROC Coimbatore · Non-Government Pvt Ltd
                    </span>
                    <p className="font-editorial text-xl font-bold text-[#0F172A]">
                      Scavex Ventures
                    </p>
                  </div>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2">
                    <dt className="text-[#64748B]">CIN</dt>
                    <dd className="font-mono-tabular font-bold text-[#0F172A]">
                      {SITE_CONFIG.corporateRecord.cin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2">
                    <dt className="text-[#64748B]">Incorporated</dt>
                    <dd className="font-medium text-[#0F172A]">{SCAVEX_SUMMARY.incorporatedOn}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#F1F5F9] pb-2">
                    <dt className="text-[#64748B]">Board of Directors</dt>
                    <dd className="text-right text-xs font-medium text-[#0F172A]">
                      P. SenthilBalaji (Founder &amp; MD) · Varadaraj Sinduja (MD, DIN 08997670)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">Preceding Firm</dt>
                    <dd className="text-right text-xs font-medium text-[#475569]">
                      CRM Business Solution &amp; Traders (Est. 2017)
                    </dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-primary !w-full !text-xs"
                  >
                    <span>P. SenthilBalaji Profile on Scavex.in</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-secondary !w-full !text-xs"
                  >
                    <span>Scavex Ventures Corporate Homepage</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-3xl border border-[#E7DEC8] bg-gradient-to-br from-[#FAF7F2] via-white to-[#F3F4F6] p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <MeridianEmblem className="h-10 w-10 shrink-0" />
                  <span className="badge-pill">From Astrology to Artificial Intelligence</span>
                </div>
                <h3 className="font-editorial mt-3 text-xl font-bold text-[#0F172A]">
                  Versatile Multi-Vision Mission &amp; Enterprise Strategy
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
                  &ldquo;{SCAVEX_SUMMARY.mission}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  <strong>Vision:</strong> {SCAVEX_SUMMARY.vision}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {ASSOCIATED_INITIATIVES.map((item) => (
                  <div key={item.name} className="coral-card p-6">
                    <span className="badge-pill !text-[0.6rem]">{item.category}</span>
                    <h3 className="font-editorial mt-2.5 text-lg font-bold text-[#0F172A]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                    {item.disclaimer && (
                      <p className="mt-2 border-l-2 border-[#B89860] pl-2.5 text-[11px] text-[#64748B]">
                        {item.disclaimer}
                      </p>
                    )}
                    <div className="mt-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-xs"
                      >
                        <span>{item.urlLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3-Tier Architecture + 11 MOA Pillars */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <OrgArchitectureDiagram />
            </div>
            <div className="coral-card p-7 lg:col-span-6">
              <span className="badge-pill">Sections 27 – 37 · Corporate Governance</span>
              <h3 className="font-editorial mt-3 text-2xl font-bold text-[#0F172A]">
                {SCAVEX_SUMMARY.governancePillarsCount} Statutory MOA Pillars (
                {SCAVEX_SUMMARY.governanceTopicsCount} Topics)
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Documented Memorandum of Association capabilities separating statutory treasury, IP,
                international alliances, and employee welfare from commercial divisions:
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {SCAVEX_GOVERNANCE_PILLARS.map((g) => (
                  <div
                    key={g.section}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] px-3.5 py-2.5"
                  >
                    <span className="font-mono-tabular text-[0.62rem] font-bold text-[#8A6D3B]">
                      SEC. {g.section} · {g.topicsCount} TOPICS
                    </span>
                    <p className="text-xs font-bold text-[#0F172A]">{g.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 26 Commercial Divisions Explorer */}
          <div className="mt-14">
            <h3 className="font-editorial text-2xl font-extrabold text-[#0F172A]">
              All 26 Commercial Business Divisions ({SCAVEX_SUMMARY.servicesCount} Services)
            </h3>
            <p className="mt-1.5 mb-6 text-sm text-[#475569]">
              Filter Scavex Ventures divisions spanning Maritime &amp; Shipbuilding, Corporate
              Management, Political &amp; Govt Liaison, Film &amp; Entertainment, Sports, Agri-Tech,
              and Josiyar.in.
            </p>
            <InteractiveDivisionsDirectory />
          </div>
        </div>
      </section>

      {/* =========================================================
          05 · LEADERSHIP PHILOSOPHY & OPERATING PRINCIPLES
          ========================================================= */}
      <section id="leadership" className="border-y border-[#E2E8F0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="04 · Leadership"
            title="Leadership Philosophy &amp; Operating Principles"
            subtitle="How naval architectural verification and disciplined Vedic advisory guide P. SenthilBalaji's executive stewardship."
          />

          <div className="mt-10">
            <HomePerspectivesExplorer />
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Integrity in Public Identity", d: "Factual clarity distinguishing P. SenthilBalaji from unrelated public figures." },
              { n: "02", t: "Statutory Accountability", d: "Clean separation across commercial units, MOA treasury, and social welfare." },
              { n: "03", t: "Engineering Verification", d: "Applying naval classification discipline to commercial execution." },
              { n: "04", t: "Ethical Counsel", d: "Confidential business, family, and Vasthu guidance built on long-term trust." },
            ].map((item) => (
              <div key={item.n} className="rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-5">
                <span className="font-mono-tabular text-xs font-bold text-[#8A6D3B]">{item.n}</span>
                <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#0F172A]">{item.t}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          06 · EXECUTIVE PHOTO GALLERY
          ========================================================= */}
      <section id="gallery" className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="05 · Gallery"
            title="P. SenthilBalaji Photo Gallery &amp; Corporate Identity"
            subtitle="Verified executive portraits, Scavex Ventures institutional emblems, Josiyar.in branding, and maritime/heritage visuals."
          />
          <div className="mt-10">
            <ExecutiveGalleryShowcase compact />
          </div>
        </div>
      </section>

      {/* =========================================================
          07 · VISIBLE FAQ SECTION (ALIGNED WITH FAQPAGE JSON-LD)
          ========================================================= */}
      <section id="faq" className="border-t border-[#E2E8F0] bg-[#F9FAFB] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="06 · Entity Disambiguation FAQ"
            title="Frequently Asked Questions About P. SenthilBalaji"
            subtitle="Clear answers for searchers looking up P. SenthilBalaji, SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, Scavex Ventures, or josiyar.in."
          />

          <div className="mt-8 space-y-4">
            {ENTITY_FAQ_ITEMS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 2}
                className="coral-card group p-6 sm:p-7"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-editorial text-lg font-bold text-[#0F172A] sm:text-xl">
                  <span className="flex items-center gap-3">
                    <HelpCircle
                      className="h-5 w-5 shrink-0 text-[#8A6D3B]"
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 border-t border-[#F1F5F9] pt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          08 · MEDIA BIO KIT & EXECUTIVE CONTACT DESK
          ========================================================= */}
      <section id="contact" className="border-t border-[#E2E8F0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="07 · Media & Contact"
            title="Press Biographies &amp; Official Contact Desk"
            subtitle="Copy fact-checked biographies for P. SenthilBalaji or reach Scavex Ventures India Private Limited directly in Udumalpet, Tamil Nadu."
          />

          <div className="mt-10">
            <PressBioCopyKit />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="coral-card p-8">
                <span className="badge-pill">Official Communication Channels</span>
                <h3 className="font-editorial mt-3 text-2xl font-bold text-[#0F172A]">
                  {SITE_CONFIG.verifiedContact.corporateName}
                </h3>
                <ul className="mt-6 space-y-5 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D3B]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0F172A]">Registered Corporate Office</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                        {SITE_CONFIG.verifiedContact.registeredOffice}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D3B]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0F172A]">Direct Phone &amp; WhatsApp Desk</p>
                      <a
                        href={SITE_CONFIG.verifiedContact.phoneHref}
                        className="mt-0.5 inline-block text-sm font-semibold text-[#0F172A] hover:text-[#8A6D3B] hover:underline"
                      >
                        {SITE_CONFIG.verifiedContact.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D3B]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0F172A]">Verified Corporate Emails</p>
                      <p className="mt-0.5 text-sm">
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                          className="font-semibold text-[#0F172A] hover:text-[#8A6D3B] hover:underline"
                        >
                          {SITE_CONFIG.verifiedContact.primaryEmail}
                        </a>{" "}
                        ·{" "}
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.supportEmail}`}
                          className="font-semibold text-[#0F172A] hover:text-[#8A6D3B] hover:underline"
                        >
                          {SITE_CONFIG.verifiedContact.supportEmail}
                        </a>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6D3B]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0F172A]">Business Hours</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {SITE_CONFIG.verifiedContact.businessHours}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-5 text-xs leading-relaxed text-[#475569]">
                Verified Reference Portal: Access standalone thematic dossiers via the footer
                directory below, or visit{" "}
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F172A] underline"
                >
                  scavex.in/founder
                </a>{" "}
                and{" "}
                <a
                  href={SITE_CONFIG.officialExternalLinks.josiyar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F172A] underline"
                >
                  josiyar.in
                </a>
                .
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExecutiveContactForm />
            </div>
          </div>

          <div className="mt-14">
            <WikiInfobox />
            <RelatedDossiers currentSlug="/" />
          </div>
        </div>
      </section>
    </>
  );
}
