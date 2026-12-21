import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { Breadcrumbs, PageTailCrossLinks } from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/leadership-philosophy");

const AXIOMS = [
  {
    num: "01",
    title: "Engineering Rigour Before Execution",
    thesis:
      "Sound enterprises behave like seaworthy vessels: structural integrity precedes scale.",
    body: "Trained in Mechanical Engineering and Naval Architecture, Senthilbalaji P. treats business development as an exercise in load-bearing design. Initiatives are assessed for technical feasibility, statutory clarity, and operational endurance before public commitments are made.",
  },
  {
    num: "02",
    title: "Calm Judgement & Advisory Clarity",
    thesis:
      "Leadership requires composure when navigating ambiguity across diverse domains.",
    body: "Years of practising Vedic astrology and counselling individuals through consequential choices reinforced a core leadership habit: listen carefully, separate emotion from facts, and articulate options with calm, unhurried clarity.",
  },
  {
    num: "03",
    title: "Clear Mandates & Divisional Accountability",
    thesis:
      "Complexity scales only when boundaries of responsibility remain explicit.",
    body: "In a multi-vision company spanning 26 commercial sectors and 11 statutory governance pillars, blurring roles breeds confusion. Scavex's organisational model keeps customer services, corporate treasury/governance, and social welfare initiatives cleanly separated.",
  },
  {
    num: "04",
    title: "Empowering Specialist Teams",
    thesis:
      "No single executive possesses domain mastery across every industry.",
    body: "Leadership at Scavex centres on assembling structured frameworks within which engineers, legal advisors, creative producers, technologists, and traditional scholars can deliver disciplined work under clear ethical guardrails.",
  },
  {
    num: "05",
    title: "Long-Horizon Institutional Thinking",
    thesis:
      "Enduring reputation compounds slowly and is protected by conservative promises.",
    body: "Rather than chasing short-lived publicity or inflated projections, decisions are weighed against multi-year organisational credibility—ensuring commitments to clients, regulators, and communities remain realistic and verifiable.",
  },
  {
    num: "06",
    title: "Respect for Heritage Alongside Modern Systems",
    thesis:
      "Cultural wisdom and analytical technology are complementary, not opposing.",
    body: "Guiding both industrial consulting and Josiyar.in demonstrates a practical synthesis: preserving classical knowledge traditions with authenticity while adopting modern digital infrastructure, structured processes, and transparent billing.",
  },
  {
    num: "07",
    title: "Statutory & Ethical Discipline",
    thesis:
      "Institutional trust rests upon lawful conduct and transparent disclosure.",
    body: "From clearly stating that Scavex Uplift India Foundation is not a government agency to maintaining strict corporate boundaries under ROC registration, ethical clarity is treated as a foundational executive duty.",
  },
];

export default function LeadershipPhilosophyPage() {
  return (
    <>
      <StructuredData slug="/leadership-philosophy" />

      {/* Minimalist Editorial Essay Header */}
      <section className="border-b border-[#e3dfd6] bg-[#121519] pt-10 pb-16 text-white">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/leadership-philosophy" dark />
          <p className="font-mono-tabular text-xs font-bold tracking-[0.18em] uppercase text-[#d4ad4e]">
            Executive Thought Leadership
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Leadership Philosophy
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#cbd2dc]">
            Reflections and operating axioms guiding Senthilbalaji P.&apos;s approach to
            organisational responsibility, decision-making, team development, and institutional
            accountability.
          </p>
        </div>
      </section>

      {/* Long-Form Executive Essay & Numbered Axioms */}
      <article className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#d8d2c5] bg-white p-8 sm:p-10">
            <p className="font-editorial text-xl leading-relaxed text-[#111418]">
              <span className="float-left mr-3 font-display text-5xl font-extrabold leading-none text-[#856114]">
                L
              </span>
              eadership across multiple industries is often mistaken for constant motion. In
              practice, durable enterprise building depends on structural stillness—the discipline
              to define clear boundaries, verify assumptions before acting, and build systems that
              outlast individual improvisation.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Across maritime engineering, ship supervision, Vedic advisory, and corporate
              administration at Scavex Ventures India Private Limited, seven core principles govern
              how responsibilities are delegated, risks are weighed, and long-term direction is set.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            {AXIOMS.map((axiom) => (
              <section
                key={axiom.num}
                className="rounded-xl border border-[#d8d2c5] bg-white p-7 transition-colors hover:border-[#b88c2e]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-bold tracking-widest text-[#856114]">
                    AXIOM {axiom.num}
                  </span>
                  <span className="font-editorial text-sm italic text-[#135d47]">
                    {axiom.thesis}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                  {axiom.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#2e343d]">{axiom.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-between gap-4 rounded-xl border border-[#d8d2c5] bg-white p-7">
            <div>
              <h2 className="font-display text-lg font-bold text-[#111418]">
                Related Governance &amp; Values Pages
              </h2>
              <p className="mt-1 text-sm text-[#555e6b]">
                Examine how these leadership principles translate into corporate oversight and
                professional standards.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/professional-principles"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <span>Professional Principles</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
              </Link>
              <Link
                href="/corporate-leadership"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#121519]/20 px-5 py-2.5 text-xs font-semibold text-[#111418]"
              >
                Corporate Leadership
              </Link>
            </div>
          </div>
        </div>
      </article>

      <PageTailCrossLinks slug="/leadership-philosophy" />
    </>
  );
}
