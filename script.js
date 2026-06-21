// Parallax enabling and mobile fallback
document.addEventListener("DOMContentLoaded", function () {
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const hero = document.querySelector(".hero");
  if (!hero) return;

  function updateBackground() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const rect = hero.getBoundingClientRect();
    const heroTop = scrollY + rect.top;
    const distance = scrollY - heroTop;
    const windowHeight = window.innerHeight;
    const heroHeight = rect.height;
    const move = Math.round(distance * 0.25);
    hero.style.backgroundPosition = `center calc(50% + ${move}px)`;
  }

  window.addEventListener(
    "scroll",
    function () {
      window.requestAnimationFrame(updateBackground);
    },
    { passive: true },
  );
  window.addEventListener("resize", function () {
    window.requestAnimationFrame(updateBackground);
  });
  updateBackground();

  if (!isTouch && window.innerWidth > 768) {
    document.body.classList.add("parallax-enabled");
  }
});
