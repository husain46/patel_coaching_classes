/* ==========================================================
   PATEL COACHING CLASSES — INTERACTIONS
   ========================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  const loader = document.getElementById("loader");
  const loaderProgress = document.getElementById("loaderProgress");
  let progress = 0;
  const progressTimer = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressTimer);
    }
    if (loaderProgress) loaderProgress.style.width = progress + "%";
  }, 160);

  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) loader.classList.add("hide");
      document.body.style.overflow = "";
      startRevealAfterLoad();
    }, 900);
  });

  /* ---------- Magnetic Buttons ---------- */
  if (matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Nav scroll state + burger ---------- */
  const nav = document.getElementById("nav");
  const navLinks = document.getElementById("navLinks");
  const navBurger = document.getElementById("navBurger");
  const navOverlay = document.getElementById("navOverlay");
  function onScrollNav() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  function closeMenu() {
    navBurger.classList.remove("open");
    navLinks.classList.remove("open");
    navOverlay?.classList.remove("open");
    document.body.style.overflow = "";
  }
  function openMenu() {
    navBurger.classList.add("open");
    navLinks.classList.add("open");
    navOverlay?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  if (navBurger) {
    navBurger.addEventListener("click", () => {
      navLinks.classList.contains("open") ? closeMenu() : openMenu();
    });
    navLinks
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", closeMenu));
    navOverlay?.addEventListener("click", closeMenu);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* ---------- Scroll Reveal (Intersection Observer) ---------- */
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-line");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );
  revealEls.forEach((el) => io.observe(el));

  function startRevealAfterLoad() {
    // Hero lines reveal immediately after loader hides
    document
      .querySelectorAll(".hero .reveal-up, .hero .reveal-line")
      .forEach((el) => {
        requestAnimationFrame(() => el.classList.add("in"));
      });
  }

  /* ---------- Count Up Numbers ---------- */
  const counters = document.querySelectorAll(".stat-num");
  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((c) => counterIO.observe(c));

  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Testimonial Dots Sync ---------- */
  const testiTrack = document.getElementById("testiTrack");
  const testiDots = document.getElementById("testiDots");
  if (testiTrack && testiDots) {
    const cards = testiTrack.querySelectorAll(".testi-card");
    cards.forEach((_, i) => {
      const dot = document.createElement("span");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        cards[i].scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      });
      testiDots.appendChild(dot);
    });
    const dotEls = testiDots.querySelectorAll("span");
    testiTrack.addEventListener(
      "scroll",
      () => {
        const idx = Math.round(testiTrack.scrollLeft / cards[0].offsetWidth);
        dotEls.forEach((d, i) => d.classList.toggle("active", i === idx));
      },
      { passive: true },
    );
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll(".acc-item").forEach((item) => {
    const head = item.querySelector(".acc-head");
    head.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document
        .querySelectorAll(".acc-item.open")
        .forEach((o) => o.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  /* ---------- Enquiry Form ---------- */
  const form = document.getElementById("enquiryForm");
  const formNote = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const phone = data.get("phone");
      const course = data.get("course");
      const cls = data.get("class");
      const message = data.get("message") || "";
      const text = `Hi Patel Coaching Classes, I'm ${name} (Class ${cls}), interested in ${course}. Phone: ${phone}. ${message}`;
      const waUrl = `https://wa.me/919320606688?text=${encodeURIComponent(text)}`;
      formNote.textContent = "Opening WhatsApp to send your enquiry...";
      window.open(waUrl, "_blank");
      form.reset();
    });
  }

  /* ---------- Parallax hero rings on mouse move ---------- */
  const heroContent = document.querySelector(".hero-content");
  const rings = document.querySelectorAll(".ring");
  if (matchMedia("(hover:hover)").matches && !reduceMotion) {
    document.querySelector(".hero")?.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      rings.forEach((r, i) => {
        r.style.transform = `translate(calc(-50% + ${x * (8 + i * 6)}px), ${y * (8 + i * 6)}px)`;
      });
    });
  }

  /* ---------- Prevent body scroll during loader ---------- */
  document.body.style.overflow = "hidden";
})();
