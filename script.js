/* ===========================
   LOADING SCREEN FADE OUT PREMIUM
=========================== */
window.addEventListener("load", () => {
  const loader = document.getElementById("loadingScreen");
  setTimeout(() => {
    loader.classList.add("fadeOut");
    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 500);
});

/* ===========================
   MENU SLIDE MOBILE
=========================== */
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
let menuOpened = false;

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  navMenu.style.right = "0";
  menuBtn.style.display = "none";
  menuOpened = true;
});

document.addEventListener("click", (e) => {
  if (menuOpened && !navMenu.contains(e.target)) {
    closeMenu();
  }
});

function closeMenu() {
  navMenu.style.right = "-300px";
  menuBtn.style.display = "inline-block";
  menuOpened = false;
}

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

/* ===========================
   SLIDER OTOMATIS PREMIUM
=========================== */
const track = document.querySelector(".carousel-track");
let slideIndex = 0;

function nextSlide() {
  const slideCount = track.children.length;
  slideIndex = (slideIndex + 1) % slideCount;
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

setInterval(nextSlide, 3000);

/* ===========================
   SCROLL ANIMATION (OPTIMIZED with IntersectionObserver)
=========================== */
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("showPop");
    }
  });
}, { threshold: 0.1 });

sections.forEach(sec => observer.observe(sec));

/* ===========================
   ERROR HANDLING UNTUK GAMBAR
=========================== */
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.src = "https://via.placeholder.com/200x150?text=Gambar+Error"; // Placeholder jika gambar gagal dimuat
  });
});

/* ===========================
   FULLSCREEN IMAGE VIEWER
=========================== */
const popup = document.getElementById("imgPopup");
const popupImg = document.getElementById("popupImg");
const closePopup = document.getElementById("closePopup");

// Buka gambar full ketika gambar diklik
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("click", () => {
    popupImg.src = img.src;
    popup.classList.add("show");
  });
});

// Tutup popup jika tombol X ditekan
closePopup.addEventListener("click", () => {
  popup.classList.remove("show");
});

// Tutup popup jika klik background
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("show");
  }
});

