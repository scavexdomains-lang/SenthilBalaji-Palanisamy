import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import { ExecutiveContactForm } from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/contact-senthilbalaji");

export default function ContactSenthilbalajiPage() {
  return (
    <>
      <StructuredData slug="/contact-senthilbalaji" />

      <section className="hero-light-modern pt-10 pb-14">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/contact-senthilbalaji" />
          <div className="max-w-3xl">
            <HeroStagger>
              <span className="badge-pill">
                19 · Official Executive Communication
              </span>
              <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                Contact Senthilbalaji P.
              </h1>
              <RuleReveal className="mt-6 w-28" />
              <p className="mt-6 text-lg leading-relaxed text-[#0F172A]">
                Official channels for corporate correspondence, institutional partnerships, press
                enquiries, and executive communication directed to{" "}
                <strong>Senthilbalaji P.</strong> through{" "}
                <strong>{SITE_CONFIG.verifiedContact.corporateName}</strong>.
              </p>
            </HeroStagger>
          </div>
        </div>
      </section>

      {/* Split Minimal Executive Concierge */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Office Verification Column */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-8">
                <span className="badge-pill !text-[0.65rem]">
                  Verified Office Channels
                </span>
                <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0F172A]">
                  {SITE_CONFIG.verifiedContact.corporateName}
                </h2>

                <ul className="mt-6 space-y-5 text-sm text-[#0F172A]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#0F172A]">Registered Corporate Office</p>
                      <p className="mt-1 leading-relaxed text-[#475569]">
                        {SITE_CONFIG.verifiedContact.registeredOffice}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#0F172A]">Executive Office Telephone</p>
                      <a
                        href={SITE_CONFIG.verifiedContact.phoneHref}
                        className="mt-1 inline-block text-[#0F172A] underline decoration-[#B89860] underline-offset-4"
                      >
                        {SITE_CONFIG.verifiedContact.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#0F172A]">Verified Corporate Email</p>
                      <p className="mt-1">
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}`}
                          className="underline decoration-[#B89860] underline-offset-4"
                        >
                          {SITE_CONFIG.verifiedContact.primaryEmail}
                        </a>{" "}
                        ·{" "}
                        <a
                          href={`mailto:${SITE_CONFIG.verifiedContact.supportEmail}`}
                          className="underline decoration-[#B89860] underline-offset-4"
                        >
                          {SITE_CONFIG.verifiedContact.supportEmail}
                        </a>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#0F172A]">Office Operating Hours</p>
                      <p className="mt-1 text-[#475569]">
                        {SITE_CONFIG.verifiedContact.businessHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                  <a
                    href={SITE_CONFIG.officialExternalLinks.scavexContact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-xs"
                  >
                    <span>Official Scavex.in Contact Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border-l-2 border-[#0F172A] pl-5 text-xs leading-relaxed text-[#475569]">
                Privacy &amp; Verification Policy: No private residential details are disclosed on
                this website. Commercial service bookings are routed exclusively via verified{" "}
                <strong className="text-[#0F172A]">scavex.in</strong> and{" "}
                <strong className="text-[#0F172A]">josiyar.in</strong> domains.
              </div>
            </div>

            {/* Right Interactive Executive Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="coral-card p-8 sm:p-10">
                <span className="badge-pill !text-[0.65rem]">
                  Direct Structured Enquiry Brief
                </span>
                <h2 className="font-editorial mt-2 text-3xl font-extrabold text-[#0F172A]">
                  Prepare an Official Executive Correspondence
                </h2>
                <p className="mt-2 text-sm text-[#475569]">
                  Client-side validated correspondence composer for business collaboration, corporate
                  governance, or media requests.
                </p>

                <div className="mt-8">
                  <ExecutiveContactForm />
                </div>
              </div>
            </div>
          </div>

          <PageTailCrossLinks slug="/contact-senthilbalaji" />
        </div>
      </section>
    </>
  );
}
