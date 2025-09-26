// main.js

// Album data (replace with your grandmother's travel photos)
const albums = {
  beijing: [
    "Travels/Beijing/b2.jpg",
    "Travels/Beijing/b3.jpg",
    "Travels/Beijing/b4.jpg",
    "Travels/Beijing/b5.jpg",
    "Travels/Beijing/b6.jpg",
    "Travels/Beijing/b7.jpg"
  ],
  seoul: [
    "Travels/Seoul/s2.jpg",
    "Travels/Seoul/s3.jpg",
    "Travels/Seoul/s4.jpg",
    "Travels/Seoul/s5.jpg",
    "Travels/Seoul/s6.jpg",
    "Travels/Seoul/s7.jpg"
  ],
  nj: [
    "Travels/New Jersey/nj2.jpg",
    "Travels/New Jersey/nj3.jpg",
    "Travels/New Jersey/nj4.jpg",
    "Travels/New Jersey/nj5.jpg",
    "Travels/New Jersey/nj6.jpg",
    "Travels/New Jersey/nj7.jpg"
  ]
};

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxThumbs = document.getElementById("lightbox-thumbs");

let currentAlbum = [];
let currentIndex = 0;

// Open lightbox when album is clicked
document.querySelectorAll(".album").forEach(album => {
  album.addEventListener("click", () => {
    const albumName = album.dataset.album;
    currentAlbum = albums[albumName];
    currentIndex = 0;
    openLightbox();
  });
});

function openLightbox() {
  lightbox.classList.add("show"); // add show class
  showImage(currentIndex);
  buildThumbnails();
}

function closeLightbox() {
  lightbox.classList.remove("show"); // remove show class
}

function showImage(index) {
  if (index < 0) index = currentAlbum.length - 1;
  if (index >= currentAlbum.length) index = 0;
  currentIndex = index;
  lightboxImg.src = currentAlbum[currentIndex];

  // Highlight active thumbnail
  document.querySelectorAll(".lightbox-thumbs img").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}

function buildThumbnails() {
  lightboxThumbs.innerHTML = "";
  currentAlbum.forEach((src, i) => {
    const thumb = document.createElement("img");
    thumb.src = src;
    thumb.addEventListener("click", () => showImage(i));
    lightboxThumbs.appendChild(thumb);
  });
}

// Controls
document.querySelector(".close").addEventListener("click", closeLightbox);
document.querySelector(".prev").addEventListener("click", () => showImage(currentIndex - 1));
document.querySelector(".next").addEventListener("click", () => showImage(currentIndex + 1));

// Close on background click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
