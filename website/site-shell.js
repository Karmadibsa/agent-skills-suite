/* Bascule de thème partagée, sans animation en mode mouvement réduit. */
(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const currentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  /* ---------- 1. Bascule de thème fluide (View Transition circulaire + repli fondu) ---------- */
  const themeBtn = document.getElementById('theme-toggle');

  function syncThemeBtn() {
    if (!themeBtn) return;
    const t = currentTheme();
    themeBtn.setAttribute('aria-checked', String(t === 'dark'));
    themeBtn.title = t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre';
    themeBtn.hidden = false;
  }

  function applyTheme(next) {
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    try { localStorage.setItem('ass-theme', next); } catch (_) {}
    syncThemeBtn();
    window.dispatchEvent(new CustomEvent('ass:theme-change', { detail: { theme: next } }));
  }

  let fadeTimer = null;
  function runFadeTheme(next) {
    clearTimeout(fadeTimer);
    root.classList.add('theme-fading');
    applyTheme(next);
    fadeTimer = setTimeout(() => root.classList.remove('theme-fading'), 440);
  }

  function toggleTheme(triggerEl) {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    if (reducedMotion() || document.visibilityState === 'hidden') {
      applyTheme(next);
      return;
    }

    if (typeof document.startViewTransition === 'function') {
      const rect = triggerEl ? triggerEl.getBoundingClientRect() : null;
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight - 40;
      const maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));

      root.dataset.themeAnim = '1';
      let vt;
      try {
        vt = document.startViewTransition(() => applyTheme(next));
      } catch (_) {
        delete root.dataset.themeAnim;
        runFadeTheme(next);
        return;
      }

      vt.ready
        .then(() => {
          try {
            root.animate(
              { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${Math.ceil(maxR)}px at ${cx}px ${cy}px)`] },
              { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
            );
          } catch (_) {}
        })
        .catch(() => {});

      vt.finished.finally(() => {
        delete root.dataset.themeAnim;
      });
      return;
    }

    runFadeTheme(next);
  }

  if (themeBtn) {
    syncThemeBtn();
    window.addEventListener('studio-change',syncThemeBtn);
    themeBtn.addEventListener('click', () => toggleTheme(themeBtn));
  }
})();
