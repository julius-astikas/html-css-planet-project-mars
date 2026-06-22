document.addEventListener("DOMContentLoaded", function () {
  const hero = document.querySelector(".hero");
  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".nav a, .button, .logo");

  function setActiveNavLink(targetId) {
    const navItems = document.querySelectorAll(".nav a");

    navItems.forEach(function (navItem) {
      navItem.classList.toggle(
        "active",
        navItem.getAttribute("href") === targetId,
      );
    });
  }

  // Slower smooth scroll
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (!targetId || !targetId.startsWith("#")) return;

      const targetSection = document.querySelector(targetId);

      if (!targetSection) return;

      event.preventDefault();

      if (window.location.hash) {
        setActiveNavLink(window.location.hash);
      }

      setActiveNavLink(targetId);
      history.pushState(null, "", targetId);

      const headerHeight = header.offsetHeight;
      const targetPosition =
        targetSection.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = 1200;
      let startTime = null;

      function animation(currentTime) {
        if (startTime === null) startTime = currentTime;

        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        window.scrollTo(0, startPosition + distance * ease);

        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      }

      requestAnimationFrame(animation);
    });
  });

  // Subtle hero zoom-out / rotate effect
  function updateHeroEffect() {
    if (!hero) return;

    const scrollY = window.pageYOffset;
    const heroHeight = hero.offsetHeight;
    const progress = Math.min(scrollY / heroHeight, 1);

    const scale = 1.75 - progress * 0.45;
    const rotate = progress * 14;
    const shift = progress * 80;

    hero.style.setProperty("--hero-scale", scale);
    hero.style.setProperty("--hero-rotate", `${rotate}deg`);
    hero.style.setProperty("--hero-shift", `${shift}px`);
  }

  window.addEventListener(
    "scroll",
    function () {
      requestAnimationFrame(updateHeroEffect);
    },
    { passive: true },
  );

  updateHeroEffect();

  // Gallery lightbox
  const galleryImages = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");

  galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
      lightboxImg.src = image.src;
      lightboxImg.alt = image.alt;
      lightbox.classList.add("open");
    });
  });

  lightboxClose.addEventListener("click", function () {
    lightbox.classList.remove("open");
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.classList.remove("open");
    }
  });
});
