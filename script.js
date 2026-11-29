"use strict";
(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-button");
  const applyTheme = theme => {
    root.dataset.theme = theme;
    if (themeButton) {
      themeButton.textContent = theme === "dark" ? "☼" : "☾";
      themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      themeButton.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#081522" : "#f2f7fa";
  };
  let saved = "dark";
  try { saved = localStorage.getItem("sn-theme") === "light" ? "light" : "dark"; } catch {}
  applyTheme(saved);
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("sn-theme", next); } catch {}
  });

  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");
  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  };
  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open") || false;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  document.addEventListener("click", event => {
    if (!nav?.classList.contains("is-open")) return;
    if (nav.contains(event.target) || menuButton?.contains(event.target)) return;
    closeMenu();
  });

  const toast = document.querySelector(".toast");
  let toastTimer = 0;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2100);
  };
  const copy = async value => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (!ok) throw new Error("Copy failed");
  };
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      try {
        await copy(button.dataset.copy);
        showToast("Server address copied");
        const label = button.textContent;
        button.textContent = "COPIED ✓";
        window.setTimeout(() => { button.textContent = label; }, 1600);
      } catch { showToast("Copy unavailable — select the address to copy it."); }
    });
  });

  // Original, glowing six-arm snowflakes are positioned in document coordinates.
  const snowLayer = document.querySelector(".snow-layer");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let resizeFrame = 0;
  let snowObserver;
  const buildSnow = () => {
    if (!snowLayer || reduceMotion.matches) return;
    const pageHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    snowLayer.style.height = pageHeight + "px";
    snowLayer.replaceChildren();
    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const count = mobile ? 15 : 27;
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.setAttribute("aria-hidden", "true");
      const centerY = Math.round((index + 0.5) * pageHeight / count);
      const stagger = (index * 37) % 100;
      const size = mobile ? 7 + index % 4 : 8 + index % 6;
      flake.style.setProperty("--left", ((index * 61 + 17) % 100) + "%");
      flake.style.setProperty("--top", centerY + "px");
      flake.style.setProperty("--size", size + "px");
      flake.style.setProperty("--alpha", (0.3 + (index % 5) * 0.07).toFixed(2));
      flake.style.setProperty("--duration", (11 + (index % 8) * 1.8) + "s");
      flake.style.setProperty("--delay", (-stagger / 5) + "s");
      flake.style.setProperty("--drift", (((index * 19) % 91) - 45) + "px");
      flake.style.setProperty("--drop", (180 + (index % 6) * 55) + "px");
      flake.append(document.createElement("i"), document.createElement("b"));
      snowLayer.append(flake);
    }
  };
  const scheduleSnow = () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(buildSnow);
  };
  buildSnow();
  window.addEventListener("load", scheduleSnow, { once: true });
  window.addEventListener("resize", scheduleSnow, { passive: true });
  if ("ResizeObserver" in window) {
    snowObserver = new ResizeObserver(scheduleSnow);
    const main = document.querySelector("main");
    const footer = document.querySelector(".footer");
    if (main) snowObserver.observe(main);
    if (footer) snowObserver.observe(footer);
  }
  reduceMotion.addEventListener?.("change", () => {
    if (reduceMotion.matches) {
      snowLayer?.replaceChildren();
      snowLayer?.style.removeProperty("height");
    } else buildSnow();
  });
  document.addEventListener("visibilitychange", () => {
    snowLayer?.querySelectorAll(".snowflake").forEach(flake => {
      flake.style.animationPlayState = document.hidden ? "paused" : "running";
    });
  });

  // Optional entrance reveals never hide content if JavaScript is unavailable.
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".edition,.world-card,.vote-info,.community-panel,.guide-panel").forEach(element => {
      element.classList.add("reveal-ready");
      reveal.observe(element);
    });
  }


  // Accessible edition tabs for the connection walkthrough.
  const guideTabs = [...document.querySelectorAll("[data-guide]")];
  const guidePanels = [...document.querySelectorAll("[data-guide-panel]")];
  guideTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.guide;
      guideTabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });
      guidePanels.forEach(panel => {
        panel.hidden = panel.dataset.guidePanel !== selected;
      });
    });
    tab.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const index = guideTabs.indexOf(tab);
      const next = event.key === "Home" ? 0 : event.key === "End" ? guideTabs.length - 1 :
        (index + (event.key === "ArrowRight" ? 1 : -1) + guideTabs.length) % guideTabs.length;
      guideTabs[next]?.focus();
      guideTabs[next]?.click();
    });
  });

  // Small reading progress indicator and a quiet back-to-top control.
  const progressBar = document.querySelector(".scroll-progress span");
  const backToTop = document.querySelector(".back-to-top");
  let scrollFrame = 0;
  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(100, Math.max(0, window.scrollY / maxScroll * 100)) : 0;
    if (progressBar) progressBar.style.width = progress + "%";
    backToTop?.classList.toggle("visible", window.scrollY > 650);
  };
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      updateScrollUI();
      scrollFrame = 0;
    });
  }, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }));
  updateScrollUI();


  // Full-size screenshot viewer with keyboard and touch-friendly navigation.
  const viewer = document.querySelector(".image-viewer");
  const viewerImage = viewer?.querySelector(".viewer-image");
  const viewerDescription = viewer?.querySelector(".viewer-description");
  const viewerCount = viewer?.querySelector(".viewer-count");
  const galleryItems = [...document.querySelectorAll(".world-card img,.edition-art img,.hero-visual > img")];
  let viewerIndex = 0;
  let viewerOpener = null;
  const showViewerImage = index => {
    if (!galleryItems.length || !viewerImage) return;
    viewerIndex = (index + galleryItems.length) % galleryItems.length;
    const source = galleryItems[viewerIndex];
    viewerImage.src = source.currentSrc || source.src;
    viewerImage.alt = source.alt || "StrengthNetwork screenshot";
    if (viewerDescription) viewerDescription.textContent = source.alt || "StrengthNetwork screenshot";
    if (viewerCount) viewerCount.textContent = (viewerIndex + 1) + " / " + galleryItems.length;
  };
  const openViewer = (index, opener) => {
    if (!viewer?.showModal) return;
    viewerOpener = opener;
    showViewerImage(index);
    viewer.showModal();
    viewer.querySelector(".viewer-close")?.focus();
  };
  galleryItems.forEach((image, index) => {
    image.closest(".world-card,.edition-art,.hero-visual")?.addEventListener("click", () => openViewer(index, image));
    image.closest(".world-card,.edition-art,.hero-visual")?.setAttribute("role", "button");
    image.closest(".world-card,.edition-art,.hero-visual")?.setAttribute("tabindex", "0");
    image.closest(".world-card,.edition-art,.hero-visual")?.setAttribute("aria-label", "View screenshot: " + (image.alt || "StrengthNetwork"));
    image.closest(".world-card,.edition-art,.hero-visual")?.addEventListener("keydown", event => {
      if (event.target !== event.currentTarget || !["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      openViewer(index, image);
    });
  });
  viewer?.querySelector(".viewer-close")?.addEventListener("click", () => viewer.close());
  viewer?.querySelector(".viewer-prev")?.addEventListener("click", () => showViewerImage(viewerIndex - 1));
  viewer?.querySelector(".viewer-next")?.addEventListener("click", () => showViewerImage(viewerIndex + 1));
  viewer?.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer?.addEventListener("close", () => viewerOpener?.closest(".world-card,.edition-art,.hero-visual")?.focus());
  viewer?.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); showViewerImage(viewerIndex - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); showViewerImage(viewerIndex + 1); }
  });

  if ("IntersectionObserver" in window) {
    const links = [...document.querySelectorAll(".nav a")];
    const sections = [...document.querySelectorAll("main section[id]")];
    const active = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const current = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", current);
          if (current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-38% 0px -52% 0px" });
    sections.forEach(section => active.observe(section));
  }
  document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => image.classList.add("image-missing"), { once: true });
  });

  // Support form: posts only to an owner-configured backend; never fakes ticket creation.
  // Set this to the HTTPS endpoint after the owner deploys the support API.
  const SUPPORT_API_URL = "";
  const supportForm = document.querySelector("#support-form");
  const supportStatus = document.querySelector("#support-status");
  const supportSubmit = supportForm?.querySelector('button[type="submit"]');
  const setSupportStatus = (message, state = "") => {
    if (!supportStatus) return;
    supportStatus.replaceChildren(document.createTextNode(message));
    supportStatus.classList.remove("is-error", "is-success");
    if (state) supportStatus.classList.add("is-" + state);
  };
  supportForm?.addEventListener("submit", async event => {
    event.preventDefault();
    if (!supportForm.reportValidity()) return;
    const values = Object.fromEntries(new FormData(supportForm).entries());
    if (values.website) {
      setSupportStatus("Unable to submit this request. Please try again.", "error");
      return;
    }
    if (!SUPPORT_API_URL) {
      setSupportStatus("Support ticket submissions are not connected yet. Please use the official Discord while the team sets up the ticket service.", "error");
      return;
    }
    const payload = {
      name: String(values.name || "").trim(),
      category: String(values.category || ""),
      subject: String(values.subject || "").trim(),
      message: String(values.message || "").trim()
    };
    if (payload.name.length < 2 || payload.subject.length < 3 || payload.message.length < 10) {
      setSupportStatus("Please check the fields and provide a little more detail.", "error");
      return;
    }
    if (supportSubmit) {
      supportSubmit.disabled = true;
      supportSubmit.querySelector("span").textContent = "SENDING REQUEST…";
    }
    setSupportStatus("Sending your request securely…");
    try {
      const response = await fetch(SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        credentials: "omit",
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "The support service could not accept your request.");
      if (typeof result.ticketUrl !== "string" || !/^https:\/\//i.test(result.ticketUrl)) {
        throw new Error("The support service response was incomplete. Please contact the team on Discord.");
      }
      const safeUrl = new URL(result.ticketUrl);
      if (safeUrl.protocol !== "https:") throw new Error("The support service returned an unsafe ticket link.");
      setSupportStatus("Your ticket has been created. Save this private link to return to your conversation: ", "success");
      const link = document.createElement("a");
      link.href = safeUrl.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "OPEN YOUR PRIVATE TICKET ↗";
      supportStatus.append(link);
      supportForm.reset();
    } catch (error) {
      setSupportStatus(error instanceof TypeError
        ? "We couldn't reach the support service. Please try again later or contact the team on Discord."
        : (error.message || "Your request could not be submitted. Please try again later."), "error");
    } finally {
      if (supportSubmit) {
        supportSubmit.disabled = false;
        supportSubmit.querySelector("span").textContent = "CREATE SUPPORT TICKET";
      }
    }
  });


  // Staff applications: submissions stay disabled until the owner deploys the API.
  // Never place Discord bot tokens or other secrets in this public frontend.
  const STAFF_APPLICATION_API_URL = "";
  const staffApplicationForm = document.querySelector("#staff-application-form");
  const applicationStatus = document.querySelector("#application-status");
  const applicationSubmit = staffApplicationForm?.querySelector('button[type="submit"]');
  const setApplicationStatus = (message, state = "") => {
    if (!applicationStatus) return;
    applicationStatus.textContent = message;
    applicationStatus.classList.remove("is-error", "is-success");
    if (state) applicationStatus.classList.add("is-" + state);
  };
  staffApplicationForm?.addEventListener("submit", async event => {
    event.preventDefault();
    if (!staffApplicationForm.reportValidity()) return;
    const values = Object.fromEntries(new FormData(staffApplicationForm).entries());
    if (values.website) {
      setApplicationStatus("Unable to submit this application. Please try again.", "error");
      return;
    }
    if (!STAFF_APPLICATION_API_URL) {
      setApplicationStatus("Online applications are not connected yet. Please contact the team through the official Discord until the application service is configured.", "error");
      return;
    }
    const payload = {
      minecraftUsername: String(values.minecraftUsername || "").trim(),
      discordUsername: String(values.discordUsername || "").trim(),
      position: String(values.position || "").trim(),
      playtime: String(values.playtime || "").trim(),
      whyChooseYou: String(values.whyChooseYou || "").trim(),
      cheatingResponse: String(values.cheatingResponse || "").trim(),
      availability: String(values.availability || "").trim()
    };
    if (payload.minecraftUsername.length < 2 || payload.discordUsername.length < 2 ||
        payload.position.length < 2 || payload.playtime.length < 2 ||
        payload.whyChooseYou.length < 20 || payload.cheatingResponse.length < 20 ||
        payload.availability.length < 5) {
      setApplicationStatus("Please check each answer and add a little more detail where needed.", "error");
      return;
    }
    if (applicationSubmit) {
      applicationSubmit.disabled = true;
      applicationSubmit.querySelector("span").textContent = "SUBMITTING…";
    }
    setApplicationStatus("Submitting your application securely…");
    try {
      const response = await fetch(STAFF_APPLICATION_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        credentials: "omit",
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "The application service could not accept your submission.");
      if (typeof result.applicationId !== "string" || !/^[A-Za-z0-9_-]{4,40}$/.test(result.applicationId)) {
        throw new Error("The application service response was incomplete. Please contact the team on Discord.");
      }
      setApplicationStatus("Application received. Your reference is " + result.applicationId + ". The team will review it through Discord.", "success");
      staffApplicationForm.reset();
    } catch (error) {
      setApplicationStatus(error instanceof TypeError
        ? "We couldn't reach the application service. Please try again later or contact the team on Discord."
        : (error.message || "Your application could not be submitted. Please try again later."), "error");
    } finally {
      if (applicationSubmit) {
        applicationSubmit.disabled = false;
        applicationSubmit.querySelector("span").textContent = "SUBMIT APPLICATION";
      }
    }
  });


})();