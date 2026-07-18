document.addEventListener("DOMContentLoaded", function () {
  const slider = document.getElementById("hero-slider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const progressBar = document.getElementById("hero-progress-bar");
  const prevBtn = document.getElementById("slide-prev");
  const nextBtn = document.getElementById("slide-next");
  const headlineEl = document.getElementById("hero-headline");
  const subheadEl = document.getElementById("hero-subhead");

  const intervalMs = 6000;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const slideContent = [
    {
      headline: 'Built Below Ground.<br><span>Built to Last.</span>',
      subhead: "Reinforced underground water tanks, engineered for Kenya's soil and climate."
    },
    {
      headline: 'Engineered for<br><span>Every Soil Type.</span>',
      subhead: "From clay to rocky terrain, every tank is built for the ground it sits in."
    },
    {
      headline: 'Capacity That<br><span>Fits Your Need.</span>',
      subhead: "Residential, farm, and institutional sizes — built to your storage requirements."
    },
    {
      headline: 'Sealed, Secure,<br><span>Water-Ready.</span>',
      subhead: "Waterproof membrane lining on every tank — no leaks, no compromises."
    }
  ];

  let current = 0;
  let timer = null;

  // Slides 1-3 hold their images in data-bg rather than background-image
  // so they don't compete on the network with the critical first-slide
  // image, CSS, and fonts during initial load. Filled in once the page
  // has finished loading, well before the 6s autoplay interval would
  // reveal them.
  function loadDeferredSlideImages() {
    slides.forEach((slide) => {
      const imgDiv = slide.querySelector('.slide-image[data-bg]');
      if (imgDiv) {
        imgDiv.style.backgroundImage = `url('${imgDiv.dataset.bg}')`;
        imgDiv.removeAttribute('data-bg');
      }
    });
  }
  if (document.readyState === 'complete') {
    loadDeferredSlideImages();
  } else {
    window.addEventListener('load', loadDeferredSlideImages, { once: true });
  }

  function resetProgress() {
    if (!progressBar || reducedMotion) return;
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    // Two rAFs (instead of reading offsetWidth) let the browser commit
    // the '0%' style on its own paint schedule rather than forcing a
    // synchronous layout recalculation right now.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${intervalMs}ms linear`;
        progressBar.style.width = '100%';
      });
    });
  }

  function goTo(index) {
    slides[current].classList.remove("is-active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("is-active");

    const c = slideContent[current] || slideContent[0];
    if (headlineEl) headlineEl.innerHTML = c.headline;
    if (subheadEl) subheadEl.textContent = c.subhead;

    resetProgress();
  }

  function startAutoplay() {
    if (reducedMotion) return;
    stopAutoplay();
    resetProgress();
    timer = setInterval(() => goTo(current + 1), intervalMs);
  }

  function stopAutoplay() {
    if (timer) clearInterval(timer);
    if (progressBar) {
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
    }
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAutoplay(); });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);
  slider.addEventListener("focusout", startAutoplay);

  startAutoplay();
});