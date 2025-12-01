// content_script.js
(() => {
  "use strict";

  // CSS selectors that match both the inner panel and its outer wrapper
  const SELECTORS = [
    ".database_expiration_panel",
    'div[style*="position: absolute"][style*="z-index: 1100"]',
    "div.d-flex.align-items-center.justify-content-center",
  ];

  function hidePanels() {
    SELECTORS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("opacity", "0", "important");
        el.style.setProperty("pointer-events", "none", "important");
      });
    });
  }

  // Initial run
  hidePanels();

  // Keep watching for dynamically added elements
  const observer = new MutationObserver(() => hidePanels());
  observer.observe(document.documentElement || document.body, {
    childList: true,
    subtree: true,
  });

  // Optionally, re-run every few seconds as a safety net
  setInterval(hidePanels, 2000);
})();
