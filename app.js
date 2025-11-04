const rightArrow = document.getElementById("right-arrow");
const leftArrow = document.getElementById("left-arrow");
const heroImage2 = document.getElementById("hero-image-2");
const heroImage3 = document.getElementById("hero-image-3");
const heroText1 = document.getElementById("hero-text-1");
const heroText2 = document.getElementById("hero-text-2");

// FOR DESKTOP
rightArrow.addEventListener("click", () => {
  heroImage2.classList.add("translate-y-0", "opacity-100");
  heroText1.classList.add("hidden");
  heroText2.classList.remove("hidden");
});

leftArrow.addEventListener("click", () => {
  heroImage2.classList.remove("translate-y-0", "opacity-100");
  heroText1.classList.remove("hidden");
  heroText2.classList.add("hidden");
});

// FOR MOBILE
const mobileRightArrow = document.getElementById("mobile-right-arrow");
const mobileLeftArrow = document.getElementById("mobile-left-arrow");
const mobileImage2 = document.getElementById("mobile-hero-image-2");

mobileRightArrow.addEventListener("click", () => {
  mobileImage2.classList.add("translate-y-0", "opacity-100");
  heroText1.classList.add("hidden");
  heroText2.classList.remove("hidden");
});
mobileLeftArrow.addEventListener("click", () => {
  mobileImage2.classList.remove("translate-y-0", "opacity-100");
  heroText1.classList.remove("hidden");
  heroText2.classList.add("hidden");
});

// MOBILE NAV
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close-btn");
const hamBtn = document.getElementById("ham-btn");

hamBtn.addEventListener("click", () => {
  menu.classList.remove("-translate-y-full", "opacity-0");
});
closeBtn.addEventListener("click", () => {
  menu.classList.add("-translate-y-full", "opacity-0");
});
