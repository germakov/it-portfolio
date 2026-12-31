document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (!menuToggle || !nav) return;

  function closeMenu() {
    nav.classList.remove("nav--open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Закрыть меню" : "Открыть меню",
    );
  });

  // Закрываем меню после перехода к разделу.
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Закрываем меню клавишей Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Закрываем меню при возвращении к десктопной ширине.
  const desktopQuery = window.matchMedia("(min-width: 993px)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
});
