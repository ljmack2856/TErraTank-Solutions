// ui.js
// Hides the floating WhatsApp button when the main CTA band
// is visible in the viewport — prevents two competing WhatsApp
// calls-to-action appearing simultaneously.
// Loaded on every page that has both elements.

document.addEventListener("DOMContentLoaded", function () {
  const floatBtn = document.querySelector(".whatsapp-float");
  const ctaBand  = document.querySelector(".cta-band");

  if (!floatBtn || !ctaBand) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          floatBtn.style.opacity      = "0";
          floatBtn.style.pointerEvents = "none";
        } else {
          floatBtn.style.opacity      = "1";
          floatBtn.style.pointerEvents = "auto";
        }
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(ctaBand);
});