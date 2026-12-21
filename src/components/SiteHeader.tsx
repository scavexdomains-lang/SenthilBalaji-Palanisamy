"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Compass } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG, TOP_NAV_LINKS } from "@/content/site-config";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const megaMenuId = useId();
  const drawerId = useId();

  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const megaRef = useRef<HTMLDivElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const mobileOpenBtnRef = useRef<HTMLButtonElement>(null);

  // Feature-detect Popover API polyfill only if needed (Modern Web Guidance)
  useEffect(() => {
    if (typeof window !== "undefined" && !Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill").catch(() => {});
    }
  }, []);

  // Sync mega-menu popover state with native toggle event
  useEffect(() => {
    const el = megaRef.current;
    if (!el) return;
    const handleToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setMegaOpen(toggleEvent.newState === "open");
    };
    el.addEventListener("toggle", handleToggle);
    return () => el.removeEventListener("toggle", handleToggle);
  }, []);

  // Close mega-menu on route navigation
  useEffect(() => {
    const el = megaRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (el && typeof el.hidePopover === "function" && el.matches(":popover-open")) {
      try {
        el.hidePopover();
      } catch {
        // ignore if already closed
      }
    }
  }, [pathname]);

  // Mobile Drawer IntersectionObserver + backdrop fallback (Modern Web Guidance navigation-drawer)
  useEffect(() => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const onScrollFallback = () => {
      if (!CSS.supports("animation-timeline: scroll()") && sheet.offsetWidth > 0) {
        const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth));
        dialog.style.setProperty("--drawer-backdrop", String(ratio));
      }
    };
    if (!CSS.supports("animation-timeline: scroll()")) {
      scroller.addEventListener("scroll", onScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScrollFallback);
    };
  }, []);

  const openDrawer = async () => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: 0, behavior: "instant" as ScrollBehavior });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      );
    }
    scroller.scrollTo({ left: sheet.offsetWidth, behavior: "auto" });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e3dfd6] bg-[#f8f7f4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Signature */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3 py-1"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#b88c2e]/40 bg-[#121519] text-sm font-bold tracking-wider text-[#d4ad4e] transition-colors group-hover:border-[#d4ad4e]">
              SP
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-[0.98rem] font-bold tracking-tight text-[#111418] sm:text-[1.06rem]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block truncate text-[0.69rem] font-semibold tracking-[0.12em] uppercase text-[#555e6b]">
                Founder &amp; CEO · Scavex
              </span>
            </span>
          </Link>

          {/* Desktop Primary Navigation (7 core items + 20-page Executive Directory Popover) */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {TOP_NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-[0.875rem] font-medium transition-colors whitespace-nowrap ${
                    isCurrent
                      ? "bg-[#121519] font-semibold text-[#f8f7f4]"
                      : "text-[#2e343d] hover:bg-[#e9e4d9] hover:text-[#111418]"
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#d4ad4e]"
                    />
                  )}
                </Link>
              );
            })}

            <div className="ms-2 border-s border-[#d8d2c5] ps-3">
              <button
                ref={megaTriggerRef}
                type="button"
                popoverTarget={megaMenuId}
                aria-expanded={megaOpen}
                aria-controls={megaMenuId}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#b88c2e]/50 bg-[#121519] px-3.5 py-2 text-[0.82rem] font-semibold tracking-wide text-[#f8f7f4] transition-colors hover:border-[#d4ad4e] hover:bg-[#1c2026]"
              >
                <Compass className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
                <span>Directory (20)</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#d4ad4e] transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </nav>

          {/* Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              ref={mobileOpenBtnRef}
              type="button"
              onClick={openDrawer}
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-md border border-[#121519]/20 bg-[#121519] px-3.5 py-2 text-sm font-semibold text-[#f8f7f4]"
            >
              <Menu className="h-4 w-4 text-[#d4ad4e]" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Top-Layer Native Popover Mega-Menu for all 20 Pages */}
      <div
        ref={megaRef}
        id={megaMenuId}
        popover="auto"
        className="exec-popover fixed inset-x-4 top-[84px] mx-auto max-h-[calc(100dvh-104px)] w-auto max-w-[1260px] overflow-y-auto rounded-xl border border-[#b88c2e]/35 bg-[#121519] p-6 text-[#f8f7f4] shadow-2xl md:p-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-[#d4ad4e]">
              Complete Executive Index · 20 Dedicated Pages
            </p>
            <p className="mt-0.5 text-sm text-[#cbd2dc]">
              Structured digital identity of Senthilbalaji P. &amp; Scavex Ventures India Private Limited
            </p>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#d4ad4e]/40 px-3 py-1.5 text-xs font-semibold text-[#d4ad4e] transition-colors hover:bg-[#d4ad4e] hover:text-[#111418]"
          >
            <span>Visit Scavex.in</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col">
              <h2 className="border-b border-white/10 pb-2 text-xs font-bold tracking-[0.14em] uppercase text-[#d4ad4e]">
                {group.label}
              </h2>
              <p className="mt-2 mb-3 text-xs leading-relaxed text-[#9ca3af]">
                {group.description}
              </p>
              <ul className="space-y-1.5">
                {group.items.map((item) => {
                  const isCurrent = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block rounded-md border px-2.5 py-2 transition-colors ${
                          isCurrent
                            ? "border-[#d4ad4e] bg-white/10 text-white"
                            : "border-transparent hover:border-white/15 hover:bg-white/5 text-[#e5e7eb]"
                        }`}
                      >
                        <span className="font-mono-tabular block text-[0.66rem] text-[#d4ad4e]">
                          {item.kicker}
                        </span>
                        <span className="mt-0.5 block text-[0.84rem] font-medium leading-snug">
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Scroll-Snap Top-Layer Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id={drawerId}
        className="exec-drawer"
        aria-label="Mobile Navigation Drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="exec-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile Executive Navigation"
            className="exec-drawer-sheet"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <span className="block font-display text-base font-bold text-white">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-[0.7rem] tracking-[0.12em] uppercase text-[#d4ad4e]">
                  20-Page Executive Index
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white hover:border-[#d4ad4e] hover:text-[#d4ad4e]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="mb-2 text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[#d4ad4e]">
                    {group.label}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const isCurrent = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeDrawer}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`flex min-h-[44px] items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors ${
                              isCurrent
                                ? "border-[#d4ad4e] bg-white/10 font-semibold text-white"
                                : "border-transparent text-[#e5e7eb] hover:bg-white/5"
                            }`}
                          >
                            <span>{item.title}</span>
                            <span className="font-mono-tabular text-[0.68rem] text-[#d4ad4e]">
                              {item.kicker.split("·")[0].trim()}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 bg-[#0a0b0d] px-5 py-4 text-xs text-[#9ca3af]">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#d4ad4e]"
              >
                <span>Scavex.in Official Website</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
