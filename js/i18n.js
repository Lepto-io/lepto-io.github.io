/* ============================================================
   Lepto IO — Traductions EN / DE
   Le français vit dans index.html : il est lu au chargement et
   sert de langue par défaut et de repli.
   - data-i18n="clé"       : contenu de l'élément (HTML autorisé)
   - data-i18n-aria="clé"  : attribut aria-label
   ============================================================ */

(function () {
  "use strict";

  const translations = {
    en: {
      "meta.title": "Lepto IO — The free &amp; sovereign European alternative",
      "meta.description": "Lepto IO offers open source European alternatives to American products. Security, privacy and digital sovereignty are at the heart of our projects.",

      "nav.home": "Lepto IO home",
      "nav.main": "Main navigation",
      "nav.values": "Our values",
      "nav.projects": "Projects",
      "nav.manifesto": "Manifesto",
      "nav.join": "Join us",
      "nav.lang": "Language",
      "nav.open": "Open menu",
      "nav.close": "Close menu",

      "hero.badge": "100% open source &middot; Self-hostable",
      "hero.title": "The <span class=\"gradient-text\">European</span> alternative<br />to American products.",
      "hero.phrases": [
        "Security by design, not as an option.",
        "Open source. Audited by the community.",
        "Your data, encrypted and self-hosted at home.",
        "GDPR compliant. Sovereign. Free.",
      ],
      "hero.cta1": "Discover our projects",
      "hero.cta2": "Our manifesto",
      "hero.stat1": "Open source",
      "hero.stat2": "Data sold",
      "hero.stat3": "European countries targeted",
      "hero.scroll": "Scroll to the next section",

      "values.eyebrow": "What guides us",
      "values.title": "Our core <span class=\"accent-red\">values</span>",
      "values.security.title": "Security",
      "values.security.text": "Open code that anyone can verify. No backdoors, no hidden access: transparency is our best defence.",
      "values.privacy.title": "Privacy",
      "values.privacy.text": "Your data belongs to you. End-to-end encrypted, self-hostable, never sold or used for advertising.",
      "values.opensource.title": "Open source",
      "values.opensource.text": "Every line of code is public and free. Contribute, audit, fork: trust is proven in code, not in promises.",
      "values.sovereignty.title": "European sovereignty",
      "values.sovereignty.text": "Solutions designed in Europe, for Europe. GDPR compliance by design, with 100% European infrastructure and community.",

      "projects.eyebrow": "What we are building",
      "projects.title": "Our <span class=\"gradient-text\">projects</span>",
      "mail.status": "In development",
      "mail.text": "Sovereign email. End-to-end encryption, self-hosting, native GDPR compliance — the European alternative to Gmail and Outlook, for individuals and businesses alike.",
      "mail.f1": "End-to-end encryption",
      "mail.f2": "Servers located in the European Union",
      "mail.f3": "Simple interface, no trackers or ads",
      "mail.f4": "Open code, auditable by the community",
      "mail.progress": "Progress",
      "mail.follow": "Follow development",
      "mail.source": "View source code",
      "legal.terms": "Terms of use (in French)",
      "legal.privacy": "Privacy policy (in French)",
      "messenger.text": "Sovereign instant messaging. End-to-end encrypted conversations, no metadata retained, hosted in the European Union — the alternative to WhatsApp and Telegram.",
      "messenger.status": "Coming soon",
      "ideas.title": "And more ideas…",
      "ideas.text": "One community, one open roadmap. Suggest the next European project we need.",
      "ideas.link": "Suggest an idea →",

      "manifesto.eyebrow": "Why we exist",
      "manifesto.title": "Our <span class=\"accent-red\">manifesto</span>",
      "manifesto.p1": "We reject a digital world where our data, our communications and our private lives are the raw material of non-European giants.",
      "manifesto.p2": "We believe a <strong>sovereign Europe</strong> is possible: with <strong>free</strong> software, <strong>European</strong> infrastructure and <strong>privacy</strong> that is not an option, but a fundamental right.",
      "manifesto.p3": "Every project we publish is a building block of this digital Europe: open, verifiable and shared by all.",

      "contact.title": "Let's build the European alternative,<br /><span class=\"gradient-text\">together.</span>",
      "contact.text": "Contributors, businesses that care about sovereignty, everyday citizens: every skill is welcome.",

      "footer.tagline": "Free and sovereign European digital solutions.",
      "footer.links": "Footer links",
      "footer.values": "Values",
      "footer.privacy": "Privacy (in French)",
      "footer.terms": "Terms (in French)",
      "footer.made": "Made with care in Europe.",
      "footer.cookies": "No tracking cookies on this site.",
    },

    de: {
      "meta.title": "Lepto IO — Die freie &amp; souveräne europäische Alternative",
      "meta.description": "Lepto IO bietet europäische Open-Source-Alternativen zu amerikanischen Produkten. Sicherheit, Datenschutz und digitale Souveränität stehen im Mittelpunkt unserer Projekte.",

      "nav.home": "Lepto IO Startseite",
      "nav.main": "Hauptnavigation",
      "nav.values": "Unsere Werte",
      "nav.projects": "Projekte",
      "nav.manifesto": "Manifest",
      "nav.join": "Mitmachen",
      "nav.lang": "Sprache",
      "nav.open": "Menü öffnen",
      "nav.close": "Menü schließen",

      "hero.badge": "100 % Open Source &middot; Selbst hostbar",
      "hero.title": "Die <span class=\"gradient-text\">europäische</span> Alternative<br />zu amerikanischen Produkten.",
      "hero.phrases": [
        "Sicherheit von Grund auf, nicht als Option.",
        "Open Source. Von der Community geprüft.",
        "Ihre Daten: verschlüsselt und selbst gehostet.",
        "DSGVO-konform. Souverän. Frei.",
      ],
      "hero.cta1": "Unsere Projekte entdecken",
      "hero.cta2": "Unser Manifest",
      "hero.stat1": "Open Source",
      "hero.stat2": "Verkaufte Daten",
      "hero.stat3": "Europäische Zielländer",
      "hero.scroll": "Zum nächsten Abschnitt scrollen",

      "values.eyebrow": "Was uns leitet",
      "values.title": "Unsere <span class=\"accent-red\">Grundwerte</span>",
      "values.security.title": "Sicherheit",
      "values.security.text": "Offener Code, den jeder überprüfen kann. Keine Hintertüren, keine versteckten Zugänge: Transparenz ist unsere beste Verteidigung.",
      "values.privacy.title": "Datenschutz",
      "values.privacy.text": "Ihre Daten gehören Ihnen. Ende-zu-Ende-verschlüsselt, selbst hostbar, niemals verkauft oder für Werbung genutzt.",
      "values.opensource.title": "Open Source",
      "values.opensource.text": "Jede Codezeile ist öffentlich und frei. Mitwirken, prüfen, forken: Vertrauen beweist man mit Code, nicht mit Versprechen.",
      "values.sovereignty.title": "Europäische Souveränität",
      "values.sovereignty.text": "Lösungen aus Europa, für Europa. DSGVO-Konformität von Grund auf, mit 100 % europäischer Infrastruktur und Community.",

      "projects.eyebrow": "Woran wir arbeiten",
      "projects.title": "Unsere <span class=\"gradient-text\">Projekte</span>",
      "mail.status": "In Entwicklung",
      "mail.text": "Souveräne E-Mail. Ende-zu-Ende-Verschlüsselung, Self-Hosting, native DSGVO-Konformität — die europäische Alternative zu Gmail und Outlook, für Privatpersonen und Unternehmen.",
      "mail.f1": "Ende-zu-Ende-Verschlüsselung",
      "mail.f2": "Serverstandort in der Europäischen Union",
      "mail.f3": "Einfache Oberfläche, ohne Tracker und Werbung",
      "mail.f4": "Offener Code, von der Community überprüfbar",
      "mail.progress": "Fortschritt",
      "mail.follow": "Entwicklung verfolgen",
      "mail.source": "Quellcode ansehen",
      "legal.terms": "Nutzungsbedingungen (auf Französisch)",
      "legal.privacy": "Datenschutz (auf Französisch)",
      "messenger.text": "Souveränes Instant Messaging. Ende-zu-Ende-verschlüsselte Unterhaltungen, keine gespeicherten Metadaten, Hosting in der Europäischen Union — die Alternative zu WhatsApp und Telegram.",
      "messenger.status": "Demnächst verfügbar",
      "ideas.title": "Und weitere Ideen…",
      "ideas.text": "Eine Community, eine offene Roadmap. Schlagen Sie das nächste europäische Projekt vor, das wir brauchen.",
      "ideas.link": "Idee vorschlagen →",

      "manifesto.eyebrow": "Warum es uns gibt",
      "manifesto.title": "Unser <span class=\"accent-red\">Manifest</span>",
      "manifesto.p1": "Wir lehnen eine digitale Welt ab, in der unsere Daten, unsere Kommunikation und unser Privatleben der Rohstoff außereuropäischer Konzerne sind.",
      "manifesto.p2": "Wir glauben, dass ein <strong>souveränes Europa</strong> möglich ist: mit <strong>freier</strong> Software, <strong>europäischer</strong> Infrastruktur und einem <strong>Datenschutz</strong>, der keine Option ist, sondern ein Grundrecht.",
      "manifesto.p3": "Jedes Projekt, das wir veröffentlichen, ist ein Baustein dieses digitalen Europas: offen, überprüfbar und von allen geteilt.",

      "contact.title": "Bauen wir die europäische Alternative,<br /><span class=\"gradient-text\">gemeinsam.</span>",
      "contact.text": "Mitwirkende, Unternehmen mit Anspruch auf Souveränität, Bürgerinnen und Bürger: Jede Fähigkeit ist willkommen.",

      "footer.tagline": "Freie und souveräne digitale Lösungen aus Europa.",
      "footer.links": "Links in der Fußzeile",
      "footer.values": "Werte",
      "footer.privacy": "Datenschutz (auf Französisch)",
      "footer.terms": "Nutzungsbedingungen (auf Französisch)",
      "footer.made": "Mit Sorgfalt in Europa gemacht.",
      "footer.cookies": "Keine Tracking-Cookies auf dieser Website.",
    },
  };

  const STORAGE_KEY = "lepto-lang";
  const textEls = document.querySelectorAll("[data-i18n]");
  const ariaEls = document.querySelectorAll("[data-i18n-aria]");
  const metaDescription = document.querySelector('meta[name="description"]');
  const buttons = document.querySelectorAll(".lang-switch button");

  // Français : repris tel quel depuis la page
  const fr = { "meta.description": metaDescription.content };
  textEls.forEach((el) => { fr[el.dataset.i18n] = el.innerHTML; });
  ariaEls.forEach((el) => { fr[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
  translations.fr = fr;

  let current = "fr";

  function setLanguage(lang) {
    current = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;
    metaDescription.content = dict["meta.description"];
    textEls.forEach((el) => { el.innerHTML = dict[el.dataset.i18n] ?? fr[el.dataset.i18n]; });
    ariaEls.forEach((el) => {
      el.setAttribute("aria-label", dict[el.dataset.i18nAria] ?? fr[el.dataset.i18nAria]);
    });
    buttons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
    document.dispatchEvent(new Event("languagechange"));
  }

  // Utilisé par script.js ; renvoie le texte français fourni si la clé n'est pas traduite
  window.translate = (key, french) => translations[current][key] ?? french;

  buttons.forEach((btn) => btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
    try { localStorage.setItem(STORAGE_KEY, btn.dataset.lang); } catch { /* stockage indisponible */ }
  }));

  // Choix enregistré, sinon première langue du navigateur prise en charge, sinon français
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* stockage indisponible */ }
  const initial = [saved, ...navigator.languages.map((l) => l.slice(0, 2).toLowerCase())]
    .find((l) => l && Object.hasOwn(translations, l)) ?? "fr";
  if (initial !== "fr") setLanguage(initial);
})();
