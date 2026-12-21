"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Globe, Mail, Phone } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG } from "@/content/site-config";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-16 px-4 pb-6 sm:px-6">
      <div className="mx-auto max-w-[1200px] rounded-2xl border border-[#CBD5E1] bg-gradient-to-b from-[#F1F5F9] to-[#E2E8F0] p-7 text-[#0F172A] sm:p-12">
        {/* Top Executive Brand & Desk Card */}
        <div className="grid gap-8 border-b border-[#CBD5E1] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="badge-pill">Official Executive Portfolio</span>
            <h2 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-1 text-sm font-bold text-[#0066FF]">
              {SITE_CONFIG.officialCorporateTitle}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569]">
              {SITE_CONFIG.tagline} — {SITE_CONFIG.supportingStatement}
            </p>

            {/* Circular Action Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Scavex.in"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#0066FF] hover:text-[#0066FF]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                aria-label="Send email to contact@scavex.in"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#0066FF] hover:text-[#0066FF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.verifiedContact.phoneHref}
                aria-label="Call Scavex executive office"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#0066FF] hover:text-[#0066FF]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm lg:col-span-5">
            <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.12em] uppercase text-[#0066FF]">
              Corporate Correspondence Desk
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#334155]">
              {SITE_CONFIG.verifiedContact.registeredOffice}
            </p>
            <p className="mt-3 text-xs text-[#64748B]">
              <a
                href={SITE_CONFIG.verifiedContact.phoneHref}
                className="font-bold text-[#0F172A] hover:text-[#0066FF] hover:underline"
              >
                {SITE_CONFIG.verifiedContact.phoneDisplay}
              </a>{" "}
              ·{" "}
              <a
                href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                className="font-bold text-[#0066FF] hover:underline"
              >
                {SITE_CONFIG.verifiedContact.primaryEmail}
              </a>
            </p>
          </div>
        </div>

        {/* 5-Column Directory */}
        <nav aria-label="Footer Directory" className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="font-mono-tabular text-[0.7rem] font-bold tracking-[0.1em] uppercase text-[#0066FF]">
                {group.label}
              </h3>
              <ul className="mt-3.5 space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-[0.84rem] font-medium text-[#475569] transition-colors hover:text-[#0066FF]"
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
        <div className="flex flex-col justify-between gap-6 border-t border-[#CBD5E1] pt-7 text-xs text-[#475569] md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Official Personal Portfolio. Associated Corporate Entity:{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0066FF] hover:underline"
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
                className="inline-flex items-center gap-0.5 font-semibold text-[#0F172A] hover:text-[#0066FF]"
              >
                scavex.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#0F172A] hover:text-[#0066FF]"
              >
                scavex.in/founder <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              ·{" "}
              <a
                href={SITE_CONFIG.officialExternalLinks.josiyar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#0F172A] hover:text-[#0066FF]"
              >
                josiyar.in <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-light-secondary !min-h-[40px] !rounded-full !px-5 !py-2 !text-xs self-start md:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#0066FF]" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
