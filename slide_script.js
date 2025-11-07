const carousel = document.querySelector(".carousel");
let isPaused = false;


carousel.addEventListener("mouseenter", () => {
  carousel.style.animationPlayState = "paused";
  isPaused = true;
});
carousel.addEventListener("mouseleave", () => {
  carousel.style.animationPlayState = "running";
  isPaused = false;
});


carousel.addEventListener("animationiteration", () => {
  carousel.style.animation = "none";
  carousel.offsetHeight; 
  carousel.style.animation = "scrollLoop 12s linear infinite";
});