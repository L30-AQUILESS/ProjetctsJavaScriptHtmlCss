const slides = [...document.querySelectorAll(".item")];
const nextButton = document.querySelector("#next");
const previousButton = document.querySelector("#prev");

let activeIndex = 0;

function showSlide(index) {
  slides[activeIndex].classList.remove("active");
  slides[activeIndex].setAttribute("aria-hidden", "true");

  activeIndex = (index + slides.length) % slides.length;

  slides[activeIndex].classList.add("active");
  slides[activeIndex].setAttribute("aria-hidden", "false");
}

nextButton.addEventListener("click", () => showSlide(activeIndex + 1));
previousButton.addEventListener("click", () => showSlide(activeIndex - 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    showSlide(activeIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    showSlide(activeIndex - 1);
  }
});
