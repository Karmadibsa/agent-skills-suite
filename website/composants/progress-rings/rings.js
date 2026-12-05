/* Anneaux de progression concentriques — sans dépendance.
   <figure class="rings" data-rings> contenant un <svg class="rings-svg"> vide et une liste .rings-legend :
   chaque <li data-value="420" data-goal="500" style="--ring: var(--rings-1)"> donne un anneau, de l'extérieur vers l'intérieur.
   Le texte de la légende reste la source lisible (l'anneau est décoratif pour les lecteurs d'écran).
   Les anneaux se remplissent quand ils entrent à l'écran ; element.update([v1, v2, v3]) change les valeurs. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
  const fmt = new Intl.NumberFormat('fr-FR');

  document.querySelectorAll('[data-rings]').forEach((fig) => {
    const svg = fig.querySelector('.rings-svg');
    const items = [...fig.querySelectorAll('.rings-legend li')];
    const STROKE = Number(fig.dataset.stroke || 18);
    const GAP = Number(fig.dataset.gap || 3);
    const SIZE = 200;
    svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);
    svg.setAttribute('aria-hidden', 'true');

    const rings = items.map((li, i) => {
      const r = SIZE / 2 - STROKE / 2 - i * (STROKE + GAP);
      const c = 2 * Math.PI * r;
      const g = make('g', { transform: `rotate(-90 ${SIZE / 2} ${SIZE / 2})` });
      // La couleur passe par la variable CSS (light-dark() ne marche pas dans un attribut SVG)
      g.style.setProperty('--ring', getComputedStyle(li).getPropertyValue('--ring').trim() || 'currentColor');
      const base = { cx: SIZE / 2, cy: SIZE / 2, r, 'stroke-width': STROKE };
      g.append(make('circle', { ...base, class: 'rings-track' }));
      const arc = make('circle', { ...base, class: 'rings-arc', 'stroke-dasharray': c, 'stroke-dashoffset': c });
      const lap = make('circle', { ...base, class: 'rings-lap', 'stroke-dasharray': c, 'stroke-dashoffset': c });
      g.append(arc, lap);
      svg.append(g);
      return { li, c, arc, lap };
    });

    const paint = () => rings.forEach(({ li, c, arc, lap }) => {
      const ratio = Math.max(0, Number(li.dataset.value) / Number(li.dataset.goal || 1));
      const first = Math.min(ratio, 1);
      // Une valeur nulle ne doit pas laisser un point : le trait arrondi déborderait
      arc.style.visibility = first > 0 ? 'visible' : 'hidden';
      arc.setAttribute('stroke-dashoffset', c * (1 - first));
      const extra = Math.min(Math.max(ratio - 1, 0), 1);
      lap.style.visibility = extra > 0 ? 'visible' : 'hidden';
      lap.setAttribute('stroke-dashoffset', c * (1 - extra));
      const val = li.querySelector('.rings-val');
      if (val && li.dataset.unit !== undefined) {
        val.innerHTML = `<strong>${fmt.format(Number(li.dataset.value))}</strong> / ${fmt.format(Number(li.dataset.goal))} ${li.dataset.unit} · ${Math.round(ratio * 100)} %`;
      }
    });

    fig.update = (values) => { values.forEach((v, i) => { if (items[i]) items[i].dataset.value = v; }); paint(); };

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) { paint(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); requestAnimationFrame(paint); }
    }, { threshold: 0.3 });
    io.observe(fig);
  });
})();
