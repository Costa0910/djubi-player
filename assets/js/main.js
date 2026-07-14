const APP_STORE_URL = "https://apps.apple.com/app/djubi-player-iptv-m3u/id6763816344";
const TESTFLIGHT_URL = "https://testflight.apple.com/join/UTPxwhjm";
const SUPPORT_URL = "mailto:ola@djubi.app";

const translations = {
  en_US: {
    brandName: "Djubi Player",
    navHome: "Home",
    navPlatforms: "Platforms",
    navScreenshots: "Screenshots",
    navDownloads: "Download",
    navRoadmap: "Roadmap",
    navSupport: "Support",
    navFaq: "FAQ",
    navPrivacy: "Privacy",
    navTerms: "Terms",
    navAbout: "About",
    navWeb: "Web",
    resources: "Resources",
    betaBanner: "Djubi for Apple TV is now available in public beta.",
    betaAction: "Join TestFlight",
    download: "Download",
    screenshots: "View screenshots",
    footerTagline: "A native IPTV player for iPhone, iPad, Mac, and Apple TV.",
    footerLegal: "Djubi provides no channels or content. Use only sources you are authorized to access.",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    language: "Language"
  },
  pt_PT: {
    brandName: "Djubi Player",
    navHome: "Início",
    navPlatforms: "Plataformas",
    navScreenshots: "Capturas",
    navDownloads: "Transferir",
    navRoadmap: "Plano",
    navSupport: "Suporte",
    navFaq: "FAQ",
    navPrivacy: "Privacidade",
    navTerms: "Termos",
    navAbout: "Sobre",
    navWeb: "Web",
    resources: "Recursos",
    betaBanner: "O Djubi para Apple TV já está disponível em beta pública.",
    betaAction: "Aceder ao TestFlight",
    download: "Transferir",
    screenshots: "Ver capturas",
    footerTagline: "Um leitor IPTV nativo para iPhone, iPad, Mac e Apple TV.",
    footerLegal: "O Djubi não fornece canais nem conteúdos. Utilize apenas fontes às quais tem acesso autorizado.",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    language: "Idioma"
  }
};

const defaultLocale = navigator.language.toLowerCase().startsWith("pt") ? "pt_PT" : "en_US";
let locale = localStorage.getItem("djubi_locale") || defaultLocale;
if (!translations[locale]) locale = "en_US";

function t(key) {
  return translations[locale][key] || translations.en_US[key] || key;
}

function pageName() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function link(path, key, extra = "") {
  const active = pageName() === path ? ' aria-current="page" class="active"' : "";
  return `<a href="${path}" data-i18n="${key}"${active}${extra}></a>`;
}

function renderChrome() {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="beta-bar">
        <span data-i18n="betaBanner"></span>
        <a href="${TESTFLIGHT_URL}" target="_blank" rel="noopener"><span data-i18n="betaAction"></span> <span aria-hidden="true">↗</span></a>
      </div>
      <div class="nav-wrap">
        <a class="brand" href="index.html" aria-label="Djubi Player home">
          <img src="public/logo.svg" alt="" width="36" height="36" />
          <span data-i18n="brandName"></span>
        </a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          ${link("index.html", "navHome")}
          ${link("downloads.html", "navPlatforms")}
          ${link("screenshots.html", "navScreenshots")}
          ${link("roadmap.html", "navRoadmap")}
          ${link("support.html", "navSupport")}
        </nav>
        <div class="nav-actions">
          <div class="lang-switch" role="group" data-i18n-aria="language">
            <button type="button" data-locale="en_US">EN</button>
            <button type="button" data-locale="pt_PT">PT</button>
          </div>
          <a class="nav-download" href="${APP_STORE_URL}" target="_blank" rel="noopener" data-i18n="download"></a>
          <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span class="sr-only" data-i18n="menuOpen"></span></button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobileMenu" aria-label="Mobile navigation" hidden>
        ${link("index.html", "navHome")}
        ${link("downloads.html", "navPlatforms")}
        ${link("screenshots.html", "navScreenshots")}
        ${link("roadmap.html", "navRoadmap")}
        ${link("support.html", "navSupport")}
        ${link("faq.html", "navFaq")}
        ${link("web.html", "navWeb")}
        ${link("about.html", "navAbout")}
      </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-main">
        <div class="footer-brand"><img src="public/logo.svg" alt="" width="44" height="44" /><div><strong>Djubi Player</strong><p data-i18n="footerTagline"></p></div></div>
        <div class="footer-links">
          <div><strong data-i18n="resources"></strong>${link("faq.html", "navFaq")}${link("support.html", "navSupport")}${link("roadmap.html", "navRoadmap")}${link("web.html", "navWeb")}</div>
          <div><strong>Djubi</strong>${link("about.html", "navAbout")}${link("privacy.html", "navPrivacy")}${link("terms.html", "navTerms")}<a href="${SUPPORT_URL}">ola@djubi.app</a></div>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 Djubi Player</span><span data-i18n="footerLegal"></span></div>`;
  }
}

function applyTranslations() {
  const isPt = locale === "pt_PT";
  document.documentElement.lang = isPt ? "pt-PT" : "en-US";
  document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => { node.setAttribute("aria-label", t(node.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach((node) => { node.hidden = node.dataset.lang !== locale; });
  document.querySelectorAll("[data-src-en][data-src-pt]").forEach((node) => {
    node.src = isPt ? node.dataset.srcPt : node.dataset.srcEn;
    if (node.dataset.altEn) node.alt = isPt ? node.dataset.altPt : node.dataset.altEn;
  });
  document.querySelectorAll(".lang-switch button").forEach((button) => {
    const active = button.dataset.locale === locale;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const pageTitle = document.body.dataset.titleEn;
  if (pageTitle) document.title = isPt ? document.body.dataset.titlePt : pageTitle;
  const description = document.querySelector('meta[name="description"]');
  if (description && document.body.dataset.descriptionEn) description.content = isPt ? document.body.dataset.descriptionPt : document.body.dataset.descriptionEn;
}

function setupMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;
  const label = toggle.querySelector(".sr-only");
  const close = () => {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (label) label.textContent = t("menuOpen");
  };
  toggle.addEventListener("click", () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    document.body.classList.toggle("menu-open", opening);
    if (label) label.textContent = t(opening ? "menuClose" : "menuOpen");
  });
  menu.querySelectorAll("a").forEach((item) => item.addEventListener("click", close));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 800) close(); });
}

function setupReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  nodes.forEach((node) => observer.observe(node));
}

function setupFaq() {
  document.querySelectorAll(".faq-question").forEach((button) => button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.nextElementSibling.hidden = expanded;
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  applyTranslations();
  document.querySelectorAll(".lang-switch button").forEach((button) => button.addEventListener("click", () => {
    locale = button.dataset.locale;
    localStorage.setItem("djubi_locale", locale);
    applyTranslations();
  }));
  setupMenu();
  setupReveal();
  setupFaq();
});
