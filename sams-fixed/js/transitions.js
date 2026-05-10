/* transitions.js — Page transitions & scroll choreography */

(function () {
  'use strict';

  // ─── PAGE TRANSITION ENGINE ──────────────────────────────────
  const overlay = document.querySelector('.page-transition');

  function navigateTo(href) {
    if (!overlay) { window.location.href = href; return; }

    overlay.style.transformOrigin = 'bottom';
    overlay.style.transition = 'transform 0.42s cubic-bezier(0.76, 0, 0.24, 1)';
    overlay.style.transform = 'scaleY(1)';

    setTimeout(() => {
      window.location.href = href;
    }, 420);
  }

  // Intercept internal links (same origin)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    if (link.target === '_blank') return;

    e.preventDefault();
    navigateTo(href);
  });

  // Page enter: wipe out overlay
  window.addEventListener('pageshow', () => {
    if (!overlay) return;
    overlay.style.transformOrigin = 'top';
    overlay.style.transition = 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)';
    overlay.style.transform = 'scaleY(0)';
  });

  // ─── SCROLL PROGRESS BAR ──────────────────────────────────
  const scrollBar = document.createElement('div');
  scrollBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 1px;
    background: linear-gradient(90deg, #0a84ff, #00d4e8);
    z-index: 999;
    width: 0%;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(scrollBar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    scrollBar.style.width = pct + '%';
  }, { passive: true });

  // ─── STAGGER OBSERVER ──────────────────────────────────
  const staggerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        staggerObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.stagger-parent').forEach(el => staggerObs.observe(el));

  // ─── PROGRESS BARS ──────────────────────────────────
  const progressObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-bar-fill');
        if (fill) {
          const pct = fill.dataset.pct || '100';
          fill.style.transform = `scaleX(${parseFloat(pct) / 100})`;
          fill.style.transition = 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        }
        progressObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.progress-bar-track').forEach(el => progressObs.observe(el));

  // ─── ANIME.JS NUMBER MORPH (if anime.js loaded) ──────────────
  if (typeof anime !== 'undefined') {
    // Hero title letter split
    const heroTitle = document.querySelector('.hero-title');
    // Already handled in app.js via CSS, skip duplicate

    // Metric cards entrance
    const metricCards = document.querySelectorAll('.metric-card');
    if (metricCards.length) {
      anime({
        targets: metricCards,
        translateY: [16, 0],
        opacity: [0, 1],
        delay: anime.stagger(80),
        duration: 600,
        easing: 'cubicBezier(0.16, 1, 0.3, 1)',
      });
    }

    // Timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            anime({
              targets: entry.target,
              translateX: [-24, 0],
              opacity: [0, 1],
              duration: 700,
              easing: 'cubicBezier(0.16, 1, 0.3, 1)',
            });
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      timelineItems.forEach(el => obs.observe(el));
    }

    // Formation cards entrance
    const formationCards = document.querySelectorAll('.formation-card');
    if (formationCards.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            anime({
              targets: entry.target,
              translateY: [32, 0],
              opacity: [0, 1],
              duration: 750,
              delay: parseInt(entry.target.dataset.delay || 0),
              easing: 'cubicBezier(0.16, 1, 0.3, 1)',
            });
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      formationCards.forEach(el => obs.observe(el));
    }
  }

  // ─── HOVER MAGNETIC EFFECT (subtle) ──────────────────────
  document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-2px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

})();
