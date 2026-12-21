import Link from "next/link";
import { Download, Mail, Phone, FileCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutivePortrait,
  PageTailCrossLinks,
  VerifiedEntityPill,
} from "@/components/ExecutivePrimitives";
import { PressBioCopyKit } from "@/components/PressBioCopyKit";

export const metadata = buildPageMetadata("/media-profile");

export default function MediaProfilePage() {
  return (
    <>
      <StructuredData slug="/media-profile" />

      {/* Press Kit Header */}
      <section className="border-b border-[#e3dfd6] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/media-profile" />
          <VerifiedEntityPill label="Official Press Reference & Media Desk" />
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#111418] sm:text-5xl">
            Media and Public Profile
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Verified editorial resource for journalists, conference organisers, and institutional
            directories referencing <strong className="text-[#111418]">Senthilbalaji P.</strong>{" "}
            (Mr. P. SenthilBalaji), Founder and CEO of Scavex Ventures India Private Limited.
          </p>
        </div>
      </section>

      {/* Press Kit Layout */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Official Portrait & Usage Rules */}
            <div className="space-y-6 lg:col-span-4">
              <ExecutivePortrait
                priority
                variant="framed"
                caption="Approved Official Portrait · 907 × 920 px"
              />

              <div className="rounded-xl border border-[#d8d2c5] bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#111418]">
                  Official Media Assets &amp; Attribution
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#555e6b]">
                  Media publications and event partners may use the official portrait solely for
                  factual editorial coverage, speaker introductions, and verified directory profiles.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={SITE_CONFIG.portraitPath}
                    download="Senthilbalaji-P-Official-Portrait.jpg"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#121519] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c2026]"
                  >
                    <Download className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
                    <span>Download Official Portrait (JPG)</span>
                  </a>
                  <Link
                    href="/senthilbalaji-profile"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#121519]/20 bg-[#f8f7f4] px-4 py-2 text-xs font-semibold text-[#111418]"
                  >
                    <FileCheck className="h-4 w-4 text-[#135d47]" aria-hidden="true" />
                    <span>Open Printable Executive Profile</span>
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-[#b88c2e]/40 bg-[#121519] p-6 text-white">
                <h2 className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#d4ad4e]">
                  Media &amp; Press Contact
                </h2>
                <div className="mt-4 space-y-3 text-xs">
                  <a
                    href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                    className="flex items-center gap-2 text-[#e5e7eb] hover:text-[#d4ad4e]"
                  >
                    <Mail className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
                    <span>{SITE_CONFIG.verifiedContact.primaryEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.verifiedContact.phoneHref}
                    className="flex items-center gap-2 text-[#e5e7eb] hover:text-[#d4ad4e]"
                  >
                    <Phone className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
                    <span>{SITE_CONFIG.verifiedContact.phoneDisplay}</span>
                  </a>
                  <p className="pt-1 text-[#9ca3af]">
                    {SITE_CONFIG.verifiedContact.businessHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Approved Biographies + Citation Guidelines */}
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#111418]">
                  Approved Executive Biographies
                </h2>
                <p className="mt-1 mb-5 text-sm text-[#555e6b]">
                  Copy-ready biographies verified against official company records.
                </p>
                <PressBioCopyKit />
              </div>

              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7">
                <h2 className="font-display text-xl font-bold text-[#111418]">
                  Designation &amp; Fact-Checking Reference
                </h2>
                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div className="rounded-lg bg-[#f8f7f4] p-4">
                    <dt className="text-xs font-semibold text-[#856114]">Preferred Editorial Name</dt>
                    <dd className="mt-1 font-bold text-[#111418]">
                      Senthilbalaji P. (or Mr. P. SenthilBalaji)
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#f8f7f4] p-4">
                    <dt className="text-xs font-semibold text-[#856114]">Verified Titles</dt>
                    <dd className="mt-1 font-bold text-[#111418]">
                      Founder &amp; CEO / Managing Director, Scavex Ventures India Pvt. Ltd.
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#f8f7f4] p-4 sm:col-span-2">
                    <dt className="text-xs font-semibold text-[#856114]">
                      Editorial Verification &amp; Press Archive Policy
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#475569]">
                      Verified interviews, formal press releases, and media appearances will be
                      indexed in this section only upon publication. No unverified media citations
                      or third-party endorsements are listed.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/media-profile" />
    </>
  );
}
