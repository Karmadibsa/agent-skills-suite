/* Courbe — sans dépendance.
   <figure class="line" data-line-chart> contient un <script type="application/json" class="line-json"> :
   { "unit": "k€", "zero": false, "labels": ["janv.", …], "series": [{ "name": "2026", "values": [ … ] }, …] }
   La première série est mise en avant, les autres sont en retrait. Libellés au bout des lignes (pas de légende à décoder).
   Lecture : survol, doigt, ou clavier (flèches, Début, Fin) ; la valeur lue est annoncée. Tableau des données généré dessous.
   Redessinée quand sa largeur change. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs = {}, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.append(el); return el; };
  const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const niceStep = (range, count) => {
    const raw = range / count; const p = 10 ** Math.floor(Math.log10(raw)); const f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
  };

  document.querySelectorAll('[data-line-chart]').forEach((fig) => {
    const data = JSON.parse(fig.querySelector('.line-json').textContent);
    const plot = fig.querySelector('.line-plot');
    const unit = data.unit ? ' ' + data.unit : '';
    const fmt = (v) => nf.format(v) + unit;
    const colors = data.series.map((s, i) => s.color || `var(--line-${i === 0 ? 1 : i === 1 ? 2 : 3})`);
    const n = data.labels.length;

    plot.tabIndex = 0;
    plot.setAttribute('role', 'img');
    const last = data.series.map((s) => `${s.name} ${fmt(s.values[n - 1])}`).join(', ');
    plot.setAttribute('aria-label', `Courbe de ${data.labels[0]} à ${data.labels[n - 1]}. Dernière valeur : ${last}. Flèches gauche et droite pour lire chaque point ; tableau des données sous le graphique.`);
    const live = document.createElement('p'); live.className = 'visually-hidden'; live.setAttribute('aria-live', 'polite'); fig.append(live);
    const tip = document.createElement('div'); tip.className = 'line-tip'; tip.hidden = true; plot.append(tip);

    // Tableau des données, pour les lecteurs d'écran et ceux qui veulent les chiffres exacts
    const det = document.createElement('details'); det.className = 'line-data';
    det.innerHTML = '<summary>Voir les données</summary>';
    const table = document.createElement('table');
    const head = table.createTHead().insertRow();
    ['', ...data.series.map((s) => s.name)].forEach((t) => { const th = document.createElement('th'); th.textContent = t; th.scope = 'col'; head.append(th); });
    const body = table.createTBody();
    data.labels.forEach((l, i) => { const r = body.insertRow(); const th = document.createElement('th'); th.scope = 'row'; th.textContent = l; r.append(th); data.series.forEach((s) => { r.insertCell().textContent = fmt(s.values[i]); }); });
    det.append(table); fig.append(det);

    let svg, geo, idx = -1, drawn = false;
    const draw = () => {
      const W = plot.clientWidth, H = plot.clientHeight;
      if (!W) return;
      const animate = !drawn;
      drawn = true;
      plot.classList.toggle('is-anim', animate);
      const M = { t: 10, r: W < 480 ? 56 : 76, b: 26, l: 44 };
      const all = data.series.flatMap((s) => s.values);
      let lo = data.zero ? 0 : Math.min(...all), hi = Math.max(...all);
      const step = niceStep(hi - lo || 1, H < 260 ? 3 : 4);
      lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
      const x = (i) => M.l + (n === 1 ? 0 : (i / (n - 1)) * (W - M.l - M.r));
      const y = (v) => M.t + (1 - (v - lo) / (hi - lo)) * (H - M.t - M.b);
      geo = { x, y, M, W, H };

      if (svg) svg.remove();
      svg = mk('svg', { width: W, height: H, 'aria-hidden': 'true' });
      plot.prepend(svg);
      const grid = mk('g', { class: 'line-grid' }, svg), axis = mk('g', { class: 'line-axis' }, svg);
      for (let v = lo; v <= hi + step / 2; v += step) {
        mk('line', { x1: M.l, x2: W - M.r, y1: y(v), y2: y(v) }, grid);
        mk('text', { x: M.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, axis).textContent = nf.format(v);
      }
      const every = Math.max(1, Math.ceil((n * 44) / (W - M.l - M.r)));
      data.labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) mk('text', { x: x(i), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle' }, axis).textContent = l; });

      // Séries en retrait d'abord, série principale par-dessus
      [...data.series.keys()].reverse().forEach((k) => {
        const s = data.series[k];
        const p = mk('path', { class: 'line-path', pathLength: '1', d: s.values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ') }, svg);
        p.style.stroke = colors[k];
        p.style.setProperty('--i', String(k));
      });
      // Libellés au bout des lignes, écartés s'ils se chevauchent
      const ends = data.series.map((s, k) => ({ k, y: y(s.values[n - 1]) })).sort((a, b) => a.y - b.y);
      ends.forEach((e, j) => { if (j && e.y - ends[j - 1].y < 14) e.y = ends[j - 1].y + 14; });
      ends.forEach((e) => { const t = mk('text', { class: 'line-end', x: x(n - 1) + 8, y: e.y + 4 }, svg); t.textContent = data.series[e.k].name; t.style.fill = colors[e.k]; });

      geo.cursor = mk('line', { class: 'line-cursor', y1: M.t, y2: H - M.b, visibility: 'hidden' }, svg);
      geo.dots = data.series.map((s, k) => { const c = mk('circle', { class: 'line-dot', r: 4.5, visibility: 'hidden' }, svg); c.style.fill = colors[k]; return c; });
      if (idx >= 0) show(idx, false);
    };

    const show = (i, announce) => {
      idx = Math.max(0, Math.min(n - 1, i));
      const { x, y, M, W } = geo;
      geo.cursor.setAttribute('x1', x(idx)); geo.cursor.setAttribute('x2', x(idx)); geo.cursor.setAttribute('visibility', 'visible');
      geo.dots.forEach((c, k) => { c.setAttribute('cx', x(idx)); c.setAttribute('cy', y(data.series[k].values[idx])); c.setAttribute('visibility', 'visible'); });
      tip.innerHTML = '';
      const b = document.createElement('b'); b.textContent = data.labels[idx]; tip.append(b);
      data.series.forEach((s, k) => { const row = document.createElement('span'); const sw = document.createElement('i'); sw.style.background = colors[k]; const name = document.createElement('em'); name.style.fontStyle = 'normal'; name.style.marginRight = 'auto'; name.textContent = s.name; const v = document.createElement('strong'); v.textContent = fmt(s.values[idx]); row.append(sw, name, v); tip.append(row); });
      tip.hidden = false;
      const tw = tip.offsetWidth;
      const tx = Math.min(Math.max(x(idx) + 12 + tw > W - 4 ? x(idx) - tw - 12 : x(idx) + 12, 0), W - tw);
      tip.style.transform = `translate3d(${tx}px, ${M.t}px, 0)`;
      if (announce) live.textContent = data.labels[idx] + ' : ' + data.series.map((s) => `${s.name} ${fmt(s.values[idx])}`).join(', ');
    };
    const hide = () => { idx = -1; tip.hidden = true; if (geo) { geo.cursor.setAttribute('visibility', 'hidden'); geo.dots.forEach((c) => c.setAttribute('visibility', 'hidden')); } };
    const fromPointer = (e) => { const r = plot.getBoundingClientRect(); const { M, W } = geo; const t = (e.clientX - r.left - M.l) / (W - M.l - M.r); show(Math.round(t * (n - 1)), false); };

    plot.addEventListener('pointermove', fromPointer);
    plot.addEventListener('pointerdown', fromPointer);
    plot.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && document.activeElement !== plot) hide(); });
    plot.addEventListener('focus', () => show(idx >= 0 ? idx : n - 1, true));
    plot.addEventListener('blur', hide);
    plot.addEventListener('keydown', (e) => {
      const map = { ArrowLeft: idx - 1, ArrowRight: idx + 1, Home: 0, End: n - 1 };
      if (e.key in map) { e.preventDefault(); show(map[e.key], true); }
      else if (e.key === 'Escape') hide();
    });
    new ResizeObserver(draw).observe(plot);
  });
})();
