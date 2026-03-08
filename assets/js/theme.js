/* ============================================================
   ACMI — theme.js
   Dark / Light theme switcher
   - Reads from localStorage
   - Applies [data-theme] on <html>
   - Injects toggle button next to lang button in navbar
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. Apply saved theme IMMEDIATELY (before paint) ─────── */
  var saved = localStorage.getItem('acmi-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  /* ── 2. Build and inject toggle button ───────────────────── */
  function injectThemeBtn() {
    /* Find the navbar ul */
    var ul = document.querySelector('.navbar-nav');
    if (!ul) return;

    /* Create list item */
    var li = document.createElement('li');
    li.className = 'ms-1';
    li.style.display = 'flex';
    li.style.alignItems = 'center';

    /* Build button */
    var btn = document.createElement('button');
    btn.className = 'theme-btn';
    btn.setAttribute('id', 'themeToggle');
    btn.setAttribute('title', 'Toggle dark / light mode');
    btn.setAttribute('aria-label', 'Toggle theme');
    btn.innerHTML =
      '<i class="bi bi-moon-stars-fill icon-moon"></i>' +
      '<i class="bi bi-sun-fill icon-sun"></i>';

    li.appendChild(btn);
    ul.appendChild(li);

    btn.addEventListener('click', toggleTheme);
  }

  /* ── 3. Toggle logic ─────────────────────────────────────── */
  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('acmi-theme', next);

    /* Announce for screen-readers */
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  /* ── 4. Run after DOM ready ──────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectThemeBtn);
  } else {
    injectThemeBtn();
  }

})();
