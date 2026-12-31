const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Мобильное меню
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("nav--open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      nav.classList.remove("nav--open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
      nav.classList.remove("nav--open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Демонстрационная форма: данные никуда не отправляются
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formMessage.textContent =
      "Это демонстрационная форма: заявка не отправлена, данные никуда не передаются.";
    formMessage.classList.add("form-message--visible");

    contactForm.reset();
  });
}
