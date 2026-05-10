/* effects.js — Ambient visual effects (lightweight, GPU-friendly) */

(function () {
  'use strict';

  // ─── AMBIENT PARTICLE FIELD ──────────────────────────────────
  // Only on hero/index page — tiny floating specks
  const heroSection = document.getElementById('hero');
  if (!heroSection) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    opacity: 0.5;
  `;
  heroSection.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width = heroSection.offsetWidth;
    H = canvas.height = heroSection.offsetHeight;
  }

  function initParticles() {
    particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -(Math.random() * 0.2 + 0.05),
      opacity: Math.random() * 0.4 + 0.1,
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 232, ${p.opacity})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      p.opacity += (Math.random() - 0.5) * 0.008;
      p.opacity = Math.max(0.05, Math.min(0.5, p.opacity));

      if (p.y < -10) p.y = H + 10;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
    });

    requestAnimationFrame(drawParticles);
  }

  resize();
  initParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  }, { passive: true });

})();
