/* ═══════════════════════════════════════
   ANCIENT WISDOM — SHARED SCRIPTS
═══════════════════════════════════════ */

/* ── Nav scroll effect ── */
(function () {
  const nav = document.querySelector('.topnav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }
})();

/* ── Appearance Panel ── */
(function () {
  const body = document.body;

  function applyTextSize(v) {
    body.classList.remove('text-small', 'text-standard', 'text-large');
    body.classList.add('text-' + v);
  }

  function applyWidth(v) {
    body.classList.toggle('wide', v === 'wide');
  }

  function applyTheme(v) {
    body.classList.remove('light', 'dark');
    body.classList.add(v);
  }

  document.querySelectorAll('input[name="textSize"]').forEach(input => {
    input.addEventListener('change', () => {
      applyTextSize(input.value);
      localStorage.setItem('aw_textSize', input.value);
    });
  });

  document.querySelectorAll('input[name="width"]').forEach(input => {
    input.addEventListener('change', () => {
      applyWidth(input.value);
      localStorage.setItem('aw_width', input.value);
    });
  });

  document.querySelectorAll('input[name="theme"]').forEach(input => {
    input.addEventListener('change', () => {
      applyTheme(input.value);
      localStorage.setItem('aw_theme', input.value);
    });
  });

  /* Load saved settings on page ready */
  window.addEventListener('DOMContentLoaded', () => {
    const textSize = localStorage.getItem('aw_textSize') || 'standard';
    const width    = localStorage.getItem('aw_width')    || 'standard';
    const theme    = localStorage.getItem('aw_theme')    || 'dark';

    applyTextSize(textSize);
    applyWidth(width);
    applyTheme(theme);

    const tsEl = document.querySelector(`input[name="textSize"][value="${textSize}"]`);
    const wEl  = document.querySelector(`input[name="width"][value="${width}"]`);
    const thEl = document.querySelector(`input[name="theme"][value="${theme}"]`);

    if (tsEl) tsEl.checked = true;
    if (wEl)  wEl.checked  = true;
    if (thEl) thEl.checked = true;
  });
})();

/* ── Entrance animations (IntersectionObserver) ── */
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();