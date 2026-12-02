const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "मेन्यू बंद करा" : "मेन्यू उघडा");
});

document.querySelectorAll(".lang").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    document.documentElement.lang = language;
    document.querySelectorAll(".lang").forEach((item) =>
      item.classList.toggle("active", item === button)
    );
    document.querySelectorAll("[data-mr][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
  });
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});