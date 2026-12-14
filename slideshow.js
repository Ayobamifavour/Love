const slides = document.querySelectorAll(".portrait img, .bgslide");
const half = slides.length / 2;
let i = 0;
setInterval(() => {
  slides.forEach(s => s.classList.remove("on"));
  i = (i + 1) % half;
  slides[i].classList.add("on");
  slides[half + i].classList.add("on");
}, 5000);
