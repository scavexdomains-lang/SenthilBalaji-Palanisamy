"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG } from "@/content/site-config";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#172B45] bg-[#F0EEE8] text-[#202329]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
        {/* Institutional Signature */}
        <div className="grid gap-8 border-b border-[#D4CEC2] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
              Official Executive Digital Identity
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl">
              {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#202329]">
              {SITE_CONFIG.officialCorporateTitle}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#666A70]">
              {SITE_CONFIG.tagline} — {SITE_CONFIG.supportingStatement}
            </p>
          </div>

          <div className="border border-[#E7E3DB] bg-white p-6 lg:col-span-5">
            <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#7D6435]">
              Corporate Correspondence Desk
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#202329]">
              {SITE_CONFIG.verifiedContact.registeredOffice}
            </p>
            <p className="mt-3 text-xs text-[#666A70]">
              <a
                href={SITE_CONFIG.verifiedContact.phoneHref}
                className="font-semibold text-[#172B45] hover:underline"
              >
                {SITE_CONFIG.verifiedContact.phoneDisplay}
              </a>{" "}
              ·{" "}
              <a
                href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                className="font-semibold text-[#172B45] hover:underline"
              >
                {SITE_CONFIG.verifiedContact.primaryEmail}
              </a>
            </p>
          </div>
        </div>

        {/* 5-Column Directory */}
        <nav aria-label="Footer Directory" className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.15em] uppercase text-[#7D6435]">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-[0.84rem] text-[#202329] transition-colors hover:text-[#172B45] hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Verification & Back to Top */}
        <div className="flex flex-col justify-between gap-6 border-t border-[#D4CEC2] pt-8 text-xs text-[#666A70] md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Official Personal Portfolio. Associated Corporate Entity:{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#172B45] underline decoration-[#B69A65] underline-offset-4"
              >
                {SITE_CONFIG.verifiedContact.corporateName}
              </a>{" "}
              (CIN: <span className="font-mono-tabular">{SITE_CONFIG.corporateRecord.cin}</span>).
            </p>
            <p>
              Verified Official Links:{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#172B45] hover:underline"
              >
                scavex.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#172B45] hover:underline"
              >
                scavex.in/founder <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.josiyar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#172B45] hover:underline"
              >
                josiyar.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start border border-[#172B45] bg-white px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#172B45] transition-colors hover:bg-[#172B45] hover:text-white md:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
