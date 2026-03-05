/* ============================================================
   MedCore — about.js
   ============================================================ */

/* ── NUMBER COUNTERS ──────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function animate(el) {
    const target   = +el.dataset.counter;
    const suffix   = el.dataset.suffix || '';
    const duration = 2200;
    const step     = duration / 60;
    let   current  = 0;
    const inc      = target / (duration / step);

    const t = setInterval(() => {
      current += inc;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(t);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, step);
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });

  counters.forEach(el => obs.observe(el));
})();

/* ── SCROLL REVEAL ────────────────────────────────────────── */
(function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up, .reveal, .reveal-left, .reveal-right')
    .forEach(el => obs.observe(el));
})();
