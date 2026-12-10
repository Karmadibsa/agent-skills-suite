/* Menu goutte (Liquid Design / Metaballs) — sans dépendance.
   Synchronise les gouttes du calque #gm-goo avec les vrais boutons accessibles.
   Options sur [data-gooey-menu] :
   - data-dir="fan|up|right" (direction d'ouverture, défaut "fan")
   - data-fusion="low|medium|high" (intensité de la tension de surface)
   - variable CSS --gm-spread (rayon d'écartement en px, défaut 74px) */
(() => {
  const FUSION_MAP = {
    low: { std: '6', matrix: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8' },
    medium: { std: '10', matrix: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10' },
    high: { std: '13', matrix: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11' },
  };

  function initGooey(wrap) {
    const stage = wrap.querySelector('.gm-stage');
    const main = wrap.querySelector('.gm-main');
    const sats = [...wrap.querySelectorAll('.gm-sat')];
    const blobs = [...wrap.querySelectorAll('.gm-blob-sat')];
    const blurEl = wrap.querySelector('feGaussianBlur');
    const matrixEl = wrap.querySelector('feColorMatrix');
    if (!stage || !main || !sats.length) return;

    function applyGeometry() {
      const dir = wrap.dataset.dir || 'fan';
      const spread = parseFloat(getComputedStyle(wrap).getPropertyValue('--gm-spread')) || 74;
      const fusion = FUSION_MAP[wrap.dataset.fusion || 'medium'] || FUSION_MAP.medium;
      if (blurEl) blurEl.setAttribute('stdDeviation', fusion.std);
      if (matrixEl) matrixEl.setAttribute('values', fusion.matrix);

      if (dir === 'up') {
        stage.style.setProperty('--gm-ox', '0px');
        stage.style.setProperty('--gm-oy', `${Math.round(spread * 1.05)}px`);
      } else if (dir === 'right') {
        const shift = innerWidth < 420 ? -Math.round(spread * 0.92) : -Math.round(spread * 1.05);
        stage.style.setProperty('--gm-ox', `${shift}px`);
        stage.style.setProperty('--gm-oy', '0px');
      } else {
        stage.style.setProperty('--gm-ox', '0px');
        stage.style.setProperty('--gm-oy', `${Math.round(spread * 0.45)}px`);
      }

      const n = sats.length;
      const stepFactor = innerWidth < 420 ? 0.64 : 0.72;
      sats.forEach((btn, i) => {
        let tx = 0;
        let ty = 0;
        if (dir === 'up') {
          ty = -(i + 1) * (spread * stepFactor);
        } else if (dir === 'right') {
          tx = (i + 1) * (spread * stepFactor);
        } else {
          const span = Math.PI * 0.72;
          const start = -Math.PI / 2 - span / 2;
          const angle = n > 1 ? start + (span * i) / (n - 1) : -Math.PI / 2;
          tx = Math.cos(angle) * spread;
          ty = Math.sin(angle) * spread;
        }
        btn.style.setProperty('--i', String(i));
        btn.style.setProperty('--tx', `${tx.toFixed(1)}px`);
        btn.style.setProperty('--ty', `${ty.toFixed(1)}px`);
        if (blobs[i]) {
          blobs[i].style.setProperty('--i', String(i));
          blobs[i].style.setProperty('--tx', `${tx.toFixed(1)}px`);
          blobs[i].style.setProperty('--ty', `${ty.toFixed(1)}px`);
        }
      });
    }

    function setOpen(next) {
      const open = Boolean(next);
      wrap.dataset.open = String(open);
      main.setAttribute('aria-expanded', String(open));
      sats.forEach((b) => { b.tabIndex = open ? 0 : -1; });
    }

    main.addEventListener('click', () => setOpen(wrap.dataset.open !== 'true'));

    sats.forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.getAttribute('aria-label') || 'Action';
        setOpen(false);
        main.focus();
        wrap.dispatchEvent(new CustomEvent('gooey:select', { bubbles: true, detail: { label } }));
      });
    });

    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.dataset.open === 'true') {
        e.preventDefault();
        setOpen(false);
        main.focus();
      }
    });

    document.addEventListener('pointerdown', (e) => {
      if (wrap.dataset.open === 'true' && !wrap.contains(e.target)) setOpen(false);
    });

    new MutationObserver(applyGeometry).observe(wrap, {
      attributes: true,
      attributeFilter: ['data-dir', 'data-fusion', 'style'],
    });
    window.addEventListener('ass:customize', applyGeometry);
    window.addEventListener('resize', applyGeometry);

    applyGeometry();
    setOpen(wrap.dataset.open === 'true');
  }

  document.querySelectorAll('[data-gooey-menu]').forEach(initGooey);
})();
