import Link from "next/link";
import { ArrowUpRight, ShieldCheck, FileText, Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";

export const metadata = buildPageMetadata("/scavex-owner");

export default function ScavexOwnerPage() {
  const roleComparisons = [
    {
      role: "Founder",
      meaning:
        "The individual who conceived the enterprise, structured its multi-vision mandate, and initiated incorporation on December 16, 2020.",
      verifiedStatus: "Confirmed: Senthilbalaji P. (Mr. P. SenthilBalaji) is the official Founder of Scavex Ventures India Private Limited.",
    },
    {
      role: "Chief Executive Officer / Managing Director",
      meaning:
        "The senior-most executive officer entrusted with strategic leadership, operational oversight across divisions, and corporate administration.",
      verifiedStatus:
        "Confirmed: Publicly listed on scavex.in and corporate registries as Founder & Managing Director (holding the chief executive leadership role).",
    },
    {
      role: "Board Director",
      meaning:
        "A fiduciary member of the statutory Board of Directors registered with the Ministry of Corporate Affairs (MCA) under the Companies Act, 2013.",
      verifiedStatus:
        "Confirmed: Board records list P. SenthilBalaji alongside Managing Director Varadaraj Sinduja (DIN: 08997670).",
    },
    {
      role: "Shareholder (Equity Owner)",
      meaning:
        "A legal holder of equity shares in a private limited company—a separate legal entity distinct from its individual directors or officers.",
      verifiedStatus:
        "Statutory Filing Note: A private limited company is legally owned by its shareholders per certified MCA/ROC filings; exact shareholdings are maintained in official statutory registers rather than public marketing pages.",
    },
  ];

  return (
    <>
      <StructuredData slug="/scavex-owner" />

      {/* Crisp Ivory Institutional Clarification Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/scavex-owner" />
          <VerifiedEntityPill label="Official Corporate Governance Clarification" />

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Scavex Leadership, Ownership &amp; Corporate Clarification
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Public enquiries frequently search for terms such as &ldquo;Scavex Owner&rdquo; or
            &ldquo;Owner of Scavex&rdquo;. Because Scavex operates as an incorporated private
            limited company rather than a sole proprietorship, this page clarifies Senthilbalaji
            P.&apos;s verified Founder and Managing Director (CEO) designations alongside official
            corporate registry facts.
          </p>
        </div>
      </section>

      {/* Official Corporate Registry Card */}
      <section className="bg-[#f8f7f4] py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#b88c2e]/40 bg-[#121519] p-7 text-white lg:col-span-5">
              <div className="flex items-center gap-2 text-[#d4ad4e]">
                <FileText className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase">
                  Verified Corporate Record
                </h2>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#9ca3af]">Registered Legal Name</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {SITE_CONFIG.verifiedContact.corporateName}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#9ca3af]">Corporate Identification Number (CIN)</dt>
                  <dd className="font-mono-tabular mt-0.5 font-bold text-[#d4ad4e]">
                    {SITE_CONFIG.corporateRecord.cin}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#9ca3af]">Date of Incorporation</dt>
                  <dd className="mt-0.5 text-white">
                    {SITE_CONFIG.corporateRecord.incorporationDateDisplay}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#9ca3af]">Registrar &amp; Classification</dt>
                  <dd className="mt-0.5 text-[#cbd2dc]">
                    {SITE_CONFIG.corporateRecord.roc} · {SITE_CONFIG.corporateRecord.companyClass}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9ca3af]">Board of Directors (Public Record)</dt>
                  <dd className="mt-1 space-y-1.5">
                    {SITE_CONFIG.corporateRecord.directors.map((d) => (
                      <div key={d.name} className="rounded bg-[#1c2026] px-3 py-2 text-xs">
                        <strong className="block text-white">{d.name}</strong>
                        <span className="text-[#d4ad4e]">{d.role}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-2">
                <a
                  href={SITE_CONFIG.officialExternalLinks.scavexHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#d4ad4e] px-4 py-2.5 text-xs font-bold text-[#0a0b0d] hover:bg-[#e6c66d]"
                >
                  <span>Visit Official Website: Scavex.in</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Legal Distinction Table */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7 shadow-xs">
                <div className="flex items-center gap-2 text-[#135d47]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[#111418]">
                    Distinction Between Founder, CEO, Director &amp; Shareholder
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  In Indian corporate law under the Companies Act, 2013, a private limited company
                  possesses separate legal personality. Executive leadership and equity ownership
                  carry distinct legal meanings:
                </p>

                <div className="mt-6 space-y-4">
                  {roleComparisons.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-lg border border-[#e3dfd6] bg-[#f8f7f4] p-5"
                    >
                      <h3 className="font-display text-base font-bold text-[#111418]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#555e6b]">{item.meaning}</p>
                      <p className="mt-2 border-t border-[#e3dfd6] pt-2 text-xs font-semibold text-[#135d47]">
                        {item.verifiedStatus}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#b88c2e]/30 bg-[#fbf6ea] p-4 text-xs leading-relaxed text-[#2e343d]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#856114]" aria-hidden="true" />
                  <p>
                    <strong>Accuracy Standard:</strong> This website describes Senthilbalaji P.
                    strictly by his verified designations—Founder, Managing Director, and Chief
                    Executive Officer of Scavex Ventures India Private Limited—without making
                    unverified private shareholding claims. Parties requiring statutory equity
                    particulars should consult certified Ministry of Corporate Affairs (MCA)
                    filings.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/scavex-company-association"
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#121519] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Official Company Association Registry
                </Link>
                <Link
                  href="/contact-senthilbalaji"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#121519]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111418]"
                >
                  Corporate Verification Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/scavex-owner" />
    </>
  );
}
