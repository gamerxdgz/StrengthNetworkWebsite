"use strict";

const themeButtons = [...document.querySelectorAll(".theme-toggle")];
const themeMeta = document.querySelector('meta[name="theme-color"]');
const applyTheme = (theme) => {
  const light = theme === "light";
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.dataset.theme = light ? "light" : "dark";
  window.clearTimeout(window.__snThemeTimer);
  window.__snThemeTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 560);
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(!light));
    button.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    button.title = light ? "Switch to dark mode" : "Switch to light mode";
    const icon = button.querySelector(".theme-icon");
    if (icon) icon.textContent = light ? "☾" : "☼";
  });
  if (themeMeta) themeMeta.setAttribute("content", light ? "#f3f8fb" : "#07111d");
};
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("sn-theme") === "light" ? "light" : "dark"; } catch {}
applyTheme(savedTheme);
themeButtons.forEach((button) => button.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("sn-theme", next); } catch {}
}));


const loader = document.querySelector("#loader");
const loaderProgress = document.querySelector("#loader-progress");
const loaderPercent = document.querySelector("#loader-percent");
const loaderStatus = document.querySelector("#loader-status");
const loaderStartedAt = performance.now();
let loaderValue = 0;
let loaderFrame = 0;
let pageReady = document.readyState === "complete";
const paintLoader = (value) => {
  loaderValue = Math.max(loaderValue, Math.min(100, value));
  if (loaderProgress) loaderProgress.style.width = `${loaderValue}%`;
  if (loaderPercent) loaderPercent.textContent = `${Math.round(loaderValue).toString().padStart(2, "0")}%`;
  if (loaderStatus && loaderValue >= 78) loaderStatus.textContent = "SETTING THE SCENE";
};
const animateLoader = () => {
  if (!loader || loader.classList.contains("done")) return;
  const target = pageReady ? 100 : 88;
  const step = pageReady ? 1.9 : 0.22;
  paintLoader(loaderValue + (target - loaderValue) * (pageReady ? 0.12 : 0.035) + step);
  if (pageReady && loaderValue >= 99.5 && performance.now() - loaderStartedAt >= 720) {
    paintLoader(100);
    window.setTimeout(() => {
      loader.classList.add("done");
      document.body.classList.remove("loading");
    }, 180);
    return;
  }
  loaderFrame = window.requestAnimationFrame(animateLoader);
};
document.body.classList.add("loading");
if (loader) loaderFrame = window.requestAnimationFrame(animateLoader);
window.addEventListener("load", () => { pageReady = true; }, { once: true });
window.setTimeout(() => {
  pageReady = true;
  if (loader && !loader.classList.contains("done") && !loaderFrame) loaderFrame = window.requestAnimationFrame(animateLoader);
}, 4500);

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


// Original document-bound pixel snowfall. Particles live in the page, not the viewport.
(() => {
  const layer = document.querySelector(".snowfall");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!layer || reduceMotion.matches) return;

  const makeSnow = () => {
    const pageHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      window.innerHeight
    );
    layer.style.height = `${pageHeight}px`;
    layer.replaceChildren();

    const compact = window.matchMedia("(max-width: 620px)").matches;
    const count = compact ? 18 : 34;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.setAttribute("aria-hidden", "true");
      const seed = (i * 73 + 29) % 997;
      const y = Math.round((seed / 997) * Math.max(0, pageHeight - 160));
      const size = compact ? 5 + (i % 4) : 6 + (i % 5);
      flake.style.setProperty("--x", `${(i * 47 + 13) % 100}%`);
      flake.style.setProperty("--start-y", `${y}px`);
      flake.style.setProperty("--size", `${size}px`);
      flake.style.setProperty("--alpha", `${0.22 + (i % 5) * 0.045}`);
      flake.style.setProperty("--duration", `${13 + (i % 9) * 1.35}s`);
      flake.style.setProperty("--delay", `${-((i * 7) % 23)}s`);
      flake.style.setProperty("--drift", `${((i * 17) % 81) - 40}px`);
      flake.style.setProperty("--fall", `${260 + (i % 7) * 75}px`);
      layer.append(flake);
    }
  };

  let resizeFrame = 0;
  const scheduleSnowLayout = () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(makeSnow);
  };
  makeSnow();
  window.addEventListener("load", scheduleSnowLayout, { once: true });
  window.addEventListener("resize", scheduleSnowLayout, { passive: true });
  if ("ResizeObserver" in window) {
    const pageObserver = new ResizeObserver(scheduleSnowLayout);
    pageObserver.observe(document.querySelector("main"));
    pageObserver.observe(document.querySelector(".site-footer"));
  }
  document.addEventListener("visibilitychange", () => {
    layer.querySelectorAll(".snowflake").forEach((flake) => {
      flake.style.animationPlayState = document.hidden ? "paused" : "running";
    });
  });
})();
