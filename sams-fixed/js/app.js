/* app.js */

// ─── CURSOR ──────────────────────────────────────────
const cursor = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }
});

function animateCursorRing() {
  if (cursorRing) {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
  }
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// ─── LOADER ──────────────────────────────────────────
const loader = document.getElementById('loader');
const loaderBar = document.querySelector('.loader-bar');
const loaderCount = document.querySelector('.loader-count');

function runLoader() {
  if (!loader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(dismissLoader, 300);
    }
    if (loaderBar) loaderBar.style.width = progress + '%';
    if (loaderCount) loaderCount.textContent = Math.floor(progress).toString().padStart(3, '0');
  }, 80);
}

function dismissLoader() {
  if (!loader) return;

  loader.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1)';
  loader.style.opacity = '0';

  setTimeout(() => {
    loader.style.display = 'none';
    revealHero();
  }, 600);
}

// ─── HERO REVEAL ──────────────────────────────────────────
function revealHero() {
  const eyebrow = document.querySelector('.hero-eyebrow');
  const title = document.querySelector('.hero-title');
  const sub = document.querySelector('.hero-sub');
  const actions = document.querySelector('.hero-actions');
  const scrollHint = document.querySelector('.hero-scroll-hint');

  const items = [eyebrow, title, sub, actions, scrollHint].filter(Boolean);
  const delays = [0, 100, 250, 380, 500];

  items.forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, delays[i]);
  });
}

// ─── NAV SCROLL ──────────────────────────────────────────
const nav = document.querySelector('nav');

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ─── SCROLL REVEAL ──────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ─── TIMELINE REVEAL ──────────────────────────────────────────
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }, parseInt(delay));
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.timeline-item').forEach(el => {
  timelineObserver.observe(el);
});

// ─── COUNTER ANIMATION ──────────────────────────────────────────
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = target * ease;

    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      if (!isNaN(target)) animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ─── INIT ──────────────────────────────────────────
runLoader();
