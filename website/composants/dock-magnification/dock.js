/* Dock avec magnification — sans dépendance.
   Initialise chaque élément [data-dock]. Les éléments du dock sont de vrais <button class="dock-item">
   avec un aria-label : branchez vos actions sur leur événement « click » habituel.
   Options (attributs) : data-max (taille max sur ordinateur, 80), data-max-phone (64), data-range (portée en px, 140). */
(() => {
  const PROFILES = {
    desktop: { base: 48, gap: 8, slots: Infinity },
    phone: { base: 44, gap: 6, slots: 5 }, // 44 px = cible tactile minimale ; 5 places tiennent sur 320 px
  };
  const PHONE = matchMedia('(max-width: 560px)');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const SCRUB_THRESHOLD = 8; // px de glissement avant que le doigt « balaie » le dock
  const MORE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>';

  // Courbe en cloche : 1 sous le pointeur, 0 à `range` px et au-delà
  const bell = (d, range) => (d >= range ? 0 : (1 + Math.cos(Math.PI * d / range)) / 2);
  let uid = 0;

  function initDock(dock) {
    const all = [...dock.querySelectorAll('.dock-item')];
    const label = document.createElement('div');
    label.className = 'dock-label';
    label.setAttribute('aria-hidden', 'true');

    const panel = document.createElement('div');
    panel.className = 'dock-panel';
    panel.id = 'dock-panel-' + (++uid);
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'Autres éléments');
    panel.hidden = true;

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'dock-item';
    more.setAttribute('aria-label', 'Plus');
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-controls', panel.id);
    more.innerHTML = `<span class="dock-tile">${MORE_ICON}</span>`;
    more.hidden = true;
    dock.append(more);
    document.body.append(panel, label);

    let P;                  // profil actif
    let items = [];         // éléments visibles : { el, size, target }
    let pointerX = null;    // position du pointeur relative au centre du dock, ou null
    let activeIndex = -1;
    let touch = null;       // { id, x, y, scrubbing }
    let suppressUntil = 0;  // ignore le clic natif qui suit un balayage
    let raf = 0, last = 0;

    const maxSize = () => (PHONE.matches ? +dock.dataset.maxPhone || 64 : +dock.dataset.max || 80);
    const range = () => +dock.dataset.range || 140;
    // Distance mesurée par rapport à la position AU REPOS : sinon l'icône qui grossit
    // se déplace sous le pointeur et l'effet oscille.
    const restOffset = (i) => (i - (items.length - 1) / 2) * (P.base + P.gap);
    const center = () => { const r = dock.getBoundingClientRect(); return r.left + r.width / 2; };

    function layout() {
      P = PHONE.matches ? PROFILES.phone : PROFILES.desktop;
      dock.style.setProperty('--dock-base', P.base + 'px');
      dock.style.setProperty('--dock-gap', P.gap + 'px');
      closePanel(false);

      const overflow = all.length > P.slots;
      const keep = overflow ? P.slots - 1 : all.length;
      all.forEach((el, i) => { el.hidden = i >= keep; el.style.width = el.style.height = el.style.transform = ''; });
      more.hidden = !overflow;

      panel.replaceChildren(...all.slice(keep).map((src) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'dock-panel-item';
        const tile = src.querySelector('.dock-tile').cloneNode(true);
        const name = document.createElement('span');
        name.textContent = src.getAttribute('aria-label');
        b.append(tile, name);
        b.addEventListener('click', () => { closePanel(true); src.click(); });
        return b;
      }));

      items = [...all.slice(0, keep), ...(overflow ? [more] : [])].map((el) => ({ el, size: P.base, target: P.base }));
      items.forEach((it, i) => { it.el.tabIndex = i === 0 ? 0 : -1; });
      pointerX = null;
      update();
    }

    function update() {
      const reduced = REDUCED.matches;
      dock.dataset.reduced = reduced;
      let best = -1, bestD = Infinity;
      items.forEach((it, i) => {
        if (pointerX === null) { it.target = P.base; return; }
        const d = Math.abs(pointerX - restOffset(i));
        if (d < bestD) { bestD = d; best = i; }
        it.target = reduced ? P.base : P.base + (maxSize() - P.base) * bell(d, range());
      });
      const active = pointerX !== null && bestD <= (P.base + P.gap) / 2 + 4 ? best : -1;
      if (active !== activeIndex && active >= 0 && touch?.scrubbing && navigator.vibrate && navigator.userActivation?.hasBeenActive) {
        navigator.vibrate(4); // petit repère tactile à chaque changement d'icône (Android)
      }
      items.forEach((it, i) => { it.el.dataset.active = i === active; });
      activeIndex = active;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    // Boucle d'animation interruptible : chaque image se rapproche de la cible du moment
    function tick(now) {
      const dt = Math.min(48, now - last); last = now;
      const k = 1 - Math.exp(-dt / 55); // ressort amorti, indépendant du taux d'images
      const lifting = touch?.scrubbing;
      let moving = false;
      for (const it of items) {
        const diff = it.target - it.size;
        if (Math.abs(diff) < 0.1) it.size = it.target;
        else { it.size += diff * k; moving = true; }
        it.el.style.width = it.el.style.height = it.size.toFixed(2) + 'px';
        // Au doigt, l'icône grossie monte pour sortir de sous le doigt
        const lift = lifting ? (it.size - P.base) * 0.9 : 0;
        it.el.style.transform = lift ? `translateY(${-lift.toFixed(2)}px)` : '';
      }
      placeLabel();
      raf = moving ? requestAnimationFrame(tick) : 0;
    }

    function placeLabel() {
      const it = items[activeIndex];
      if (!it || !panel.hidden) { label.dataset.visible = 'false'; return; }
      const r = it.el.getBoundingClientRect();
      label.textContent = it.el.getAttribute('aria-label');
      label.style.left = Math.min(Math.max(r.left + r.width / 2, 50), innerWidth - 50) + 'px';
      label.style.top = (r.top - 10) + 'px';
      label.dataset.visible = 'true';
    }

    // ---- Souris ----
    dock.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX - center();
      update();
    });
    dock.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      const f = document.activeElement;
      if (dock.contains(f) && f.matches(':focus-visible')) followFocus(f);
      else { pointerX = null; update(); }
    });

    // ---- Tactile : appui simple = clic natif ; appui + glissement = balayage avec grossissement ----
    dock.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') touch = { id: e.pointerId, x: e.clientX, y: e.clientY, scrubbing: false };
    });
    dock.addEventListener('pointermove', (e) => {
      if (!touch || e.pointerId !== touch.id) return;
      if (!touch.scrubbing && Math.hypot(e.clientX - touch.x, e.clientY - touch.y) > SCRUB_THRESHOLD) {
        touch.scrubbing = true;
        // Capturé seulement maintenant : un appui simple garde son clic natif sur le bouton
        try { dock.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      }
      if (touch.scrubbing) { pointerX = e.clientX - center(); update(); }
    });
    const endTouch = (e, cancelled) => {
      if (!touch || e.pointerId !== touch.id) return;
      const wasScrubbing = touch.scrubbing;
      touch = null;
      if (wasScrubbing) {
        const r = dock.getBoundingClientRect();
        const inside = e.clientY >= r.top - 80 && e.clientY <= r.bottom + 24;
        const target = items[activeIndex]?.el;
        if (!cancelled && inside && target) target.click();
        suppressUntil = performance.now() + 400;
      }
      pointerX = null;
      update();
    };
    dock.addEventListener('pointerup', (e) => endTouch(e, false));
    dock.addEventListener('pointercancel', (e) => endTouch(e, true));
    dock.addEventListener('click', (e) => {
      if (e.isTrusted && performance.now() < suppressUntil) { e.stopPropagation(); e.preventDefault(); }
    }, true);
    dock.addEventListener('contextmenu', (e) => e.preventDefault()); // appui long sans menu système

    // ---- Clavier : barre d'outils à tabindex itinérant ----
    function followFocus(el) {
      const i = items.findIndex((it) => it.el === el);
      if (i < 0) return;
      pointerX = restOffset(i);
      update();
    }
    dock.addEventListener('focusin', (e) => {
      items.forEach((it) => { it.el.tabIndex = it.el === e.target ? 0 : -1; });
      if (e.target.matches(':focus-visible')) followFocus(e.target);
    });
    dock.addEventListener('focusout', (e) => {
      if (!dock.contains(e.relatedTarget)) { pointerX = null; update(); }
    });
    dock.addEventListener('keydown', (e) => {
      const i = items.findIndex((it) => it.el === document.activeElement);
      if (i < 0) return;
      const n = items.length;
      const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      items[next].el.focus();
    });

    // ---- Panneau « Plus » ----
    function openPanel() {
      const r = dock.getBoundingClientRect();
      panel.style.bottom = (innerHeight - r.top + 12) + 'px';
      panel.hidden = false;
      more.setAttribute('aria-expanded', 'true');
      placeLabel();
      panel.querySelector('button')?.focus({ preventScroll: true });
    }
    function closePanel(returnFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      more.setAttribute('aria-expanded', 'false');
      if (returnFocus) more.focus({ preventScroll: true });
    }
    more.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel(true)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) closePanel(true); });
    document.addEventListener('pointerdown', (e) => {
      if (!panel.hidden && !panel.contains(e.target) && !dock.contains(e.target)) closePanel(false);
    });

    PHONE.addEventListener('change', layout);
    REDUCED.addEventListener('change', update);
    addEventListener('resize', placeLabel);
    layout();
  }

  document.querySelectorAll('[data-dock]').forEach(initDock);
})();
