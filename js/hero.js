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

  function resetProgress() {
    if (!progressBar || reducedMotion) return;
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    void progressBar.offsetWidth; // force reflow
    progressBar.style.transition = `width ${intervalMs}ms linear`;
    progressBar.style.width = '100%';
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