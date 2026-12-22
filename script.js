// Add your WhatsApp number: country code first, digits only.
// Namibian example format: 26481XXXXXXX
const WHATSAPP_NUMBER = "264817261009";

document.documentElement.classList.add("js");

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const form = document.querySelector("#contact-form");
const statusText = document.querySelector("#form-status");

/* Mobile menu */
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "✕" : "☰";
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

/* Header shadow */
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

/* Highlight the section in view and reveal cards */
if ("IntersectionObserver" in window) {
  const links = navLinks.querySelectorAll("a");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".info-card, .product-card, .workshop-card").forEach((card) => {
    card.classList.add("reveal");
    revealObserver.observe(card);
  });
}

/* WhatsApp: used by both the button and the form */
function openWhatsApp(message) {
  if (!WHATSAPP_NUMBER) {
    statusText.textContent = "WhatsApp contact is not set up yet. Please check back soon.";
    return false;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
  return true;
}

document.querySelector("#whatsapp-link").addEventListener("click", (event) => {
  event.preventDefault();
  openWhatsApp("Hello Hambeleleni Youth Empowerment, I would like to know more.");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.querySelector("#name").value.trim();
  const email = form.querySelector("#email").value.trim();
  const message = form.querySelector("#message").value.trim();

  if (!name || !message) {
    statusText.textContent = "Please enter your name and a message.";
    return;
  }
  if (openWhatsApp(`Name: ${name}\nEmail: ${email}\n\n${message}`)) {
    statusText.textContent = "Opening WhatsApp. Press send there to deliver your message.";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();