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
/* HERO IMAGE AUTO SLIDER */

document.addEventListener("DOMContentLoaded", () => {

  const slider = document.querySelector(".hero-visual");

  if (!slider) return;

  const slides = slider.querySelectorAll(".slide");
  const dotsContainer = slider.querySelector(".slider-dots");

  if (!slides.length || !dotsContainer) return;

  let currentSlide = 0;
  let slideInterval;

  // Create dots
  slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    if (index === 0) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });

    dotsContainer.appendChild(dot);

  });

  const dots = dotsContainer.querySelectorAll("button");

  // Change slide
  function showSlide(index) {

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

  }

  // Next image
  function nextSlide() {

    const next = (currentSlide + 1) % slides.length;

    showSlide(next);

  }

  // Auto play
  function startSlider() {

    clearInterval(slideInterval);

    slideInterval = setInterval(nextSlide, 4000);

  }

  // Pause on hover
  slider.addEventListener("mouseenter", () => {
    clearInterval(slideInterval);
  });

  slider.addEventListener("mouseleave", startSlider);

  // Start slider
  startSlider();

});
function setLang(lang){
  const combo = document.querySelector('.goog-te-combo');
  if(!combo){ return setTimeout(()=>setLang(lang),300); }
  combo.value = (lang === 'mr') ? '' : lang;
  combo.dispatchEvent(new Event('change'));
}
document.getElementById('langSelect')
  .addEventListener('change', e => setLang(e.target.value));
