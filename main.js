/* رامى عادل عبد الكريم — site behaviour
   Theme toggle (remembered), reading progress, scroll reveals, active nav link. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'ramy-theme';
  var THEME_COLORS = { light: '#fbf7ef', dark: '#08130f' };

  /* ---------------- theme ---------------- */
  var themeBtn = document.getElementById('themeToggle');
  var themeColor = document.getElementById('themeColor');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي');
    }
    if (themeColor) themeColor.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  }

  /* ---------------- reading progress ---------------- */
  var bar = document.querySelector('.progress span');
  function updateProgress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var pct = h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0;
    bar.style.width = pct + '%';
  }

  /* ---------------- sticky topbar ---------------- */
  var topbar = document.getElementById('topbar');
  function updateTopbar() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', (window.pageYOffset || 0) > 8);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateProgress();
      updateTopbar();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  updateProgress();
  updateTopbar();

  /* ---------------- reveals ---------------- */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- active nav ---------------- */
  var navLinks = [].slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
