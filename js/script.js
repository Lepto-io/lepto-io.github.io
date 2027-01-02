/* ============================================================
   Lepto IO — Interactions & animations
   - Fond animé « réseau » (canvas)
   - Effet machine à écrire
   - Compteurs animés
   - Apparition au scroll (IntersectionObserver)
   - Navigation mobile
   ============================================================ */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Année footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navigation : fond au scroll + menu mobile ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => {
    if (nav) nav.classList.toggle("nav--scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && navLinks) {
    const updateBurgerLabel = () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-label", open
        ? translate("nav.close", "Fermer le menu")
        : translate("nav.open", "Ouvrir le menu"));
    };
    updateBurgerLabel();
    document.addEventListener("languagechange", updateBurgerLabel);

    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("nav__links--open");
      burger.setAttribute("aria-expanded", String(open));
      updateBurgerLabel();
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("nav__links--open");
        burger.setAttribute("aria-expanded", "false");
        updateBurgerLabel();
      });
    });
  }

  /* ---------- Fond animé : réseau de nœuds (cybersécurité) ---------- */
  const canvas = document.getElementById("heroCanvas");

  function initNetwork() {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const NODE_COUNT_BASE = 70;
    const LINK_DIST = 140;
    const mouse = { x: null, y: null };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(NODE_COUNT_BASE, Math.floor((width * height) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        red: Math.random() < 0.12, // quelques nœuds « accent » rouge
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      // Liens entre nœuds proches
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.22;
            ctx.strokeStyle = a.red || b.red
              ? `rgba(224, 62, 82, ${alpha})`
              : `rgba(110, 150, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Nœuds + attraction légère vers la souris
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        if (mouse.x !== null) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < 180 && d > 0.001) {
            n.x += (dx / d) * 0.25;
            n.y += (dy / d) * 0.25;
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.red ? "rgba(224, 62, 82, 0.85)" : "rgba(143, 176, 255, 0.85)";
        ctx.fill();
      }

      requestAnimationFrame(step);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    window.addEventListener("mouseout", () => {
      mouse.x = null;
      mouse.y = null;
    });

    resize();
    if (reducedMotion) {
      // Une seule frame statique si l'utilisateur préfère moins d'animation
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(143, 176, 255, 0.6)";
        ctx.fill();
      }
    } else {
      requestAnimationFrame(step);
    }
  }

  initNetwork();

  /* ---------- Effet machine à écrire ---------- */
  const typedEl = document.getElementById("typed");

  function initTyping() {
    if (!typedEl) return;

    const frenchPhrases = [
      "Sécurité par conception, pas en option.",
      "Open source. Audité par la communauté.",
      "Vos données chiffrées, auto-hébergées chez vous.",
      "Conforme RGPD. Souverain. Libre.",
    ];

    let phrases = translate("hero.phrases", frenchPhrases);

    if (reducedMotion) {
      typedEl.textContent = phrases[0];
      document.addEventListener("languagechange", () => {
        typedEl.textContent = translate("hero.phrases", frenchPhrases)[0];
      });
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function tick() {
      const phrase = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 2200); // pause à la fin de la phrase
          return;
        }
        timer = setTimeout(tick, 42 + Math.random() * 45);
      } else {
        charIndex--;
        typedEl.textContent = phrase.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
        timer = setTimeout(tick, 22);
      }
    }

    timer = setTimeout(tick, 500);

    // Changement de langue : on repart de la première phrase
    document.addEventListener("languagechange", () => {
      clearTimeout(timer);
      phrases = translate("hero.phrases", frenchPhrases);
      phraseIndex = 0;
      charIndex = 0;
      deleting = false;
      tick();
    });
  }

  initTyping();

  /* ---------- Apparition au scroll ---------- */
  function initReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      elements.forEach((el) => el.classList.add("reveal--visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // léger décalage pour un effet en cascade
            entry.target.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  initReveals();

  /* ---------- Compteurs animés ---------- */
  function initCounters() {
    const counters = document.querySelectorAll(".stat__number[data-count]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10);
      if (reducedMotion || target === 0) {
        el.textContent = target;
        return;
      }
      const duration = 1400;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  initCounters();

  /* ---------- Barre de progression du projet ---------- */
  function initProgress() {
    const bars = document.querySelectorAll(".progress__bar[data-progress]");
    if (!bars.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = `${bar.dataset.progress}%`;
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.4 }
    );

    bars.forEach((bar) => observer.observe(bar));
  }

  initProgress();

  /* ---------- Avancement réel de Lepto Mail (AgentTrack) ---------- */
  // En cas d'échec, la valeur écrite dans index.html reste affichée
  async function loadMailProgress() {
    const valueEl = document.getElementById("mailProgressValue");
    const bar = document.querySelector(".progress__bar[data-progress]");
    if (!valueEl || !bar) return;

    try {
      const res = await fetch("https://track.janus.ovh/api/public/projects/prj_a08ebdca02dfbdcf/progress");
      if (!res.ok) return;
      const { percentage } = await res.json();
      if (!Number.isInteger(percentage) || percentage < 0 || percentage > 100) return;

      valueEl.textContent = `${percentage}%`;
      bar.dataset.progress = percentage;
      if (bar.style.width) bar.style.width = `${percentage}%`; // barre déjà animée
    } catch { /* service injoignable */ }
  }

  loadMailProgress();
})();