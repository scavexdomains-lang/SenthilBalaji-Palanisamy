/* ==========================================================================
   SENTHILBALAJI P. — SOVEREIGN CEO INTERACTIONS & ACCESSIBLE MOTION
   ========================================================================== */

document.documentElement.classList.add("js-enabled");

// 1. Conditional Popover API Polyfill
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(
    () => {}
  );
}

// 2. Shrinking Sticky Header Elevation + Scroll Progress Fallback
const siteHeader = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress");
const supportsScrollTimeline = CSS.supports("animation-timeline: scroll()");

const onScrollUpdate = () => {
  const y = window.scrollY || 0;
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", y > 24);
  }
  if (progressBar && !supportsScrollTimeline) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
    progressBar.style.setProperty("--scroll-progress", String(ratio));
  }
};
window.addEventListener("scroll", onScrollUpdate, { passive: true });
onScrollUpdate();

// 3. Mega-Menu Popover aria-expanded Synchronization
const megaPopover = document.getElementById("executive-directory");
const megaTrigger = document.querySelector('[popovertarget="executive-directory"]');
if (megaPopover && megaTrigger) {
  megaPopover.addEventListener("toggle", (event) => {
    megaTrigger.setAttribute("aria-expanded", String(event.newState === "open"));
  });
}

// 4. Mobile Navigation Drawer (scroll-snap + top-layer dialog)
const drawer = document.getElementById("mobile-drawer");
const openDrawerBtn = document.getElementById("drawer-open");
const closeDrawerBtn = document.getElementById("drawer-close");

if (drawer && openDrawerBtn && closeDrawerBtn) {
  const scroller = drawer.querySelector(".exec-drawer-scroller");
  const sheet = drawer.querySelector(".exec-drawer-sheet");

  if (scroller && sheet) {
    const openDrawer = async () => {
      if (!drawer.open) drawer.showModal();
      if (!CSS.supports("scroll-initial-target", "nearest")) {
        scroller.scrollTo({ left: 0, behavior: "instant" });
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r))
        );
      }
      scroller.scrollTo({ left: sheet.offsetWidth, behavior: "auto" });
    };

    const closeDrawer = () => {
      scroller.scrollTo({ left: 0, behavior: "auto" });
    };

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    const drawerObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          openDrawerBtn.setAttribute("aria-expanded", "false");
        }
        if (entry.intersectionRatio >= 0.99) {
          openDrawerBtn.setAttribute("aria-expanded", "true");
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    drawerObserver.observe(sheet);

    if (!supportsScrollTimeline) {
      scroller.addEventListener(
        "scroll",
        () => {
          if (sheet.offsetWidth > 0) {
            const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth));
            drawer.style.setProperty("--drawer-backdrop", String(ratio));
          }
        },
        { passive: true }
      );
    }

    openDrawerBtn.addEventListener("click", openDrawer);
    closeDrawerBtn.addEventListener("click", closeDrawer);

    drawer.addEventListener("click", (event) => {
      if (!sheet.contains(event.target)) closeDrawer();
    });

    drawer.addEventListener("cancel", (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }
}

// 5. Staggered Scroll Choreography Observer
const revealNodes = document.querySelectorAll("[data-reveal]");
if (revealNodes.length > 0 && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-delay");
          if (delay) entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

// 6. Accessible Executive Tabs (selection-follows-focus + ArrowLeft/ArrowRight/Home/End)
document.querySelectorAll("[data-exec-tabs]").forEach((tabsRoot) => {
  const tabs = Array.from(tabsRoot.querySelectorAll('[role="tab"]'));
  const panels = Array.from(tabsRoot.querySelectorAll('[role="tabpanel"]'));
  if (!tabs.length || !panels.length) return;

  const activateTab = (nextTab, focusIt = false) => {
    const targetId = nextTab.id;
    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panels.forEach((panel) => {
      const match = panel.getAttribute("aria-labelledby") === targetId;
      if (match) {
        panel.hidden = false;
        panel.setAttribute("tabindex", "0");
      } else {
        panel.hidden = true;
        panel.removeAttribute("tabindex");
      }
    });
    if (focusIt) {
      nextTab.focus();
      nextTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab, false));
    tab.addEventListener("keydown", (event) => {
      let nextIdx = null;
      if (event.key === "ArrowRight") nextIdx = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIdx = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        event.preventDefault();
        activateTab(tabs[nextIdx], true);
      }
    });
  });
});

// 7. Back-to-top & Print Dossier
const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.querySelectorAll("[data-print-dossier]").forEach((btn) => {
  btn.addEventListener("click", () => window.print());
});

// 8. Interactive Knowledge / Credentials Filter
const filterRoot = document.querySelector("[data-filter-root]");
if (filterRoot) {
  const buttons = filterRoot.querySelectorAll("[data-filter-btn]");
  const searchInput = filterRoot.querySelector("[data-filter-search]");
  const items = filterRoot.querySelectorAll("[data-filter-item]");
  const countLive = filterRoot.querySelector("[data-filter-count]");
  let activeCat = "all";

  const applyFilter = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;
    items.forEach((el) => {
      const cat = el.getAttribute("data-category") || "";
      const txt = el.textContent.toLowerCase();
      const show = (activeCat === "all" || cat === activeCat) && (!q || txt.includes(q));
      el.hidden = !show;
      if (show) visible += 1;
    });
    if (countLive) {
      countLive.textContent = `Showing ${visible} of ${items.length} verified entries`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-filter-btn") || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }
}

// 9. Press Kit Copy-to-Clipboard
const copyButtons = document.querySelectorAll("[data-copy-target]");
const copyLive = document.getElementById("copy-status-live");
copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.getAttribute("data-copy-target");
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;
    try {
      await navigator.clipboard.writeText(targetEl.textContent.trim());
      const original = btn.textContent;
      btn.textContent = "Copied to Clipboard";
      if (copyLive) copyLive.textContent = "Executive biography copied to clipboard.";
      setTimeout(() => {
        btn.textContent = original;
      }, 2400);
    } catch {
      if (copyLive) copyLive.textContent = "Unable to copy automatically; please select and copy manually.";
    }
  });
});

// 10. Accessible Enquiry Form Validation
const contactForm = document.getElementById("executive-contact-form");
if (contactForm) {
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const orgInput = document.getElementById("contact-org");
  const categoryInput = document.getElementById("contact-category");
  const msgInput = document.getElementById("contact-message");
  const hpInput = document.getElementById("company-website-hp");
  const statusRegion = document.getElementById("contact-status");

  const setFieldError = (input, errId, message) => {
    const errEl = document.getElementById(errId);
    if (!input || !errEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      errEl.textContent = "";
      errEl.hidden = true;
    }
  };

  const validateName = () => {
    const val = (nameInput?.value || "").trim();
    const err = val.length < 2 ? "Please enter your full name (at least 2 characters)." : "";
    setFieldError(nameInput, "contact-name-err", err);
    return !err;
  };

  const validateEmail = () => {
    const val = (emailInput?.value || "").trim();
    const err = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
      ? "Please enter a valid professional email address."
      : "";
    setFieldError(emailInput, "contact-email-err", err);
    return !err;
  };

  const validateMsg = () => {
    const val = (msgInput?.value || "").trim();
    const err = val.length < 15 ? "Please outline your enquiry (at least 15 characters)." : "";
    setFieldError(msgInput, "contact-message-err", err);
    return !err;
  };

  nameInput?.addEventListener("blur", validateName);
  emailInput?.addEventListener("blur", validateEmail);
  msgInput?.addEventListener("blur", validateMsg);

  nameInput?.addEventListener("input", () => {
    if (nameInput.getAttribute("aria-invalid") === "true") validateName();
  });
  emailInput?.addEventListener("input", () => {
    if (emailInput.getAttribute("aria-invalid") === "true") validateEmail();
  });
  msgInput?.addEventListener("input", () => {
    if (msgInput.getAttribute("aria-invalid") === "true") validateMsg();
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (hpInput && hpInput.value) return;

    const okName = validateName();
    const okEmail = validateEmail();
    const okMsg = validateMsg();

    if (!okName) { nameInput?.focus(); return; }
    if (!okEmail) { emailInput?.focus(); return; }
    if (!okMsg) { msgInput?.focus(); return; }

    const subject = `[Executive Enquiry] ${categoryInput?.value || "General"} — ${nameInput.value.trim()}`;
    const body = [
      `Name: ${nameInput.value.trim()}`,
      `Organisation: ${(orgInput?.value || "").trim() || "Not specified"}`,
      `Reply Email: ${emailInput.value.trim()}`,
      `Classification: ${categoryInput?.value || "Executive Enquiry"}`,
      "",
      msgInput.value.trim(),
    ].join("\n");

    const mailtoUrl = `mailto:contact@scavex.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (statusRegion) {
      statusRegion.innerHTML = "";
      const box = document.createElement("div");
      box.className = "status-banner";
      const title = document.createElement("strong");
      title.textContent = "Enquiry Brief Prepared — Ready for Dispatch";
      const desc = document.createElement("p");
      desc.style.marginTop = "0.35rem";
      desc.textContent = "Your structured brief is ready to send to contact@scavex.in using your mail client.";
      const actions = document.createElement("div");
      actions.style.marginTop = "0.75rem";
      const mailLink = document.createElement("a");
      mailLink.href = mailtoUrl;
      mailLink.className = "btn btn-navy";
      mailLink.textContent = "Open in Mail Client";
      actions.appendChild(mailLink);
      box.appendChild(title);
      box.appendChild(desc);
      box.appendChild(actions);
      statusRegion.appendChild(box);
    }
  });
}
