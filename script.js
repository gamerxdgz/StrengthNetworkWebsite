"use strict";

const themeButtons = [...document.querySelectorAll(".theme-toggle")];
const themeMeta = document.querySelector('meta[name="theme-color"]');
const applyTheme = (theme) => {
  const light = theme === "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(!light));
    button.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    button.title = light ? "Switch to dark mode" : "Switch to light mode";
    const icon = button.querySelector(".theme-icon");
    if (icon) icon.textContent = light ? "☾" : "☼";
  });
  if (themeMeta) themeMeta.setAttribute("content", light ? "#f3f8fb" : "#07111d");
};
let savedTheme = "light";
try { savedTheme = localStorage.getItem("sn-theme") === "dark" ? "dark" : "light"; } catch {}
applyTheme(savedTheme);
themeButtons.forEach((button) => button.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("sn-theme", next); } catch {}
}));


const loader = document.querySelector("#loader");
const hideLoader = () => {
  if (!loader) return;
  loader.classList.add("done");
  document.body.classList.remove("loading");
};
document.body.classList.add("loading");
if (document.readyState === "complete") {
  window.setTimeout(hideLoader, 180);
} else {
  window.addEventListener("load", () => window.setTimeout(hideLoader, 180), { once: true });
  window.setTimeout(hideLoader, 3500);
}

// Hide missing local image files gracefully so the original CSS artwork remains visible.
document.querySelectorAll(".media-img").forEach((image) => {
  const markLoaded = () => image.classList.add("is-loaded");
  image.addEventListener("load", markLoaded, { once: true });
  image.addEventListener("error", () => image.classList.add("media-img-unavailable"), { once: true });
  if (image.complete && image.naturalWidth > 0) markLoaded();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
const closeMenu = () => {
  nav?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
};
menuButton?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!nav?.classList.contains("open")) return;
  if (nav.contains(event.target) || menuButton?.contains(event.target)) return;
  closeMenu();
});

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}
async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return true;
  }
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch { copied = false; }
  field.remove();
  if (!copied) throw new Error("Clipboard unavailable");
  return true;
}
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    if (!value) return;
    const original = button.textContent.trim();
    try {
      await copyText(value);
      button.classList.add("copied");
      button.textContent = "COPIED ✓";
      showToast("Server address copied");
      window.setTimeout(() => {
        button.classList.remove("copied");
        button.textContent = original;
      }, 1700);
    } catch {
      showToast("Copy isn't available here. Please select the address manually.");
    }
  });
});

// Keep anchor navigation usable when reduced motion is requested.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".mode-row, .vote-card, .team-row, .community-panel, .intro-row")
    .forEach((element) => {
      element.classList.add("will-reveal");
      revealObserver.observe(element);
    });
}

// Highlight the current navigation destination without depending on scroll events.
if ("IntersectionObserver" in window) {
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  const observedSections = [...document.querySelectorAll("main section[id]")];
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach((section) => activeObserver.observe(section));
}
