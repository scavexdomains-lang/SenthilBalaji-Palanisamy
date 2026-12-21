"use client";

import React, { useId, useRef, useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";

const ENQUIRY_TYPES = [
  "Corporate & Institutional Collaboration",
  "Scavex Commercial Divisions Enquiry",
  "Media & Press Reference Request",
  "Executive Speaking / Advisory Invitation",
  "Governance & Official Verification",
] as const;

export function ExecutiveContactForm() {
  const formHeadingId = useId();
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: string, value: string): string => {
    if (field === "name" && value.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Please enter a valid professional email address.";
    }
    if (field === "message" && value.trim().length < 15) {
      return "Please provide a brief outline of your enquiry (at least 15 characters).";
    }
    return "";
  };

  const handleBlur = (field: string, value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const handleChangeClear = (field: string, value: string, setter: (v: string) => void) => {
    setter(value);
    if (errors[field] && !validateField(field, value)) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Spam trap

    const nextErrors: Record<string, string> = {};
    const nameErr = validateField("name", name);
    const emailErr = validateField("email", email);
    const msgErr = validateField("message", message);
    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (msgErr) nextErrors.message = msgErr;

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    const subject = `[Executive Enquiry] ${enquiryType} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Organisation: ${organisation.trim() || "Not specified"}`,
      `Reply Email: ${email.trim()}`,
      `Category: ${enquiryType}`,
      "",
      message.trim(),
    ].join("\n");

    const mailtoUrl = `mailto:${SITE_CONFIG.verifiedContact.primaryEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedSummary(mailtoUrl);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={formHeadingId}
      className="rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-[#efeae0] pb-4">
        <h2 id={formHeadingId} className="font-display text-xl font-bold text-[#111418]">
          Direct Professional Enquiry Brief
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#555e6b]">
          Prepare structured correspondence routed directly to the official Scavex executive desk (
          <span className="font-medium text-[#111418]">{SITE_CONFIG.verifiedContact.primaryEmail}</span>
          ). Please do not include sensitive financial or personal credentials.
        </p>
      </div>

      {/* Accessible Honeypot */}
      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="company-website-hp">Leave this field empty</label>
        <input
          id="company-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#111418]">
            Full Name <span aria-hidden="true" className="text-[#856114]">*</span>
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => handleChangeClear("name", e.target.value, setName)}
            onBlur={(e) => handleBlur("name", e.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "contact-name-err" : undefined}
            className="exec-field min-h-[48px] w-full rounded-md border border-[#767676]/60 bg-[#f8f7f4] px-3.5 py-2.5 text-base text-[#111418]"
          />
          {errors.name && (
            <p id="contact-name-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-org" className="mb-1.5 block text-sm font-semibold text-[#111418]">
              Organisation / Publication
            </label>
            <input
              id="contact-org"
              name="organization"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              className="min-h-[48px] w-full rounded-md border border-[#767676]/60 bg-[#f8f7f4] px-3.5 py-2.5 text-base text-[#111418]"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#111418]">
              Professional Email <span aria-hidden="true" className="text-[#856114]">*</span>
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={email}
              onChange={(e) => handleChangeClear("email", e.target.value, setEmail)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "contact-email-err" : undefined}
              className="exec-field min-h-[48px] w-full rounded-md border border-[#767676]/60 bg-[#f8f7f4] px-3.5 py-2.5 text-base text-[#111418]"
            />
            {errors.email && (
              <p id="contact-email-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-category" className="mb-1.5 block text-sm font-semibold text-[#111418]">
            Enquiry Classification
          </label>
          <select
            id="contact-category"
            name="enquiryType"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="min-h-[48px] w-full rounded-md border border-[#767676]/60 bg-[#f8f7f4] px-3.5 py-2.5 text-base text-[#111418]"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#111418]">
            Executive Brief / Message <span aria-hidden="true" className="text-[#856114]">*</span>
          </label>
          <p id="contact-message-help" className="mb-1.5 text-xs text-[#555e6b]">
            Outline your objective, institutional context, and preferred response channel.
          </p>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => handleChangeClear("message", e.target.value, setMessage)}
            onBlur={(e) => handleBlur("message", e.target.value)}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={
              errors.message
                ? "contact-message-help contact-message-err"
                : "contact-message-help"
            }
            className="exec-field w-full rounded-md border border-[#767676]/60 bg-[#f8f7f4] px-3.5 py-2.5 text-base text-[#111418]"
          />
          {errors.message && (
            <p id="contact-message-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#121519] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1c2026] sm:w-auto"
          >
            <Send className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
            <span>Prepare Official Dispatch</span>
          </button>
        </div>

        <div role="status" aria-live="polite">
          {submittedSummary && (
            <div className="mt-4 rounded-lg border border-[#135d47]/40 bg-[#eef5f2] p-4 text-sm text-[#111418]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#135d47]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Enquiry Brief Prepared</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#2e343d]">
                    Your correspondence is formatted for direct transmission to{" "}
                    <strong>{SITE_CONFIG.verifiedContact.primaryEmail}</strong>. Click below to open it in your default mail client or copy our direct address.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={submittedSummary}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#135d47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0d4534]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Mail Client</span>
                    </a>
                    <a
                      href={SITE_CONFIG.officialExternalLinks.scavexContact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center rounded-md border border-[#135d47]/40 bg-white px-4 py-2 text-xs font-semibold text-[#135d47]"
                    >
                      Scavex.in Contact Desk
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
