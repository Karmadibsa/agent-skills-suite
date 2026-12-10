/* Carte à encoche d'angle (corner cutout card) — sans dépendance.
   Calcule en temps réel le chemin SVG C1-continu de l'encoche concave et de ses deux épaules
   autour du bouton d'angle (validation ✓ ou fermeture ×).
   Options (attributs sur .cc-card[data-corner-cutout]) :
   - data-action="check|close" (case à cocher d'angle ou bouton fermer ×)
   - data-corner="top-left|top-right" (angle recevant l'encoche)
   - data-selected="true|false" (état sélectionné en mode check)
   - data-outline="true|false" (affiche ou masque le filet de contour) */
(() => {
  function buildPath(card) {
    const svg = card.querySelector('.cc-shape');
    const path = card.querySelector('.cc-path');
    if (!svg || !path) return;

    const w = card.clientWidth;
    const h = card.clientHeight;
    if (w < 96 || h < 96) return;

    const cs = getComputedStyle(card);
    const btnSize = parseFloat(cs.getPropertyValue('--cc-btn-size')) || 40;
    const inset = parseFloat(cs.getPropertyValue('--cc-inset')) || 4;
    const gap = Math.max(3, parseFloat(cs.getPropertyValue('--cc-gap')) || 7);
    const shoulderRaw = Math.max(4, parseFloat(cs.getPropertyValue('--cc-shoulder')) || 14);
    const radiusRaw = Math.max(8, parseFloat(cs.getPropertyValue('--cc-radius')) || 22);

    const p = 0.75; // demi-épaisseur de trait pour éviter tout rognage au bord du viewBox
    const wi = w - 2 * p;
    const hi = h - 2 * p;

    const rBtn = btnSize / 2;
    const cx = rBtn + inset - p;
    const cy = rBtn + inset - p;
    const C = rBtn + gap;
    const F = Math.min(shoulderRaw, Math.max(4, Math.min(wi, hi) * 0.2));

    const dy = cy - F;
    const dx = Math.sqrt(Math.max(0, (C + F) * (C + F) - dy * dy));
    const t = C / (C + F);

    const tx = Math.min(wi - 16, cx + dx);
    const ty = Math.min(hi - 16, cy + dx);
    const pTopX = cx + dx * t;
    const pTopY = cy - dy * t;
    const pLeftX = cx - dy * t;
    const pLeftY = cy + dx * t;

    const R = Math.max(4, Math.min(radiusRaw, (wi - tx) / 2 - 2, (hi - ty) / 2 - 2, wi / 2 - 2, hi / 2 - 2));
    const f = (n) => (n + p).toFixed(2);
    const rr = R.toFixed(2);
    const fr = F.toFixed(2);
    const cr = C.toFixed(2);

    const d = [
      `M ${f(tx)} ${f(0)}`,
      `L ${f(wi - R)} ${f(0)}`,
      `A ${rr} ${rr} 0 0 1 ${f(wi)} ${f(R)}`,
      `L ${f(wi)} ${f(hi - R)}`,
      `A ${rr} ${rr} 0 0 1 ${f(wi - R)} ${f(hi)}`,
      `L ${f(R)} ${f(hi)}`,
      `A ${rr} ${rr} 0 0 1 ${f(0)} ${f(hi - R)}`,
      `L ${f(0)} ${f(ty)}`,
      `A ${fr} ${fr} 0 0 1 ${f(pLeftX)} ${f(pLeftY)}`,
      `A ${cr} ${cr} 0 0 0 ${f(pTopX)} ${f(pTopY)}`,
      `A ${fr} ${fr} 0 0 1 ${f(tx)} ${f(0)}`,
      'Z',
    ].join(' ');

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    path.setAttribute('d', d);
  }

  function initCard(card) {
    const btn = card.querySelector('.cc-action');
    if (!btn) return;

    function syncAria() {
      const isClose = card.dataset.action === 'close';
      const selected = card.dataset.selected === 'true';
      if (isClose) {
        btn.removeAttribute('aria-pressed');
        btn.setAttribute('aria-label', 'Fermer cette carte');
        card.removeAttribute('aria-pressed');
      } else {
        btn.setAttribute('aria-pressed', String(selected));
        btn.setAttribute('aria-label', selected ? 'Option sélectionnée' : 'Sélectionner cette option');
      }
    }

    function toggle() {
      if (card.dataset.action === 'close') {
        card.dataset.dismissed = 'true';
        card.dispatchEvent(new CustomEvent('cornercutout:dismiss', { bubbles: true }));
        return;
      }
      const next = card.dataset.selected !== 'true';
      card.dataset.selected = String(next);
      syncAria();
      card.dispatchEvent(new CustomEvent('cornercutout:toggle', {
        bubbles: true,
        detail: { selected: next },
      }));
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle();
    });

    card.addEventListener('click', (e) => {
      if (card.dataset.action === 'close') return;
      if (e.target.closest('a, button')) return;
      toggle();
    });

    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(() => buildPath(card)).observe(card);
    }
    const mo = new MutationObserver(() => {
      if (card.dataset.action !== 'close' && card.dataset.dismissed === 'true') card.dataset.dismissed = 'false';
      syncAria();
      buildPath(card);
    });
    mo.observe(card, {
      attributes: true,
      attributeFilter: ['data-corner', 'data-action', 'data-outline', 'data-selected', 'style'],
    });

    window.addEventListener('ass:customize', () => {
      syncAria();
      buildPath(card);
    });
    window.addEventListener('resize', () => buildPath(card));

    syncAria();
    buildPath(card);
  }

  document.querySelectorAll('[data-corner-cutout]').forEach(initCard);
})();
