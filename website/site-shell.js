/* Agent Skills Suite — Socle partagé : Dock organique à pastille liquide + transition fluide clair/sombre.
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
    window.addEventListener('studio-change',syncThemeBtn);
    themeBtn.addEventListener('click', () => toggleTheme(themeBtn));
  }

  /* ---------- 2. Encoche de navigation (pastille liquide + effet loupe en cloche + clavier) ---------- */
  const dock = document.querySelector('[data-site-dock]');
  if (dock) {
    const notch = dock.querySelector('.dock-notch') || dock;
    const bgSvg = notch.querySelector('.dock-notch-bg');
    const bgPath = notch.querySelector('.dock-notch-path');
    const items = [...notch.querySelectorAll('.dock-item')];
    const focusables = [...items, ...(themeBtn ? [themeBtn] : [])];
    const tiles = items.map((el) => el.querySelector('.dock-tile'));
    const blob = notch.querySelector('.dock-blob');
    const blobHome = notch.querySelector('.dock-blob-home');
    const activeItem = () => notch.querySelector('.dock-item[aria-current="page"]');
    const bell = (d, range) => (d >= range ? 0 : (1 + Math.cos((Math.PI * d) / range)) / 2);

    let hoverItem = null;
    let pointerX = null;
    let curX = 0;
    let curW = 0;
    let tarX = 0;
    let tarW = 0;
    const curS = items.map(() => 1);
    const tarS = items.map(() => 1);
    let visible = false;
    let raf = 0;
    let last = 0;

    function boxFor(item) {
      return { x: item.offsetLeft, w: item.offsetWidth };
    }

    function placeHomeBlob() {
      if (!blobHome) return;
      const act = activeItem();
      if (!act) {
        blobHome.style.opacity = '0';
        return;
      }
      const b = boxFor(act);
      blobHome.style.opacity = '1';
      blobHome.style.width = `${b.w.toFixed(1)}px`;
      blobHome.style.transform = `translate3d(${b.x.toFixed(1)}px, 0, 0)`;
    }

    function snapTo(item) {
      placeHomeBlob();
      if (blob) {
        if (!item) {
          visible = false;
          blob.style.opacity = '0';
        } else {
          const b = boxFor(item);
          curX = tarX = b.x;
          curW = tarW = b.w;
          visible = true;
          blob.style.opacity = '1';
          blob.style.width = `${curW.toFixed(1)}px`;
          blob.style.transform = `translate3d(${curX.toFixed(1)}px, 0, 0)`;
        }
      }
      tiles.forEach((tile, i) => {
        curS[i] = tarS[i] = 1;
        if (tile) tile.style.transform = '';
      });
    }

    function updateMagnification() {
      const reduced = reducedMotion();
      items.forEach((it, i) => {
        if (reduced || pointerX === null) {
          tarS[i] = 1;
          return;
        }
        const center = it.offsetLeft + it.offsetWidth / 2;
        const d = Math.abs(pointerX - center);
        tarS[i] = 1 + 0.34 * bell(d, 100);
      });
    }

    function moveBlobTo(item) {
      if (blob) {
        if (!item) {
          visible = false;
          blob.style.opacity = '0';
        } else {
          const b = boxFor(item);
          tarX = b.x;
          tarW = b.w;
          if (!visible || reducedMotion()) {
            snapTo(item);
            return;
          }
          blob.style.opacity = '1';
        }
      }
      if (!raf && !reducedMotion()) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      const dt = Math.min(48, now - last);
      last = now;
      const k = 1 - Math.exp(-dt / 42);
      const dx = tarX - curX;
      const dw = tarW - curW;
      const stepX = dx * k;
      let moving = Math.abs(dx) >= 0.25 || Math.abs(dw) >= 0.25;

      curX = Math.abs(dx) < 0.25 ? tarX : curX + stepX;
      curW = Math.abs(dw) < 0.25 ? tarW : curW + dw * k;

      if (blob) {
        const stretch = Math.abs(dx) < 0.25 ? 0 : Math.min(0.32, Math.abs(stepX) * 0.032);
        const sx = (1 + stretch).toFixed(3);
        const sy = (1 - stretch * 0.35).toFixed(3);
        blob.style.width = `${curW.toFixed(1)}px`;
        blob.style.transform = stretch > 0.005
          ? `translate3d(${curX.toFixed(1)}px, 0, 0) scale(${sx}, ${sy})`
          : `translate3d(${curX.toFixed(1)}px, 0, 0)`;
      }

      tiles.forEach((tile, i) => {
        const ds = tarS[i] - curS[i];
        if (Math.abs(ds) >= 0.005) {
          curS[i] += ds * k;
          moving = true;
        } else {
          curS[i] = tarS[i];
        }
        if (tile) {
          if (Math.abs(curS[i] - 1) < 0.005) tile.style.transform = '';
          else {
            const lift = (curS[i] - 1) * 14;
            tile.style.transform = `translateY(${-lift.toFixed(2)}px) scale(${curS[i].toFixed(3)})`;
          }
        }
      });

      raf = moving ? requestAnimationFrame(tick) : 0;
    }

    notch.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX - notch.getBoundingClientRect().left;
      updateMagnification();
      if (!raf && !reducedMotion()) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });

    items.forEach((it) => {
      it.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        hoverItem = it;
        moveBlobTo(it);
      });
      it.addEventListener('focus', () => {
        if (it.matches(':focus-visible')) moveBlobTo(it);
      });
    });

    notch.addEventListener('pointerleave', () => {
      hoverItem = null;
      pointerX = null;
      updateMagnification();
      moveBlobTo(activeItem());
    });

    dock.addEventListener('keydown', (e) => {
      const idx = focusables.indexOf(document.activeElement);
      if (idx < 0) return;
      const n = focusables.length;
      const next = { ArrowRight: (idx + 1) % n, ArrowLeft: (idx - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      focusables[next].focus();
    });

    function updateNotchShape() {
      if (!bgSvg || !bgPath) return;
      const w = Math.round(notch.offsetWidth);
      const h = Math.round(notch.offsetHeight);
      if (!w || !h) return;
      const rawS = window.innerWidth <= 520 ? 14 : 22;
      const s = Math.min(rawS, Math.floor(h * 0.4));
      const r = Math.min(window.innerWidth <= 520 ? 18 : 24, Math.floor(h - s));
      const totalW = w + 2 * s;
      bgSvg.style.width = `${totalW}px`;
      bgSvg.style.height = `${h}px`;
      bgSvg.style.left = `${-s}px`;
      bgSvg.setAttribute('viewBox', `0 0 ${totalW} ${h}`);
      const d = `M 0 ${h} A ${s} ${s} 0 0 0 ${s} ${h - s} L ${s} ${r} A ${r} ${r} 0 0 1 ${s + r} 0 L ${s + w - r} 0 A ${r} ${r} 0 0 1 ${s + w} ${r} L ${s + w} ${h - s} A ${s} ${s} 0 0 0 ${totalW} ${h} Z`;
      bgPath.setAttribute('d', d);
      notch.classList.add('has-svg');
    }

    const syncDock = () => {
      updateNotchShape();
      snapTo(hoverItem || activeItem());
    };
    window.addEventListener('resize', syncDock);
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(updateNotchShape).observe(notch);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncDock);
    syncDock();
  }
})();
