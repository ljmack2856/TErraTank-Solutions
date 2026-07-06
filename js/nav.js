// Mobile nav toggle — opens/closes the dropdown nav and animates
// the hamburger icon into an X. Keeps aria-expanded in sync for
// screen readers.

document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");

  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close the menu automatically if the viewport is resized back
  // to desktop width while the mobile menu happens to be open.
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggleBtn.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
});