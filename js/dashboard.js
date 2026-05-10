/* dashboard.js */

// ─── CHART ──────────────────────────────────────────
(function initChart() {
  const chart = document.querySelector('.chart-container');
  if (!chart) return;

  const data = [42, 67, 53, 81, 74, 58, 89, 76, 63, 91, 84, 77];
  const max = Math.max(...data);

  chart.innerHTML = data.map((val, i) => `
    <div class="chart-bar" title="${val} consultations">
      <div class="bar-fill" style="height:${(val / max) * 100}%; animation-delay:${i * 60}ms"></div>
    </div>
  `).join('');
})();

// ─── LIVE CLOCK ──────────────────────────────────────────
(function initClock() {
  const dateEl = document.querySelector('.dash-date strong');
  const timeEl = document.querySelector('.dash-date span');
  if (!dateEl || !timeEl) return;

  function update() {
    const now = new Date();
    const days = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
    const months = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];

    dateEl.textContent = `${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]}`;
    timeEl.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  update();
  setInterval(update, 1000);
})();

// ─── SIDEBAR ACTIVE ──────────────────────────────────────────
(function initSidebarActive() {
  const links = document.querySelectorAll('.sidebar-link');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href && current.includes(href.replace('../', '').split('.')[0])) {
      link.classList.add('active');
    }
  });

  // Dashboard link active by default on dashboard page
  const dashLink = document.querySelector('[data-link="dashboard"]');
  if (dashLink) dashLink.classList.add('active');
})();
