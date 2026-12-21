import { ArrowUpRight, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import { Breadcrumbs, PageTailCrossLinks, VerifiedEntityPill } from "@/components/ExecutivePrimitives";
import { ExecutiveContactForm } from "@/components/ExecutiveContactForm";

export const metadata = buildPageMetadata("/contact-senthilbalaji");

export default function ContactSenthilbalajiPage() {
  return (
    <>
      <StructuredData slug="/contact-senthilbalaji" />

      {/* Minimal Premium Contact Header */}
      <section className="border-b border-[#e3dfd6] bg-[#121519] pt-10 pb-14 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs slug="/contact-senthilbalaji" dark />
          <VerifiedEntityPill dark label="Official Corporate Communication Channel" />
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Professional Enquiries &amp; Executive Contact
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd2dc] sm:text-lg">
            Legitimate business enquiries, institutional collaborations, Scavex commercial division
            requests, and media communications are routed through the verified corporate channels of{" "}
            {SITE_CONFIG.verifiedContact.corporateName}.
          </p>
        </div>
      </section>

      {/* Two-Column Executive Concierge */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Verified Contact Channels */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#d8d2c5] bg-white p-7 shadow-xs">
                <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
                  Verified Institutional Desk
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111418]">
                  {SITE_CONFIG.verifiedContact.corporateName}
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#135d47]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#111418]">Registered Corporate Office</p>
                      <p className="mt-0.5 text-[#475569]">
                        {SITE_CONFIG.verifiedContact.registeredOffice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#135d47]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#111418]">Direct Corporate Telephone</p>
                      <a
                        href={SITE_CONFIG.verifiedContact.phoneHref}
                        className="mt-0.5 inline-block font-mono-tabular font-semibold text-[#135d47] hover:underline"
                      >
                        {SITE_CONFIG.verifiedContact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#135d47]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#111418]">Official Email Addresses</p>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                          className="font-medium text-[#135d47] hover:underline"
                        >
                          {SITE_CONFIG.verifiedContact.primaryEmail} (Business &amp; Executive Enquiries)
                        </a>
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.supportEmail}`}
                          className="font-medium text-[#135d47] hover:underline"
                        >
                          {SITE_CONFIG.verifiedContact.supportEmail} (Support &amp; Documentation)
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#135d47]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#111418]">Business Hours</p>
                      <p className="mt-0.5 text-[#475569]">
                        {SITE_CONFIG.verifiedContact.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#efeae0] pt-5">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexContact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-[#856114] hover:underline"
                  >
                    <span>Visit Scavex.in Corporate Contact Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-[#b88c2e]/30 bg-[#fbf6ea] p-5 text-xs leading-relaxed text-[#2e343d]">
                <div className="flex items-start gap-2.5">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#856114]" aria-hidden="true" />
                  <p>
                    <strong>Privacy &amp; Security Notice:</strong> Only official corporate office
                    communication channels are published here; private residential information is
                    strictly withheld. Avoid sharing sensitive banking credentials or personal
                    identity documents in initial correspondence.
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <ExecutiveContactForm />
            </div>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/contact-senthilbalaji" />
    </>
  );
}
