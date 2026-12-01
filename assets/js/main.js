/* =========================================================
   Portofolio Dika Ramandha - main.js
   Setiap fitur dipisah menjadi fungsi init agar mudah dirawat.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Konfigurasi ---------- */
  const CONFIG = {
    whatsappNumber: "6285718044686",
    typedRoles: ["Staf Logistik", "Administrasi Gudang", "Mahasiswa Sistem Informasi"],
    typeSpeed: 80,
    deleteSpeed: 40,
    pauseAfterType: 1600,
    pauseAfterDelete: 400,
    navScrollOffset: 20,
    backToTopOffset: 500,
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helper ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  /* ---------- Tema (terang/gelap) ---------- */
  function initTheme() {
    const toggle = $("#theme-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  /* ---------- Navbar: efek scroll, link aktif, menu mobile ---------- */
  function initNavbar() {
    const navbar = $("#navbar");
    const links = $$(".nav-link");
    const sections = links
      .map((link) => $(link.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > CONFIG.navScrollOffset);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Tandai link sesuai section yang sedang terlihat
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) =>
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  function initMobileMenu() {
    const toggle = $("#menu-toggle");
    const menu = $("#mobile-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));
  }

  /* ---------- Progress bar scroll & tombol kembali ke atas ---------- */
  function initScrollUI() {
    const progress = $("#scroll-progress");
    const backToTop = $("#back-to-top");

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (progress) progress.style.width = `${ratio * 100}%`;
      if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > CONFIG.backToTopOffset);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
      );
    }
  }

  /* ---------- Efek mengetik ---------- */
  function initTyped() {
    const target = $("#typed-text");
    if (!target) return;

    if (prefersReducedMotion) {
      target.textContent = CONFIG.typedRoles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const role = CONFIG.typedRoles[roleIndex];
      charIndex += deleting ? -1 : 1;
      target.textContent = role.slice(0, charIndex);

      let delay = deleting ? CONFIG.deleteSpeed : CONFIG.typeSpeed;

      if (!deleting && charIndex === role.length) {
        deleting = true;
        delay = CONFIG.pauseAfterType;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % CONFIG.typedRoles.length;
        delay = CONFIG.pauseAfterDelete;
      }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Scroll reveal, counter, & skill bar ---------- */
  function animateCounter(el) {
    const end = Number(el.dataset.count);
    if (prefersReducedMotion) {
      el.textContent = end;
      return;
    }

    const duration = 1200;
    const start = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.round(end * eased);
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  function initReveal() {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          el.classList.add("is-visible");
          $$("[data-count]", el).forEach(animateCounter);
          $$(".skill-bar", el).forEach((bar) => {
            bar.style.width = `${bar.dataset.level}%`;
          });

          obs.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );

    $$(".reveal").forEach((el) => observer.observe(el));
  }

  /* ---------- Efek tilt pada kartu profil (desktop) ---------- */
  function initTilt() {
    const card = $("[data-tilt]");
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!card || !canHover || prefersReducedMotion) return;

    const maxTilt = 8;

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * maxTilt}deg) rotateX(${-y * maxTilt}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }

  /* ---------- Form kontak (dikirim via WhatsApp) ---------- */
  function initContactForm() {
    const form = $("#contact-form");
    const errorMessage = $("#form-error");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !message) {
        errorMessage.classList.remove("hidden");
        return;
      }
      errorMessage.classList.add("hidden");

      const text = `Halo Dika, saya ${name}.\n\n${message}`;
      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
      form.reset();
    });
  }

  /* ---------- Footer: tahun otomatis ---------- */
  function initYear() {
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Inisialisasi ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavbar();
    initMobileMenu();
    initScrollUI();
    initTyped();
    initReveal();
    initTilt();
    initContactForm();
    initYear();
    refreshIcons();
  });

  // Lucide dimuat dengan `defer`; pastikan ikon dirender setelah semua siap.
  window.addEventListener("load", refreshIcons);
})();
