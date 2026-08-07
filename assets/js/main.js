(() => {
  "use strict";

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById("burger");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMobileNav = () => {
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  burger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    burger.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileNav));

  /* ---------- Smooth scroll with header offset ---------- */
  const headerOffset = () => (header.classList.contains("is-scrolled") ? 72 : 84);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMobileNav();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            setTimeout(() => el.classList.add("is-visible"), (i % 6) * 70);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  if ("IntersectionObserver" in window && sections.length) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navIO.observe(s));
  }

  /* ---------- Before / After sliders ---------- */
  document.querySelectorAll("[data-ba-slider]").forEach((slider) => {
    const beforeWrap = slider.querySelector(".ba-before-wrap");
    const handle = slider.querySelector(".ba-handle");
    const range = slider.querySelector(".ba-range");

    const setPos = (percent) => {
      const p = Math.min(100, Math.max(0, percent));
      beforeWrap.style.width = p + "%";
      handle.style.left = p + "%";
      range.value = p;
    };

    range.addEventListener("input", () => setPos(Number(range.value)));

    let dragging = false;
    const pointerToPercent = (clientX) => {
      const rect = slider.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    };

    slider.addEventListener("pointerdown", (e) => {
      dragging = true;
      setPos(pointerToPercent(e.clientX));
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      setPos(pointerToPercent(e.clientX));
    });
    window.addEventListener("pointerup", () => (dragging = false));

    setPos(50);
  });

  /* ---------- Booking form ---------- */
  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const submitBtn = form.querySelector('button[type="submit"]');

      submitBtn.disabled = true;
      submitBtn.textContent = "Надсилаємо…";
      status.className = "form-status";
      status.textContent = "";

      // Placeholder for a real backend integration (Formspree / Telegram bot / CRM webhook).
      // Replace this timeout with an actual fetch() call to your endpoint, e.g.:
      //
      // fetch("https://formspree.io/f/YOUR_FORM_ID", {
      //   method: "POST",
      //   headers: { "Accept": "application/json" },
      //   body: new FormData(form),
      // })

      setTimeout(() => {
        console.log("Заявка на консультацію:", data);
        status.textContent = `Дякуємо, ${data.name || ""}! Ми зв'яжемося з вами найближчим часом.`;
        status.classList.add("success");
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = "Записатися";
      }, 700);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
