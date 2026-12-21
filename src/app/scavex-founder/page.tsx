import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutivePortrait,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import { InteractiveMilestoneTimeline } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/scavex-founder");

export default function ScavexFounderPage() {
  return (
    <>
      <StructuredData slug="/scavex-founder" />

      <section className="border-b border-[#E7E3DB] bg-[#F0EEE8] pt-10 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs slug="/scavex-founder" />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
                  03 · Primary Founder Identity
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-medium tracking-tight text-[#172B45] sm:text-6xl">
                  Senthilbalaji P. — Founder of Scavex
                </h1>
                <RuleReveal className="mt-6 w-24" />
                <p className="mt-6 text-lg leading-relaxed text-[#202329]">
                  On December 16, 2020, Senthilbalaji P. incorporated{" "}
                  <strong>Scavex Ventures India Private Limited</strong> in Udumalpet, Tamil Nadu—
                  architecting a Versatile Multi-Vision corporate institution rooted in engineering
                  precision and traditional advisory discipline.
                </p>
                <div className="mt-8 flex flex-wrap gap-5">
                  <Link
                    href="/story-behind-scavex"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    <span>The Story Behind Scavex</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm"
                  >
                    <span>Official Scavex.in Founder Page</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </HeroStagger>
            </div>

            <div className="mx-auto w-full max-w-[380px] lg:col-span-5">
              <ExecutivePortrait
                priority
                caption="Founder of Scavex · Est. Dec 16, 2020"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founding Narrative Ruled Layout */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Founding Purpose & Organisational Direction"
            title="Why Scavex Was Established"
          />

          <div className="mt-10 grid gap-10 border-b border-[#E7E3DB] pb-14 lg:grid-cols-3">
            {[
              {
                num: "01",
                heading: "Unified Multi-Vision Architecture",
                body: "Having observed how emerging businesses navigate fragmented specialists for technical engineering, trade, compliance, and traditional counsel, Senthilbalaji P. incorporated Scavex to house 26 structured commercial verticals under one governed corporate entity.",
              },
              {
                num: "02",
                heading: "Economic Participation & Empowerment",
                body: "Scavex's founding mission aims to empower individuals, entrepreneurs, and communities with expert solutions across sectors—supporting productive enterprise and contributing toward higher per capita income.",
              },
              {
                num: "03",
                heading: "Clean Separation of Mandates",
                body: "From inception, the founder separated customer-facing divisions (01–26) from statutory corporate capabilities (MOA Sections 27–37), digital brand Josiyar.in, and community initiative Scavex Uplift India Foundation.",
              },
            ].map((item) => (
              <EditorialReveal key={item.num}>
                <span className="font-mono-tabular text-xs font-bold text-[#7D6435]">
                  {item.num}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-medium text-[#172B45]">
                  {item.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#666A70]">{item.body}</p>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-16">
            <ExecutiveSectionHeader
              index="Interactive Chronology"
              title="Verified Milestones Leading to Scavex"
              subtitle="Filter documented milestones across engineering, maritime supervision, Vedic advisory, and corporate incorporation."
            />
            <div className="mt-8">
              <InteractiveMilestoneTimeline />
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-founder" />
    </>
  );
}
