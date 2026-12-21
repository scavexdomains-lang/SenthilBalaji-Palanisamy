import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import {
  Breadcrumbs,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";

export const metadata = buildPageMetadata("/professional-principles");

const PRINCIPLES = [
  {
    number: "01",
    title: "Integrity in Public Representation",
    statement:
      "Verified designations, registered corporate facts, and honest boundaries define every communication—rejecting exaggerated claims or fabricated credentials.",
  },
  {
    number: "02",
    title: "Statutory Accountability",
    statement:
      "Maintaining clean corporate records under ROC Coimbatore alongside distinct operational lines between Scavex commercial divisions and Scavex Uplift India Foundation.",
  },
  {
    number: "03",
    title: "Analytical Rigour",
    statement:
      "Applying engineering discipline—developed in mechanical design and marine vessel supervision—to risk evaluation, documentation, and client commitments.",
  },
  {
    number: "04",
    title: "Calm Advisory Discretion",
    statement:
      "Honouring client confidentiality across both corporate executive engagements and traditional Vedic astrological consultations through Josiyar.in.",
  },
  {
    number: "05",
    title: "Organisational Responsibility",
    statement:
      "Codifying employee welfare reserves, institutional contributions, and partner agreements formally inside Scavex's Memorandum of Association governance pillars.",
  },
  {
    number: "06",
    title: "Long-Term Enterprise Thinking",
    statement:
      "Building durable institutions intended to serve communities and commercial partners across decades rather than optimising for transient attention.",
  },
  {
    number: "07",
    title: "Continuous Interdisciplinary Learning",
    statement:
      "Engaging seriously with both heritage Indian knowledge systems and contemporary technology—from classical Vasthu and astrology to digital enterprise infrastructure.",
  },
];

export default function ProfessionalPrinciplesPage() {
  return (
    <>
      <StructuredData slug="/professional-principles" />

      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/professional-principles" />
          <div className="max-w-3xl">
            <HeroStagger>
              <span className="badge-pill">
                15 · Operating Ethos &amp; Standards
              </span>
              <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                Professional Principles &amp; Values
              </h1>
              <RuleReveal className="mt-6 w-28" />
              <p className="mt-6 text-lg leading-relaxed text-[#0F172A]">
                Seven foundational standards reflected across <strong>Senthilbalaji P.</strong>&apos;s
                documented engineering tenure, traditional advisory ethics, and corporate
                stewardship at Scavex Ventures India Private Limited.
              </p>
            </HeroStagger>
          </div>
        </div>
      </section>

      {/* Alternating Ruled Charter */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {PRINCIPLES.map((p, idx) => (
              <EditorialReveal key={p.number} delay={idx * 0.03}>
                <div
                  className={`grid gap-6 px-4 py-9 sm:px-8 lg:grid-cols-12 lg:items-baseline ${
                    idx % 2 === 1 ? "bg-[#F8FAFC]/70" : "bg-white"
                  }`}
                >
                  <div className="lg:col-span-2">
                    <span className="font-editorial text-4xl font-light text-[#38BDF8]">
                      {p.number}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h2 className="font-editorial text-2xl font-bold text-[#0F172A]">{p.title}</h2>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-[0.95rem] leading-relaxed text-[#0F172A]">{p.statement}</p>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-6">
            <Link href="/leadership-philosophy" className="editorial-link text-sm">
              <span>Leadership Philosophy Essays</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/scavex-owner" className="editorial-link text-sm">
              <span>Governance &amp; Verified Records</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <PageTailCrossLinks slug="/professional-principles" />
        </div>
      </section>
    </>
  );
}
