// analytics.js
// GA4 doesn't auto-track tel: links (Enhanced Measurement's "Outbound
// clicks" only fires for links to a different domain, which covers our
// wa.me WhatsApp links but not tel: links). This file explicitly tracks
// both, so "click_call" and "click_whatsapp" events are captured
// reliably and consistently, rather than depending on partial defaults.
//
// Each event carries a link_location label so the two counts can be
// broken down by where on the page the click happened (floating button,
// CTA band, footer, contact page prefill buttons, etc.) rather than
// just a single flat total per page.

document.addEventListener("DOMContentLoaded", function () {
  if (typeof gtag !== "function") return;

  function labelFor(link) {
    if (link.classList.contains("whatsapp-float")) return "floating_button";
    if (link.classList.contains("btn-cta-primary")) return "cta_band";
    if (link.classList.contains("btn-cta-secondary")) return "cta_band";
    if (link.classList.contains("prefill-primary")) return "contact_prefill_new_tank";
    if (link.classList.contains("prefill-secondary")) return "contact_prefill_repair";
    if (link.classList.contains("detail-value")) return "contact_details_list";
    if (link.closest(".footer-contact")) return "footer";
    return "other";
  }

  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener("click", function () {
      gtag("event", "click_call", {
        link_location: labelFor(link),
        page_path: window.location.pathname
      });
    });
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener("click", function () {
      gtag("event", "click_whatsapp", {
        link_location: labelFor(link),
        page_path: window.location.pathname
      });
    });
  });
});