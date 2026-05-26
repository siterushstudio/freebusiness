(function () {
  "use strict";

  if (typeof SITE_CONFIG === "undefined") {
    console.error("SITE_CONFIG is missing. Load config.js before script.js.");
    return;
  }

  const c = SITE_CONFIG;

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setDocumentTitle() {
    document.title = c.businessName;
  }

  function fillNavAndHero() {
    setText("nav-brand", c.businessName);
    setText("hero-title", c.businessName);
    setText("hero-tagline", c.tagline);
    const heroCta = document.getElementById("hero-cta");
    if (heroCta) heroCta.textContent = c.heroButtonText;

    const nav = c.nav || {};
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      const key = a.getAttribute("data-nav");
      if (key && nav[key] != null) a.textContent = nav[key];
    });

    const sections = c.sections || {};
    setText("section-title-services", sections.services);
    setText("section-title-about", sections.about);
    setText("section-title-gallery", sections.gallery);
    setText("section-title-contact", sections.contact);
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !Array.isArray(c.services)) return;
    grid.innerHTML = "";
    c.services.slice(0, 3).forEach(function (svc) {
      const card = document.createElement("article");
      card.className = "service-card";
      const h3 = document.createElement("h3");
      h3.textContent = svc.title || "";
      const p = document.createElement("p");
      p.textContent = svc.description || "";
      card.appendChild(h3);
      card.appendChild(p);
      grid.appendChild(card);
    });
  }

  function fillAbout() {
    setText("about-text", c.aboutText);
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    const images = [
      { src: "images/img1.jpg", alt: "Gallery image 1" },
      { src: "images/img2.jpg", alt: "Gallery image 2" },
    ];
    grid.innerHTML = "";
    images.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery__item";
      btn.setAttribute("aria-label", "Open image fullscreen");
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLightbox(item.src, item.alt);
      });
      grid.appendChild(btn);
    });
  }

  function fillCta() {
    setText("cta-text", c.ctaText);
    const btn = document.getElementById("cta-button");
    if (btn) btn.textContent = c.ctaButtonText;
  }

  function fillContact() {
    setText("contact-phone", c.phone);
    setText("contact-address", c.address);
    setText("contact-timing", c.timing);
  }

  function fillFooter() {
    setText("footer-brand", c.businessName);
  }

  function setupWhatsApp() {
    const link = document.getElementById("whatsapp-link");
    if (!link) return;
    const num = String(c.phone || "").replace(/\D/g, "");
    if (num) {
      link.href = "https://wa.me/" + num;
    } else {
      link.href = "https://wa.me/";
      link.setAttribute("aria-disabled", "true");
    }
  }

  /* Lightbox */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  function setupLightbox() {
    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }
    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
    });
  }

  /* Mobile nav */
  function setupNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.innerHTML = '<span aria-hidden="true"></span>';

    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function init() {
    setDocumentTitle();
    fillNavAndHero();
    renderServices();
    fillAbout();
    renderGallery();
    fillCta();
    fillContact();
    fillFooter();
    setupWhatsApp();
    setupLightbox();
    setupNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
