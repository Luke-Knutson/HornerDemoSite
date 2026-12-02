
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dots button");
const heroPrev = document.querySelector(".hero-arrow.prev");
const heroNext = document.querySelector(".hero-arrow.next");

let currentSlide = 0;
let heroTimer;

function showHeroSlide(index) {
  heroSlides[currentSlide].classList.remove("active");
  heroDots[currentSlide].classList.remove("active");

  currentSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides[currentSlide].classList.add("active");
  heroDots[currentSlide].classList.add("active");

  resetHeroTimer();
}

function nextHeroSlide() {
  showHeroSlide(currentSlide + 1);
}

function previousHeroSlide() {
  showHeroSlide(currentSlide - 1);
}

function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(nextHeroSlide, 5000);
}

heroNext.addEventListener("click", nextHeroSlide);
heroPrev.addEventListener("click", previousHeroSlide);

heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showHeroSlide(index));
});

resetHeroTimer();
