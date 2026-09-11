// ---------------------------------------------
// Nav: shrink/blur on scroll
// ---------------------------------------------
const nav = document.getElementById("siteNav");
const onScroll = () => {
  if (window.scrollY > 24) nav.classList.add("is-scrolled");
  else nav.classList.remove("is-scrolled");
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------------------------------------------
// Mobile menu toggle
// ---------------------------------------------
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

function closeMenu() {
  mobileMenu.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

navToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// ---------------------------------------------
// FAQ accordion
// ---------------------------------------------
document.querySelectorAll(".faq-item").forEach((item) => {
  const trigger = item.querySelector(".faq-item__trigger");
  const panel = item.querySelector(".faq-item__panel");

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    // close all other open items (single-open accordion)
    document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("is-open");
        openItem.querySelector(".faq-item__trigger").setAttribute("aria-expanded", "false");
        openItem.querySelector(".faq-item__panel").style.maxHeight = null;
      }
    });

    item.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
    panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
  });
});

// ---------------------------------------------
// Scroll-reveal via IntersectionObserver
// ---------------------------------------------
const revealTargets = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}
