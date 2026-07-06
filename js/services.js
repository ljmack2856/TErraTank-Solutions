// services.js
// Handles three behaviours on the services page:
// 1. Shows the sticky tab bar once the hero scrolls out of view
// 2. Highlights the correct tab as the visitor scrolls through sections
// 3. Smooth-scrolls to the correct section on tab click, accounting
//    for the combined height of the fixed site header and sticky tab bar

document.addEventListener("DOMContentLoaded", function () {

  const tabBar   = document.getElementById("svc-tab-bar");
  const hero     = document.getElementById("svc-hero-top");
  const tabs     = Array.from(document.querySelectorAll(".svc-tab"));
  const sections = ["tanks", "repair", "site-visit", "more"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (!tabBar || !hero || !tabs.length || !sections.length) return;

  // ── 1. Show / hide tab bar based on hero visibility ───────────

  const heroObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          tabBar.classList.remove("is-visible");
        } else {
          tabBar.classList.add("is-visible");
        }
      });
    },
    { threshold: 0 }
  );

  heroObserver.observe(hero);

  // ── 2. Scroll-spy: highlight the active tab ───────────────────

  // How much of a section needs to be visible before we consider
  // it "active" — 20% is a reliable threshold for tall sections
  const spyObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tabs.forEach(function (tab) {
            const isMatch = tab.dataset.section === id;
            tab.classList.toggle("is-active", isMatch);
            tab.setAttribute("aria-current", isMatch ? "true" : "false");
          });
        }
      });
    },
    {
      // rootMargin pushes the trigger point down by the combined
      // height of the site header (84px) + tab bar (~50px)
      rootMargin: "-134px 0px -50% 0px",
      threshold: 0
    }
  );

  sections.forEach(function (section) {
    spyObserver.observe(section);
  });

  // ── 3. Smooth scroll on tab click ────────────────────────────

  const HEADER_HEIGHT  = 84;  // matches --header-height in styles.css
  const TAB_BAR_HEIGHT = 50;  // approximate tab bar height
  const OFFSET         = HEADER_HEIGHT + TAB_BAR_HEIGHT + 16; // 16px breathing room

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = tab.dataset.section;
      const target   = document.getElementById(targetId);
      if (!target) return;

      const top = target.getBoundingClientRect().top + window.scrollY - OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // ── 4. Footer year ────────────────────────────────────────────

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});