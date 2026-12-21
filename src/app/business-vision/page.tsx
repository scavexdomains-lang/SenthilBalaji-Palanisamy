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
      <section className="border-b border-[#E7E3DB] bg-[#F8F7F3] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/business-vision" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
                  10 · Strategic Outlook
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Business Vision &amp; Strategy
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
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
      <section className="border-b border-[#E7E3DB] bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Strategic Separation"
            title="Distinguishing Personal Outlook from Corporate Mandate"
            subtitle="Intellectual clarity requires keeping individual executive commentary distinct from formally adopted company strategy."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <EditorialReveal>
              <div className="h-full border border-[#E7E3DB] bg-[#F8F7F3] p-8 sm:p-10">
                <div className="flex items-center gap-2.5 text-[#172B45]">
                  <Compass className="h-5 w-5 text-[#7D6435]" aria-hidden="true" />
                  <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                    Founder Perspective
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-2xl font-medium text-[#172B45]">
                  Personal Business Philosophy
                </h2>
                <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#202329]">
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
              <div className="h-full border border-[#E7E3DB] bg-white p-8 sm:p-10">
                <div className="flex items-center gap-2.5 text-[#172B45]">
                  <Layers className="h-5 w-5 text-[#172B45]" aria-hidden="true" />
                  <span className="font-mono-tabular text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                    Formally Codified Scavex Mandate
                  </span>
                </div>
                <h2 className="font-editorial mt-4 text-2xl font-medium text-[#172B45]">
                  Institutional Strategy at Scavex
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#202329]">
                  {SCAVEX_SUMMARY.vision}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#E7E3DB] pt-6">
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#172B45]">
                      {SCAVEX_SUMMARY.divisionsCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#666A70]">
                      Divisions
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#172B45]">
                      {SCAVEX_SUMMARY.servicesCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#666A70]">
                      Services
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#172B45]">
                      {SCAVEX_SUMMARY.governancePillarsCount}
                    </p>
                    <p className="font-mono-tabular text-[0.62rem] uppercase tracking-wider text-[#666A70]">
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
