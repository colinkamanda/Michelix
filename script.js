// Michelix site interactions — kept lightweight and dependency-free.
document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.querySelector("#menu-icon");
  const navbar = document.querySelector(".navbar");

  if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("active");
      menuIcon.classList.toggle("fa-x", isOpen);
      menuIcon.setAttribute("aria-expanded", String(isOpen));
      menuIcon.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navbar.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuIcon.classList.remove("fa-x");
        menuIcon.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal content as it enters the viewport; keep content visible if motion is reduced.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealItems = document.querySelectorAll(
      ".about-img, .about-content, .services-box, .product-card, .portifio-box, .contact form"
    );
    revealItems.forEach((item) => item.classList.add("motion-reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const subject = document.querySelector("#subject").value.trim();
      const phone = document.querySelector("#phone").value.trim();
      const message = document.querySelector("#message").value.trim();
      const body = [
        "Name: " + name,
        "Email: " + email,
        phone ? "Phone: " + phone : "",
        "",
        message
      ].filter(Boolean).join("\n");

      const mailto = "mailto:colinmichelkamanda07@gmail.com"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
      const note = document.querySelector("#form-note");
      if (note) note.textContent = "Your email app should open now. Review the message and press Send to contact Michelix.";
      window.location.href = mailto;
    });
  }
});
