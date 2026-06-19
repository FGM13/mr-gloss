const header = document.querySelector(".site-header");
const serviceCards = document.querySelectorAll("[data-service-card]");

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeCard(card) {
  const toggle = card.querySelector(".service-toggle");
  const panel = card.querySelector(".service-panel");
  const icon = card.querySelector(".toggle-icon");

  card.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  panel.setAttribute("aria-hidden", "true");
  icon.textContent = "+";
}

function openCard(card) {
  const toggle = card.querySelector(".service-toggle");
  const panel = card.querySelector(".service-panel");
  const icon = card.querySelector(".toggle-icon");

  serviceCards.forEach((otherCard) => {
    if (otherCard !== card) closeCard(otherCard);
  });

  card.classList.add("is-open");
  toggle.setAttribute("aria-expanded", "true");
  panel.setAttribute("aria-hidden", "false");
  icon.textContent = "−";
}

serviceCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;

    const isOpen = card.classList.contains("is-open");
    if (isOpen) {
      closeCard(card);
    } else {
      openCard(card);
    }
  });
});

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
