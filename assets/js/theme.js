/* ============================================================
   ACMI — theme.js
   Dark / Light theme switcher
   - Injects toggle button into .nav-controls (separated from nav links)
   ============================================================ */

(function () {
  'use strict';

  /* 1. Apply saved theme before paint */
  var saved = localStorage.getItem('acmi-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  /* 2. Inject theme button into .nav-controls */
  function injectThemeBtn() {
    var controls = document.querySelector('.nav-controls');
    var target   = controls || document.querySelector('.navbar-nav');
    if (!target) return;

    var btn = document.createElement('button');
    btn.className = 'theme-btn';
    btn.id = 'themeToggle';
    btn.setAttribute('title', 'Toggle dark / light mode');
    btn.setAttribute('aria-label', 'Toggle theme');
    btn.innerHTML =
      '<i class="bi bi-moon-stars-fill icon-moon"></i>' +
      '<i class="bi bi-sun-fill icon-sun"></i>';

    target.appendChild(btn);
    btn.addEventListener('click', toggleTheme);
  }

  /* 3. Toggle */
  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('acmi-theme', next);
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  /* 4. DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectThemeBtn);
  } else {
    injectThemeBtn();
  }

})();
