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
(function(){
  const slides = document.querySelectorAll(".hero-visual .slide");
  const dotsBox = document.querySelector(".slider-dots");
  if (slides.length < 2 || !dotsBox) return;

  let index = 0, timer;
  const dots = [...slides].map((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Slide " + (i + 1));
    b.addEventListener("click", () => { show(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  function show(i){
    slides[index].classList.remove("active");
    dots[index].classList.remove("active");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
    dots[index].classList.add("active");
  }
  function restart(){
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 5000);
  }

  dots[0].classList.add("active");
  restart();
})();
