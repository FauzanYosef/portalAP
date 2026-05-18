const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const navbar = document.querySelector("[data-navbar]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuIconOpen = document.querySelector("[data-menu-icon='open']");
const menuIconClose = document.querySelector("[data-menu-icon='close']");

const setNavbarState = () => {
  if (!navbar) return;
  navbar.classList.toggle("navbar-scrolled", window.scrollY > 24);
};

setNavbarState();
window.addEventListener("scroll", setNavbarState, { passive: true });

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("hidden") === false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuIconOpen?.classList.toggle("hidden", isOpen);
    menuIconClose?.classList.toggle("hidden", !isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuToggle.setAttribute("aria-expanded", "false");
      menuIconOpen?.classList.remove("hidden");
      menuIconClose?.classList.add("hidden");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  });
});

const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

const counters = document.querySelectorAll("[data-counter]");
const animateCounter = (counter) => {
  const target = Number(counter.dataset.counter || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1600;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = `${Math.round(target * eased).toLocaleString("en-US")}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

if (counters.length) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach((counter) => {
      counter.textContent = `${Number(counter.dataset.counter || 0).toLocaleString("en-US")}${counter.dataset.suffix || ""}`;
    });
  } else {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }
}

const slides = Array.from(document.querySelectorAll("[data-testimonial-slide]"));
const dots = Array.from(document.querySelectorAll("[data-testimonial-dot]"));
const nextButton = document.querySelector("[data-testimonial-next]");
const prevButton = document.querySelector("[data-testimonial-prev]");
let activeSlide = 0;
let testimonialTimer;

const showSlide = (index) => {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;
    slide.classList.toggle("hidden", !isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.classList.toggle("bg-primary", isActive);
    dot.classList.toggle("bg-primary/30", !isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
};

const restartTestimonials = () => {
  if (prefersReducedMotion || slides.length < 2) return;
  window.clearInterval(testimonialTimer);
  testimonialTimer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
};

nextButton?.addEventListener("click", () => {
  showSlide(activeSlide + 1);
  restartTestimonials();
});

prevButton?.addEventListener("click", () => {
  showSlide(activeSlide - 1);
  restartTestimonials();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    restartTestimonials();
  });
});

showSlide(0);
restartTestimonials();

const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();

  if (formStatus) {
    formStatus.textContent = "Thank you. Your message has been prepared for department follow-up.";
    window.setTimeout(() => {
      formStatus.textContent = "";
    }, 5000);
  }
});

const year = document.querySelector("[data-year]");
if (year) {
  year.textContent = new Date().getFullYear();
}
