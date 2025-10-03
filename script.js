const infoBtn = document.getElementById("info-btn");
const textInfo = document.getElementById("text-info");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("overlay");

function openPopup() {
  textInfo.classList.add("show");
  overlay.style.display = "block";
  setTimeout(() => (overlay.style.opacity = "1"), 10);
}

function closePopup() {
  textInfo.classList.remove("show");
  overlay.style.opacity = "0";
  setTimeout(() => (overlay.style.display = "none"), 300);
}

infoBtn.addEventListener("click", openPopup);

closeBtn.addEventListener("click", closePopup);

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    closePopup();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && textInfo.classList.contains("show")) {
    closePopup();
  }
});

let swiper = new Swiper(".swiper", {
  slidesPerView: "auto",
  spaceBetween: 15,
  centeredSlides: true,
  loop: true,
  speed: 600,
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 100,
    modifier: 2,
    slideShadows: false,
  },
  navigation: {
    nextEl: ".btn2",
    prevEl: ".btn1",
  },
  breakpoints: {
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});
