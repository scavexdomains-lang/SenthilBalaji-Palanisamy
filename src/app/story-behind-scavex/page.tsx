import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { VERIFIED_MILESTONES } from "@/content/biography";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { ArchitecturalDivider } from "@/components/ArchitecturalGraphics";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/story-behind-scavex");

export default function StoryBehindScavexPage() {
  return (
    <>
      <StructuredData slug="/story-behind-scavex" />

      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/story-behind-scavex" />
          <div className="max-w-3xl">
            <HeroStagger>
              <span className="badge-pill">
                08 · Institutional Chronicle
              </span>
              <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                The Story Behind Scavex
              </h1>
              <RuleReveal className="mt-6 w-28" />
              <p className="mt-6 text-lg leading-relaxed text-[#0F172A]">
                Documenting the verifiable trajectory from specialised marine vessel engineering and
                early multi-sector advisory to the incorporation of{" "}
                <strong>Scavex Ventures India Private Limited</strong> in December 2020. Every stage
                below records only confirmed institutional milestones.
              </p>
            </HeroStagger>
          </div>
        </div>
      </section>

      {/* Chapter I: Engineering & Maritime Proof */}
      <section className="bg-[#F9FAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EditorialReveal>
                <span className="badge-pill">
                  Stage I · Systems &amp; Maritime Discipline
                </span>
                <h2 className="font-editorial mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  From Naval Architecture to Institutional Systems
                </h2>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-[#0F172A]">
                  Before any corporate entity bore the Scavex name, Senthilbalaji P. trained in
                  Mechanical Engineering and specialised in Shipbuilding and Naval Architecture. His
                  tenure as Design Engineer at <strong>Vik-Sandvik Ship Design Consultant</strong>{" "}
                  (Wärtsilä) and subsequent service as Owner&apos;s Representative for the
                  Government of India&apos;s CSIR–NIO research vessel <em>RV Sindhu Sadhana</em>{" "}
                  (IMO 9608855, dedicated July 2014) forged a permanent habit of multi-disciplinary
                  coordination.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#0F172A]">
                  Designing an 80-metre oceanographic ship housing ten laboratories and Dynamic
                  Positioning demands that mechanical, structural, scientific, and regulatory streams
                  move in synchrony—an operational lesson later applied directly to Scavex.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-6">
              <div className="coral-card overflow-hidden p-3">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F3F4F6]">
                  <Image
                    src="/images/p-senthilbalaji-rv-sindhu-sadhana-maritime-engineering.jpg"
                    alt="P. SenthilBalaji marine engineering and RV Sindhu Sadhana IMO 9608855 naval architecture tenure"
                    title="P. SenthilBalaji — RV Sindhu Sadhana (IMO 9608855) & Naval Architecture"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <p className="pt-3 font-mono-tabular text-[0.68rem] uppercase tracking-[0.14em] text-[#475569]">
                  Maritime Precedent · RV Sindhu Sadhana (IMO 9608855) · 4,154 GT · Dedicated 2014
                </p>
              </div>
            </div>
          </div>

          <div className="my-16">
            <ArchitecturalDivider />
          </div>

          {/* Stage II: Cultural Advisory & 2017 Origin */}
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="coral-card overflow-hidden p-3">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#F3F4F6]">
                  <Image
                    src="/images/p-senthilbalaji-vedic-astrology-josiyar-heritage.jpg"
                    alt="Classical Siddhar Boghar Vedic astrology, Numerology and Vasthu guidance by P. SenthilBalaji at josiyar.in"
                    title="P. SenthilBalaji — Josiyar.in Vedic Scientific Astrology & Siddhar Boghar Lineage"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="pt-3 font-mono-tabular text-[0.68rem] uppercase tracking-[0.14em] text-[#475569]">
                  Vedic Stewardship &amp; 2017 Commercial Genesis · CRM Business Solution &amp; Traders
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <EditorialReveal>
                <span className="badge-pill">
                  Stage II · 2017 Formation
                </span>
                <h2 className="font-editorial mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  Bridging Traditional Knowledge &amp; Commercial Advisory
                </h2>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-[#0F172A]">
                  Alongside his engineering discipline, Senthilbalaji P. cultivated mastery in
                  classical Vedic astrology, numerology, palmistry, prashanam, and Vasthu Shastra in
                  the Siddhar Boghar lineage. In 2017, he founded{" "}
                  <strong>CRM Business Solution &amp; Traders</strong>, providing structured
                  coordination across four human-centric domains: Spirituality, Politics, Cinema,
                  and Cricket.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#0F172A]">
                  Client demand for unified reliability across both technical and advisory domains
                  made clear that a single proprietorship structure could not accommodate future
                  industrial trade, international partnerships, or technology platforms.
                </p>
              </EditorialReveal>
            </div>
          </div>

          <div className="my-16">
            <ArchitecturalDivider />
          </div>

          {/* Stage III: Incorporation & Multi-Vision Institutionalisation */}
          <div className="coral-card p-8 sm:p-12">
            <ExecutiveSectionHeader
              index="Stage III · December 16, 2020"
              title="Incorporating a Versatile Multi-Vision Private Limited Entity"
            />
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                  Statutory Formalisation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                  Scavex Ventures India Private Limited was formally incorporated under ROC
                  Coimbatore (CIN: U24290TZ2020PTC035201) with two Managing Directors:
                  P. SenthilBalaji and Varadaraj Sinduja.
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                  26-Division Architecture
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                  Organisational capabilities were codified across 26 commercial divisions, 116
                  subcategories, and 312 published service streams spanning Astrology to Artificial
                  Intelligence.
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                  Verified Timeline Index
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#0F172A]">
                  {VERIFIED_MILESTONES.slice(-3).map((m) => (
                    <li key={m.id} className="flex items-start gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#0F172A]">
                        •
                      </span>
                      <span>
                        <strong>{m.period}:</strong> {m.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <Link href="/scavex-development" className="editorial-link text-sm">
                <span>Examine Scavex Organisational Development</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PageTailCrossLinks slug="/story-behind-scavex" />
        </div>
      </section>
    </>
  );
}
