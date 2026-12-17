const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


// Aparición progresiva de secciones al desplazarse.
const revealTargets = document.querySelectorAll(
  ".section-kicker, .intro-main, .values > div, .section-heading, .featured-game, .game-card, .manifesto-content, .news-card, .team-inner > *, .contact-section > *"
);

revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.matches(".intro-main, .team-inner > :first-child")) {
    element.classList.add("reveal-left");
  }
  if (element.matches(".intro-text, .team-inner > :last-child")) {
    element.classList.add("reveal-right");
  }
  if (element.matches(".values > div, .game-card")) {
    element.style.transitionDelay = `${(index % 3) * 100}ms`;
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

// Movimiento sutil del fondo de portada con el ratón, solo en escritorio.
const hero = document.querySelector(".hero");
const heroBackdrop = document.querySelector(".hero-backdrop");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hero && heroBackdrop && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroBackdrop.style.transform = `scale(1.08) translate3d(${x * -12}px, ${y * -8}px, 0)`;
  });
  hero.addEventListener("pointerleave", () => {
    heroBackdrop.style.transform = "";
  });
}
