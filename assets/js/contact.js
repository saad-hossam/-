/* ============================================================
   MedCore — contact.js
   ============================================================ */

/* ── FORM TABS ────────────────────────────────────────────── */
(function initFormTabs() {
  const tabs = document.querySelectorAll('.ft-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
})();

/* ── FAQ ACCORDION ────────────────────────────────────────── */
(function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
})();

/* ── FORM SUBMIT ──────────────────────────────────────────── */
(function initForms() {
  document.querySelectorAll('[data-contact-form]').forEach(form => {
    const btn = form.querySelector('[data-submit-btn]');
    if (!btn) return;

    btn.addEventListener('click', () => {
      // Basic validation — check required inputs
      let valid = true;
      form.querySelectorAll('[required]').forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#e74c3c';
          input.addEventListener('input', () => input.style.borderColor = '', { once: true });
        }
      });
      if (!valid) return;

      // Show loading
      const origContent = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span>Sending…</span> <i class="bi bi-arrow-repeat spin"></i>`;

      // Simulate send
      setTimeout(() => {
        btn.innerHTML = origContent;
        btn.disabled = false;
        // Show success
        const panel = form.closest('.form-panel');
        const success = panel ? panel.querySelector('.form-success') : null;
        if (success) {
          form.style.display = 'none';
          success.style.display = 'block';
        } else {
          alert(document.documentElement.lang === 'ar'
            ? 'شكرًا! سنتواصل معك قريبًا.'
            : 'Thank you! We will be in touch shortly.');
        }
      }, 1800);
    });
  });
})();

/* ── SCROLL REVEAL ────────────────────────────────────────── */
(function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up, .reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));
})();

/* ── HIGHLIGHT TODAY'S HOURS ──────────────────────────────── */
(function highlightToday() {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = days[new Date().getDay()];
  document.querySelectorAll('.hours-row').forEach(row => {
    const dayEl = row.querySelector('.day');
    if (dayEl && dayEl.textContent.trim() === today) row.classList.add('today');
  });
})();

/* Spin animation for loading button */
const style = document.createElement('style');
style.textContent = `
  @keyframes spin { to { transform: rotate(360deg); } }
  .spin { display: inline-block; animation: spin 0.8s linear infinite; }
`;
document.head.appendChild(style);
