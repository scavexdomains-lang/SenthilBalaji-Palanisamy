import React from "react";

export function MeridianEmblem({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <circle cx="40" cy="40" r="34" stroke="#0066FF" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="24" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M40 6V74M6 40H74" stroke="#E2E8F0" strokeWidth="1" />
      <path d="M40 16L46 40L40 64L34 40L40 16Z" stroke="#0066FF" strokeWidth="1.4" fill="#EFF6FF" />
      <circle cx="40" cy="40" r="4" fill="#0066FF" />
    </svg>
  );
}

export function ArchitecturalDivider() {
  return (
    <div aria-hidden="true" className="my-10 flex items-center gap-4">
      <div className="h-px flex-1 bg-[#E2E8F0]" />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="12"
          y="2"
          width="14"
          height="14"
          rx="3"
          transform="rotate(45 12 2)"
          stroke="#38BDF8"
          strokeWidth="1.4"
        />
        <circle cx="12" cy="12" r="2.5" fill="#0066FF" />
      </svg>
      <div className="h-px flex-1 bg-[#E2E8F0]" />
    </div>
  );
}

export function OrgArchitectureDiagram() {
  return (
    <figure className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] sm:p-8">
      <svg
        role="img"
        aria-label="Three-tier institutional architecture of Scavex Ventures India Private Limited separating commercial divisions, statutory governance, and social outreach"
        viewBox="0 0 820 300"
        className="h-auto w-full"
      >
        <rect x="1" y="1" width="818" height="298" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
        {/* Top Executive Mandate */}
        <rect x="230" y="24" width="360" height="60" rx="12" fill="#0066FF" />
        <text x="410" y="47" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontWeight="700" letterSpacing="2">
          EXECUTIVE STEWARDSHIP
        </text>
        <text x="410" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">
          Senthilbalaji P. — Founder &amp; CEO
        </text>

        {/* Connector Lines */}
        <path
          d="M410 84V120M145 120H675M145 120V148M410 120V148M675 120V148"
          stroke="#38BDF8"
          strokeWidth="1.8"
          fill="none"
        />

        {/* Tier 1 */}
        <rect x="30" y="148" width="230" height="122" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
        <text x="48" y="176" fill="#0066FF" fontSize="10" fontWeight="700" letterSpacing="1.5">
          TIER 01 · COMMERCIAL
        </text>
        <text x="48" y="198" fill="#0F172A" fontSize="15" fontWeight="700">
          26 Business Divisions
        </text>
        <text x="48" y="220" fill="#475569" fontSize="11.5">
          116 subcategories &amp; 313 services
        </text>
        <text x="48" y="238" fill="#64748B" fontSize="11.5">
          Includes Josiyar.in digital brand
        </text>

        {/* Tier 2 */}
        <rect x="295" y="148" width="230" height="122" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
        <text x="313" y="176" fill="#0066FF" fontSize="10" fontWeight="700" letterSpacing="1.5">
          TIER 02 · GOVERNANCE
        </text>
        <text x="313" y="198" fill="#0F172A" fontSize="15" fontWeight="700">
          11 MOA Pillars (27–37)
        </text>
        <text x="313" y="220" fill="#475569" fontSize="11.5">
          84 statutory governance topics
        </text>
        <text x="313" y="238" fill="#64748B" fontSize="11.5">
          Board, IP, treasury &amp; compliance
        </text>

        {/* Tier 3 */}
        <rect x="560" y="148" width="230" height="122" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.4" />
        <text x="578" y="176" fill="#0284C7" fontSize="10" fontWeight="700" letterSpacing="1.5">
          TIER 03 · SOCIAL OUTREACH
        </text>
        <text x="578" y="198" fill="#0F172A" fontSize="15" fontWeight="700">
          Uplift India Foundation
        </text>
        <text x="578" y="220" fill="#475569" fontSize="11.5">
          Entrepreneurship &amp; scheme awareness
        </text>
        <text x="578" y="238" fill="#64748B" fontSize="11.5">
          Non-governmental community unit
        </text>
      </svg>
      <figcaption className="mt-4 text-xs text-[#64748B]">
        Fig. 01 — Structural separation of commercial operations, statutory MOA governance, and community outreach at Scavex Ventures India Private Limited.
      </figcaption>
    </figure>
  );
}

export function SystemsSchematicGraphic() {
  return (
    <figure className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] sm:p-8">
      <svg
        role="img"
        aria-label="Schematic showing how mechanical engineering systems discipline informs commercial processes and digital service delivery"
        viewBox="0 0 760 210"
        className="h-auto w-full"
      >
        <rect x="1" y="1" width="758" height="208" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="28" y="50" width="196" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.3" />
        <text x="44" y="82" fill="#0066FF" fontSize="10" fontWeight="700">01 · ENGINEERING BASE</text>
        <text x="44" y="106" fill="#0F172A" fontSize="14" fontWeight="700">Naval &amp; Mechanical</text>
        <text x="44" y="128" fill="#64748B" fontSize="11">Specifications &amp; tolerances</text>

        <path d="M224 105H282" stroke="#38BDF8" strokeWidth="2" />

        <rect x="282" y="50" width="196" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.3" />
        <text x="298" y="82" fill="#0066FF" fontSize="10" fontWeight="700">02 · PROCESS ARCHITECTURE</text>
        <text x="298" y="106" fill="#0F172A" fontSize="14" fontWeight="700">Structured Mandates</text>
        <text x="298" y="128" fill="#64748B" fontSize="11">Clear divisional routing</text>

        <path d="M478 105H536" stroke="#38BDF8" strokeWidth="2" />

        <rect x="536" y="50" width="196" height="110" rx="10" fill="#0066FF" />
        <text x="552" y="82" fill="#DBEAFE" fontSize="10" fontWeight="700">03 · DIGITAL DELIVERY</text>
        <text x="552" y="106" fill="#FFFFFF" fontSize="14" fontWeight="700">Modern Execution</text>
        <text x="552" y="128" fill="#E0F2FE" fontSize="11">Josiyar.in &amp; AI workflows</text>
      </svg>
      <figcaption className="mt-3 text-xs text-[#64748B]">
        Fig. 02 — Translation of engineering verification discipline into modern digital platforms and enterprise advisory workflows.
      </figcaption>
    </figure>
  );
}
