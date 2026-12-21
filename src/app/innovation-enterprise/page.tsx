import Link from "next/link";
import { ArrowRight, Cpu, Ship, Sprout } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { SystemsSchematicGraphic } from "@/components/ArchitecturalGraphics";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/innovation-enterprise");

const CAPABILITY_DOMAINS = [
  {
    icon: Ship,
    kicker: "Marine & Mechanical Foundation",
    title: "Engineering Systems & Classification Rigour",
    text: "Informed by academic training in Mechanical Engineering and Shipbuilding / Naval Architecture and applied ship design work at Vik-Sandvik (Wärtsilä), innovation is evaluated by operational safety, feasibility, and endurance.",
  },
  {
    icon: Cpu,
    kicker: "Digital & Distributed Systems",
    title: "AI Business Workflows & Blockchain Traceability",
    text: "Across Scavex Divisions 10 and 25, commercial technology consultancy explores applied AI workflows, enterprise process automation, e-commerce infrastructure, and distributed ledger traceability without speculative claims.",
  },
  {
    icon: Sprout,
    kicker: "Real-Economy Application",
    title: "Agri-Tech, Recycling & Regional Commerce",
    text: "Enterprise development connects digital intelligence to tangible sectors—organic agriculture inputs, circular waste recovery, food commerce, and industrial sourcing.",
  },
];

export default function InnovationEnterprisePage() {
  return (
    <>
      <StructuredData slug="/innovation-enterprise" />

      <section className="border-b border-[#E7E3DB] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/innovation-enterprise" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#7D6435]">
                  14 · Applied Technology &amp; Development
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Innovation &amp; Enterprise Development
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
                  How <strong>Senthilbalaji P.</strong> approaches technological modernisation,
                  interdisciplinary system design, and structured enterprise development across{" "}
                  <strong>Scavex</strong>—anchored in engineering realism.
                </p>
                <p className="mt-4 border-l-2 border-[#B69A65] pl-4 text-xs leading-relaxed text-[#666A70]">
                  Factual Note: This page documents philosophy and published divisional consultancy
                  areas. No unverified patents, proprietary software claims, or undisclosed R&amp;D
                  breakthroughs are asserted.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-5">
              <SystemsSchematicGraphic />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F3] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Modern Practice Areas"
            title="Connecting Analytical Engineering with Digital Commerce"
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {CAPABILITY_DOMAINS.map((item, i) => {
              const Icon = item.icon;
              return (
                <EditorialReveal key={item.title} delay={i * 0.06}>
                  <div className="h-full border border-[#E7E3DB] bg-white p-8">
                    <Icon className="h-6 w-6 text-[#172B45]" aria-hidden="true" />
                    <p className="mt-5 font-mono-tabular text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#7D6435]">
                      {item.kicker}
                    </p>
                    <h2 className="font-editorial mt-2 text-2xl font-medium text-[#172B45]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#202329]">{item.text}</p>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-6 border-t border-[#E7E3DB] pt-8">
            <Link href="/business-vision" className="editorial-link text-sm">
              <span>Business Vision &amp; Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/scavex-business-activities" className="editorial-link text-sm">
              <span>Browse All 26 Scavex Divisions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <PageTailCrossLinks slug="/innovation-enterprise" />
        </div>
      </section>
    </>
  );
}
