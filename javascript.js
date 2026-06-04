const navbar = document.getElementById("navbar");
const revealItems = document.querySelectorAll(".reveal");
let previousScrollY = window.scrollY;

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function updateNavbar() {
  const currentScrollY = window.scrollY;
  navbar.classList.toggle("scrolled", currentScrollY > 12);

  if (currentScrollY > previousScrollY && currentScrollY > 180) {
    navbar.classList.add("hidden-nav");
  } else {
    navbar.classList.remove("hidden-nav");
  }

  previousScrollY = currentScrollY;
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// Start videos only when they are near the viewport. This keeps the page smoother on slower laptops.
const videos = document.querySelectorAll(".media-frame video");
const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.35 }
);

videos.forEach((video) => videoObserver.observe(video));
