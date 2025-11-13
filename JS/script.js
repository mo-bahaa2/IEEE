// =======================
// Slideshow
// =======================
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Arrow events
rightArrow.addEventListener("click", nextSlide);
leftArrow.addEventListener("click", prevSlide);

// Dot navigation
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentSlide = i;
    showSlide(currentSlide);
  });
});


// =======================
// Add Button (plus → check)
// =======================
document.querySelectorAll(".btn-add").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("active");
  });
});

// =======================
// Like Button (heart toggle)
// =======================
document.querySelectorAll(".btn-like").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("active");
    this.setAttribute("aria-pressed", this.classList.contains("active"));
  });
});

// =======================
// Mobile Menu Toggle
// =======================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
