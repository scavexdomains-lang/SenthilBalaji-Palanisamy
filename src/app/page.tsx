import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Ship,
  Sparkles,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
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

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  return (
    <>
      <StructuredData slug="/" />

      {/* =========================================================
          01 · CLEAN SINGLE-PAGE EXECUTIVE COVER (NO NAVBAR)
          ========================================================= */}
      <section id="cover" className="hero-light-modern py-14 sm:py-20 lg:py-24">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Subtle Top Brand Identity Pill (Non-Navigational) */}
          <HeroStagger>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB]/80 pb-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/scavex-icon.png"
                  alt="Scavex Official Icon"
                  width={34}
                  height={34}
                  priority
                  className="h-8 w-8 rounded-lg border border-[#E2E8F0] bg-white p-0.5 object-contain shadow-xs"
                />
                <div>
                  <p className="font-editorial text-sm font-extrabold text-[#0F172A]">
                    Senthilbalaji P.
                  </p>
                  <p className="font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    Official Executive Portfolio · India
                  </p>
                </div>
              </div>

              <span className="badge-pill">
                <span className="badge-dot-pulse" aria-hidden="true" />
                <span>Founder &amp; CEO · Scavex Ventures</span>
              </span>
            </div>
          </HeroStagger>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger delay={0.05}>
                <h1 className="font-editorial text-5xl font-black tracking-[-0.04em] text-[#0F172A] sm:text-6xl lg:text-[4.15rem] lg:leading-[1.04]">
                  Senthilbalaji{" "}
                  <span className="hero-light-gradient">Palanisamy</span>
                </h1>
              </HeroStagger>

              <HeroStagger delay={0.1}>
                <p className="font-editorial mt-4 text-xl font-bold tracking-tight text-[#8A6D3B] sm:text-2xl">
                  Founder &amp; Chief Executive Officer · Scavex
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] sm:text-[1.0625rem]">
                  Indian corporate leader, Mechanical Engineer &amp; Naval Architect, and
                  practising Vedic Astrologer leading{" "}
                  <strong className="text-[#0F172A]">{SCAVEX_SUMMARY.legalName}</strong> and{" "}
                  <strong className="text-[#0F172A]">Josiyar.in</strong> from Udumalpet, Tamil
                  Nadu.
                </p>
              </HeroStagger>

              {/* Smooth On-Page Anchor Actions */}
              <HeroStagger delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a href="#about" className="btn-light-primary">
                    <span>Read Executive Profile</span>
                    <ArrowDown className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </a>
                  <a href="#scavex" className="btn-light-secondary">
                    <Building2 className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>About Scavex</span>
                  </a>
                  <a href="#gallery" className="btn-light-secondary">
                    <Camera className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Gallery</span>
                  </a>
                  <a href="#contact" className="btn-light-secondary">
                    <Mail className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <span>Contact</span>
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

      {/* =========================================================
          02 · EXECUTIVE BIOGRAPHY, ENGINEERING & VEDIC ADVISORY
          ========================================================= */}
      <section id="about" className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="01 · Profile"
            title="Executive Profile &amp; Verified Heritage"
            subtitle="Analytical engineering discipline paired with classical Indian advisory stewardship."
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Verified Identity & Engineering Dossier Card */}
            <div className="lg:col-span-4">
              <div className="coral-card p-6 sm:p-7">
                <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8A6D3B]">
                  Verified Identity Ledger
                </p>
                <dl className="mt-4 divide-y divide-[#F1F5F9] text-sm">
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Official Name</dt>
                    <dd className="font-bold text-[#0F172A]">
                      Senthilbalaji P. (Senthilbalaji Palanisamy)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Corporate Designation</dt>
                    <dd className="font-semibold text-[#0F172A]">
                      Founder &amp; Managing Director / CEO
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Engineering Education</dt>
                    <dd className="text-[#334155]">
                      Mechanical Engg · Shipbuilding &amp; Naval Architecture (IIT Madras assoc.)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Maritime Design Tenure</dt>
                    <dd className="text-[#334155]">Vik-Sandvik Ship Design Consultant (Wärtsilä)</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Research Vessel Supervision</dt>
                    <dd className="text-[#334155]">
                      Owner&apos;s Rep · RV Sindhu Sadhana (IMO 9608855, CSIR–NIO Goa)
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-[#64748B]">Headquarters</dt>
                    <dd className="text-[#334155]">Udumalpet, Tirupur District, Tamil Nadu</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Narrative + Engineering Cards + Josiyar.in 19 Services */}
            <div className="space-y-6 lg:col-span-8">
              <EditorialReveal>
                <div className="coral-card p-7 sm:p-9">
                  <span className="badge-pill">Maritime &amp; Mechanical Foundation</span>
                  <h3 className="font-editorial mt-3 text-2xl font-bold text-[#0F172A]">
                    From Naval Architecture to Institutional Entrepreneurship
                  </h3>
                  <div className="mt-4 space-y-4 text-sm leading-[1.8] text-[#334155] sm:text-base">
                    <p className="editorial-dropcap">
                      Following graduation in Mechanical Engineering and specialised Shipbuilding &amp;
                      Naval Architecture training associated with IIT Madras, Senthilbalaji P.
                      served as Design Engineer at <strong>Vik-Sandvik Ship Design Consultant</strong>{" "}
                      (Wärtsilä) and as <strong>Owner&apos;s Representative</strong> for India&apos;s
                      first indigenously built, full-ocean-depth oceanographic research vessel{" "}
                      <em>RV Sindhu Sadhana</em> (IMO 9608855; 80m length, 4,154 GT, 10 scientific
                      laboratories, dedicated July 2014).
                    </p>
                    <p>
                      In 2017 he established <strong>CRM Business Solution &amp; Traders</strong>,
                      delivering advisory coordination across Spirituality, Politics, Cinema, and
                      Sports (Cricket), before incorporating{" "}
                      <strong>{SCAVEX_SUMMARY.legalName}</strong> on December 16, 2020.
                    </p>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <GraduationCap className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-bold text-[#0F172A]">Mechanical &amp; Naval</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">Analytical systems rigour</p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <Ship className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-bold text-[#0F172A]">RV Sindhu Sadhana</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">CSIR–NIO Goa (2014)</p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] p-4">
                      <Sparkles className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-bold text-[#0F172A]">Josiyar.in Steward</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">Siddhar Boghar lineage</p>
                    </div>
                  </div>
                </div>
              </EditorialReveal>

              {/* Traditional Practice & Josiyar.in */}
              <EditorialReveal delay={0.06}>
                <div className="coral-card p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="badge-pill">Vedic Astrology &amp; Cultural Guidance</span>
                      <h3 className="font-editorial mt-2.5 text-2xl font-bold text-[#0F172A]">
                        Josiyar.in Ecosystem · 19 Specialised Consultations
                      </h3>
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
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Practising in the classical lineage of Siddhar Boghar (styled{" "}
                    <em>Senthilbalaji.P</em> on Josiyar.in), providing structured horoscope reading,
                    numerology, prashanam, and Vasthu counsel across 19 domains:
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

          {/* Concise Executive Chapters 01–04 Highlight */}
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
            title="Verified Career Milestones"
            subtitle="Filter confirmed milestones across engineering training, maritime supervision, Vedic practice, and corporate formation."
          />
          <div className="mt-8">
            <InteractiveMilestoneTimeline />
          </div>
        </div>
      </section>

      {/* =========================================================
          04 · SCAVEX VENTURES INSTITUTIONAL OVERVIEW & 26 DIVISIONS
          ========================================================= */}
      <section id="scavex" className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="03 · Enterprise"
            title={SCAVEX_SUMMARY.legalName}
            subtitle="Official corporate overview, statutory ownership clarification, associated initiatives, and searchable 26 commercial divisions."
          />

          {/* Corporate Identity & Mission/Vision Spread */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="coral-card p-7">
                <div className="flex items-center gap-4 border-b border-[#F1F5F9] pb-5">
                  <Image
                    src="/images/scavex-emblem.jpg"
                    alt="Scavex official emblem"
                    width={64}
                    height={64}
                    className="h-14 w-14 rounded-xl border border-[#E2E8F0] object-cover"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#15803D]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      ROC Coimbatore Registry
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
                    <dt className="text-[#64748B]">Directors on Record</dt>
                    <dd className="text-right text-xs font-medium text-[#0F172A]">
                      P. SenthilBalaji (Founder &amp; MD) · Varadaraj Sinduja (MD, DIN 08997670)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">Ownership Note</dt>
                    <dd className="text-right text-xs text-[#475569]">
                      Equity held per statutory MCA filings; verified executive roles are Founder,
                      MD &amp; CEO.
                    </dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light-primary !w-full !text-xs"
                  >
                    <span>Visit Official Scavex.in</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-3xl border border-[#E7DEC8] bg-gradient-to-br from-[#FAF7F2] via-white to-[#F3F4F6] p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <MeridianEmblem className="h-10 w-10 shrink-0" />
                  <span className="badge-pill">Stated Mission &amp; Vision</span>
                </div>
                <p className="font-editorial mt-4 text-xl leading-snug font-bold text-[#0F172A]">
                  &ldquo;{SCAVEX_SUMMARY.mission}&rdquo;
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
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

          {/* 3-Tier Architecture + 11 MOA Pillars Snapshot */}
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
                Documented Memorandum of Association capabilities separated cleanly from commercial
                service divisions:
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
              Explore All 26 Scavex Commercial Divisions ({SCAVEX_SUMMARY.servicesCount} Services)
            </h3>
            <p className="mt-1.5 mb-6 text-sm text-[#475569]">
              Filter by industry cluster or keyword to inspect official service capabilities.
            </p>
            <InteractiveDivisionsDirectory />
          </div>
        </div>
      </section>

      {/* =========================================================
          05 · LEADERSHIP PHILOSOPHY & PROFESSIONAL PRINCIPLES
          ========================================================= */}
      <section id="leadership" className="border-y border-[#E2E8F0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="04 · Leadership"
            title="Leadership Philosophy &amp; Operating Principles"
            subtitle="Interactive executive perspectives paired with seven core institutional principles."
          />

          <div className="mt-10">
            <HomePerspectivesExplorer />
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Integrity in Public Claims", d: "Only verified facts, registered filings, and real milestones are published." },
              { n: "02", t: "Statutory Accountability", d: "Clean separation across commercial units, MOA treasury, and social welfare." },
              { n: "03", t: "Engineering Verification", d: "Applying naval classification discipline to commercial execution." },
              { n: "04", t: "Long-Horizon Stewardship", d: "Durable multi-year institutional strength over short-term hype." },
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
            title="Executive Photo Gallery &amp; Visual Identity"
            subtitle="Filter official portraits of Senthilbalaji P., Scavex Ventures institutional emblems, Josiyar.in identity, and domain heritage imagery."
          />
          <div className="mt-10">
            <ExecutiveGalleryShowcase />
          </div>
        </div>
      </section>

      {/* =========================================================
          07 · MEDIA BIO KIT & EXECUTIVE CONTACT DESK
          ========================================================= */}
      <section id="contact" className="border-t border-[#E2E8F0] bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="06 · Media & Contact"
            title="Press Biographies &amp; Official Contact Desk"
            subtitle="Copy fact-checked executive bios for press/publications or compose correspondence directly to Scavex Ventures."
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
                      <p className="font-bold text-[#0F172A]">Executive Office Line</p>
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
                      <p className="font-bold text-[#0F172A]">Verified Email</p>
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
                Note: For standalone deep-dive briefs or printed citations, use any direct section link
                in the footer below. All navigation across this site is housed cleanly in the footer.
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExecutiveContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
