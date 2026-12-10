/* Agent Skills Suite — Socle partagé : Dock organique flottant + transition fluide clair/sombre.
   Zéro dépendance, interruption immédiate sur mouvement réduit. */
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
    themeBtn.setAttribute('data-mode', t);
    themeBtn.setAttribute('aria-checked', String(t === 'dark'));
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    const lbl = themeBtn.querySelector('.dock-lbl');
    if (lbl) lbl.textContent = t === 'dark' ? 'Clair' : 'Sombre';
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
    themeBtn.addEventListener('click', () => toggleTheme(themeBtn));
  }

  /* ---------- 2. Dock organique flottant (grossissement GPU par courbe en cloche) ---------- */
  const dock = document.querySelector('[data-site-dock]');
  if (dock) {
    const items = [...dock.querySelectorAll('.dock-item')];
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const bell = (d, range) => (d >= range ? 0 : (1 + Math.cos(Math.PI * d / range)) / 2);

    const state = items.map((el) => ({ el, f: 0, target: 0 }));
    let pointerX = null;
    let raf = 0;
    let last = 0;

    function measureTargets() {
      const mobile = window.innerWidth < 640 || reducedMotion() || !finePointer;
      if (mobile || pointerX === null) {
        state.forEach((s) => { s.target = 0; });
        return;
      }
      const range = 148;
      state.forEach((s) => {
        const r = s.el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        s.target = bell(Math.abs(pointerX - cx), range);
      });
    }

    function tick(now) {
      const dt = Math.min(48, now - last);
      last = now;
      const k = 1 - Math.exp(-dt / 55);
      let moving = false;

      for (const s of state) {
        const diff = s.target - s.f;
        if (Math.abs(diff) < 0.004) s.f = s.target;
        else { s.f += diff * k; moving = true; }

        if (s.f <= 0.001) {
          s.el.style.transform = '';
          s.el.style.zIndex = '';
        } else {
          const lift = -9 * s.f;
          const scale = 1 + 0.22 * s.f;
          s.el.style.transform = `translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(3)})`;
          s.el.style.zIndex = s.f > 0.45 ? '2' : '1';
        }
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    }

    function schedule() {
      measureTargets();
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    dock.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      schedule();
    });

    dock.addEventListener('pointerleave', () => {
      pointerX = null;
      schedule();
    });

    dock.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx < 0) return;
      const n = items.length;
      const next = { ArrowRight: (idx + 1) % n, ArrowLeft: (idx - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      items[next].focus();
    });
  }
})();
