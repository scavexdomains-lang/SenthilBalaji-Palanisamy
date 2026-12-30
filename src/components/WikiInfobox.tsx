import Link from "next/link";
import { SITE_CONFIG } from "@/content/site-config";

/**
 * Wikipedia-style structured Entity Disambiguation Infobox
 * reinforcing P. SenthilBalaji's verified private-sector profile across routes.
 */
export function WikiInfobox() {
  const rows = [
    { label: "Canonical Name", value: "P. SenthilBalaji" },
    {
      label: "Also Known As",
      value:
        "SenthilBalaji Palanisamy · SenthilBalaji P · P Senthil Balaji · Senthil Balaji P · Senthilbalaji.P",
    },
    {
      label: "Occupation",
      value:
        "Founder & Managing Director (CEO), Scavex Ventures · Naval Architect · Principal Astrologer",
    },
    {
      label: "Alma Mater",
      value: "Mechanical Engineering · Naval Architecture (IIT Madras coursework)",
    },
    {
      label: "Notable Work",
      value: "Scavex Ventures (CIN U24290TZ2020PTC035201) · RV Sindhu Sadhana · Josiyar.in",
    },
    {
      label: "Headquarters",
      value: "Udumalpet, Tiruppur District, Tamil Nadu, India",
    },
    {
      label: "Disambiguation",
      value:
        "Private-sector executive and engineer; distinct from Tamil Nadu politician V. Senthil Balaji.",
    },
  ];

  return (
    <aside
      aria-label="P. SenthilBalaji Entity Fact Box"
      className="rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7DEC8] pb-3">
        <div>
          <p className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#8A6D3B]">
            Verified Entity Fact Sheet
          </p>
          <h2 className="font-editorial text-lg font-bold text-[#0F172A]">
            {SITE_CONFIG.primaryHeadingName}
          </h2>
        </div>
        <Link
          href="/senthilbalaji-profile"
          className="text-xs font-bold text-[#8A6D3B] underline decoration-[#D4BA8B] underline-offset-4 hover:text-[#0F172A]"
        >
          Full Monograph
        </Link>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div key={row.label} className="border-b border-[#E7DEC8]/60 pb-2">
            <dt className="font-mono-tabular text-[0.62rem] font-bold uppercase tracking-wider text-[#64748B]">
              {row.label}
            </dt>
            <dd className="mt-0.5 text-xs leading-relaxed font-medium text-[#0F172A]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
