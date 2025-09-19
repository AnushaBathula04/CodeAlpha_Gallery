const gallery = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

gallery.forEach((img, index) => {
  img.addEventListener("click", () => {
    openLightbox(index);
  });
});

function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = "flex";
  lightboxImg.src = gallery[index].src;
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function changeSlide(step) {
  currentIndex += step;
  if (currentIndex < 0) currentIndex = gallery.length - 1;
  if (currentIndex >= gallery.length) currentIndex = 0;
  lightboxImg.src = gallery[currentIndex].src;
}

// Filtering function
function filterSelection(category) {
  let items = document.querySelectorAll(".filter");
  items.forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// Default filter
filterSelection("all");