import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SCAVEX_SUMMARY } from "@/content/scavex-facts";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { SystemsSchematicGraphic } from "@/components/ArchitecturalGraphics";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/business-vision");

export default function BusinessVisionPage() {
  return (
    <>
      <StructuredData slug="/business-vision" />

      {/* Strategic Vision Hero + Architectural Schematic */}
      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/business-vision" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="badge-pill">
                  10 · Strategic Outlook
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Business Vision &amp; Strategy
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#0F172A]">
                  How <strong>Senthilbalaji P.</strong> conceptualises multi-sector enterprise
                  development—distinguishing personal strategic perspective from formally codified{" "}
                  <strong>Scavex</strong> corporate strategy.
                </p>
                <div className="mt-8 flex flex-wrap gap-5">
                  <Link href="/innovation-enterprise" className="editorial-link text-sm">
                    <span>Innovation &amp; Enterprise Development</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/scavex-development" className="editorial-link text-sm">
                    <span>Scavex Organisational Development</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </HeroStagger>
            </div>

            <div className="lg:col-span-5">
              <SystemsSchematicGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Distinction Table: Founder Perspective vs Corporate Strategy */}
      <section className="border-b border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Strategic Separation"
            title="Distinguishing Personal Outlook from Corporate Mandate"
            subtitle="Intellectual clarity requires keeping individual executive commentary distinct from formally adopted company strategy."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <EditorialReveal>
              <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-8 sm:p-10">
                <div className="flex items-center gap-2.5 text-[#0F172A]">
                  <Compass className="h-5 w-5 text-[#0F172A]" aria-hidden="true" />
                  <span className="badge-pill !text-[0.65rem]">
                    Founder Perspective
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-2xl font-bold text-[#0F172A]">
                  Personal Business Philosophy
                </h2>
                <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#0F172A]">
                  <li>
                    <strong>Per-Capita Empowerment:</strong> Enterprise holds social legitimacy when
                    it equips individuals, agricultural producers, and regional trades to participate
                    in structured value chains.
                  </li>
                  <li>
                    <strong>Cross-Domain Literacy:</strong> Connecting classical Indian advisory with
                    modern AI, agri-tech, and engineering removes artificial silos.
                  </li>
                  <li>
                    <strong>Measured Patience:</strong> Long-term institutional reputation outweighs
                    short-term promotional velocity.
                  </li>
                </ul>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="h-full coral-card p-8 sm:p-10">
                <div className="flex items-center gap-2.5 text-[#0F172A]">
                  <Layers className="h-5 w-5 text-[#0F172A]" aria-hidden="true" />
                  <span className="badge-pill !text-[0.65rem]">
                    Formally Codified Scavex Mandate
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-2xl font-bold text-[#0F172A]">
                  Institutional Strategy at Scavex
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#0F172A]">
                  {SCAVEX_SUMMARY.vision}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-6">
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#0F172A]">
                      {SCAVEX_SUMMARY.divisionsCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#475569]">
                      Divisions
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#0F172A]">
                      {SCAVEX_SUMMARY.servicesCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#475569]">
                      Services
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#0F172A]">
                      {SCAVEX_SUMMARY.governancePillarsCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#475569]">
                      MOA Pillars
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          <PageTailCrossLinks slug="/business-vision" />
        </div>
      </section>
    </>
  );
}
