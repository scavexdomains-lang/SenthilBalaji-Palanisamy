"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG } from "@/content/site-config";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#b88c2e]/30 bg-[#0a0b0d] text-[#d5d9e0]">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top Executive Summary Bar */}
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.18em] uppercase text-[#d4ad4e]">
              Official Digital Identity
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#d4ad4e]">
              {SITE_CONFIG.officialCorporateTitle}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
              {SITE_CONFIG.tagline} — {SITE_CONFIG.supportingStatement}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-white/10 bg-[#121519] p-5 lg:col-span-5">
            <div className="flex items-start gap-3 text-xs leading-relaxed text-[#cbd2dc]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4ad4e]" aria-hidden="true" />
              <span>
                <strong className="block text-white">Registered Corporate Office</strong>
                {SITE_CONFIG.verifiedContact.registeredOffice}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
              <a
                href={SITE_CONFIG.verifiedContact.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#e5e7eb] hover:text-[#d4ad4e]"
              >
                <Phone className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                <span>{SITE_CONFIG.verifiedContact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                className="inline-flex items-center gap-1.5 text-[#e5e7eb] hover:text-[#d4ad4e]"
              >
                <Mail className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                <span>{SITE_CONFIG.verifiedContact.primaryEmail}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Complete 20-Page Grouped Directory */}
        <nav aria-label="Footer Directory" className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-[#d4ad4e]">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-[0.84rem] text-[#cbd2dc] transition-colors hover:text-white"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Verification & Back-to-Top */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-8 text-xs text-[#9ca3af] md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Official Executive Portfolio. Associated Corporate Entity:{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#e5e7eb] underline decoration-[#d4ad4e]/50 underline-offset-4 hover:text-[#d4ad4e]"
              >
                {SITE_CONFIG.verifiedContact.corporateName}
              </a>{" "}
              (CIN: <span className="font-mono-tabular text-[#cbd2dc]">{SITE_CONFIG.corporateRecord.cin}</span>).
            </p>
            <p className="text-[0.76rem] text-[#838b96]">
              Official External Properties:{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#cbd2dc] hover:text-[#d4ad4e]"
              >
                scavex.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#cbd2dc] hover:text-[#d4ad4e]"
              >
                scavex.in/founder <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.josiyar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#cbd2dc] hover:text-[#d4ad4e]"
              >
                josiyar.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-md border border-white/15 bg-[#121519] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#d4ad4e] hover:text-[#d4ad4e] md:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
