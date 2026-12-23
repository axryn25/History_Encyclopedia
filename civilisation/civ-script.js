/* ═══════════════════════════════════════════
   civ-script.js — Civilisation Section JS
   Scroll reveals · Nav highlights · Transitions
═══════════════════════════════════════════ */

(function () {

  /* ── SCROLL PROGRESS BAR ── */
  const bar = document.getElementById('scroll-bar');
  if (bar) {
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (Math.min(1, window.scrollY / max) * 100) + '%';
    }, { passive: true });
  }

  /* ── HERO CONTENT ENTRANCE ── */
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => heroContent.classList.add('visible'), 120);
  }

  /* ── SCROLL REVEAL (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll('.civ-block');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── ACTIVE SECTION TAB ── */
  const tabs = document.querySelectorAll('.sec-tab');
  const sectionIds = [...tabs].map(t => t.getAttribute('href').replace('#', '')).filter(Boolean);

  window.addEventListener('scroll', () => {
    let current = sectionIds[0] || '';
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 160) current = id;
    });
    tabs.forEach(t => {
      t.classList.toggle('active', t.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  /* ── PAGE TRANSITION ── */
  const veil = document.getElementById('page-veil');

  function navigateTo(url) {
    if (!veil) { window.location.href = url; return; }
    veil.classList.add('show');
    setTimeout(() => { window.location.href = url; }, 460);
  }

  // Intercept local links
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(href);
    });
  });

  // Fade in on arrival
  if (veil) {
    veil.style.opacity = '1';
    veil.style.transition = 'none';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.style.transition = 'opacity 0.55s ease';
        veil.style.opacity = '0';
      });
    });
  }

  /* ── IMAGE LAZY TINT (sepia on load) ── */
  document.querySelectorAll('.img-full img').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.6s ease';
    const show = () => { img.style.opacity = '1'; };
    if (img.complete) show();
    else img.addEventListener('load', show);
  });

  /* ── SMOOTH SCROLL for section tabs ── */
  document.querySelectorAll('.sec-tab[href^="#"]').forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(tab.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

})();
