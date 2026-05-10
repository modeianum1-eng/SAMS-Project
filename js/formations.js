/* formations.js */

// ─── TABS ──────────────────────────────────────────
(function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.formation-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) {
        target.classList.add('active');

        // Re-trigger reveal animations
        target.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 50);
        });
      }
    });
  });
})();

// ─── ACCORDION ──────────────────────────────────────────
(function initAccordion() {
  document.querySelectorAll('.module-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.module-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.module-item').forEach(i => i.classList.remove('open'));

      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });
})();
