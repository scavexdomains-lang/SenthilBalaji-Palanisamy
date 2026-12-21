"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PRESS_BIOS } from "@/content/biography";

export function PressBioCopyKit() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2500);
    } catch {
      setCopiedKey(null);
    }
  };

  const bios = [
    {
      key: "short50",
      label: "Short Executive Bio (Approx. 50 Words)",
      usage: "Recommended for speaker introductions, event programmes, and concise editorial citations.",
      text: PRESS_BIOS.short50,
    },
    {
      key: "standard120",
      label: "Standard Official Bio (Approx. 120 Words)",
      usage: "Recommended for corporate profiles, institutional directories, and media reference notes.",
      text: PRESS_BIOS.standard120,
    },
  ];

  return (
    <div className="space-y-6">
      <div aria-live="polite" className="visually-hidden">
        {copiedKey ? "Biography text copied to clipboard." : ""}
      </div>

      {bios.map((item) => {
        const isCopied = copiedKey === item.key;
        return (
          <div
            key={item.key}
            className="rounded-xl border border-[#d8d2c5] bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#efeae0] pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#111418]">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs text-[#555e6b]">{item.usage}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(item.key, item.text)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#121519] bg-[#121519] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1c2026]"
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
                    <span>Copy Biography</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#2e343d]">
              {item.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}
