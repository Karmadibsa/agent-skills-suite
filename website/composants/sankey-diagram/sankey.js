/* Diagramme de Sankey — sans dépendance.
   <figure class="sankey" data-sankey> contient un <script type="application/json" class="sankey-json"> :
   { "unit": "€", "nodes": [{ "id": "salaire", "label": "Salaire", "color": 1 }, …],
     "links": [{ "source": "salaire", "target": "revenus", "value": 2400 }, …] }
   Les colonnes se déduisent des liens (le plus long chemin depuis une source). Les nœuds gardent l'ordre donné.
   Chaque nœud est focalisable : survol ou focus met ses flux en avant. Tableau des flux généré dessous. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs = {}, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.append(el); return el; };

  document.querySelectorAll('[data-sankey]').forEach((fig) => {
    const data = JSON.parse(fig.querySelector('.sankey-json').textContent);
    const plot = fig.querySelector('.sankey-plot');
    const nf = new Intl.NumberFormat('fr-FR');
    const fmt = (v) => nf.format(v) + (data.unit ? ' ' + data.unit : '');
    const nodes = data.nodes.map((d, i) => ({ ...d, i, in: [], out: [] }));
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const links = data.links.map((l) => ({ ...l, s: byId[l.source], t: byId[l.target] }));
    links.forEach((l) => { l.s.out.push(l); l.t.in.push(l); });
    nodes.forEach((n) => { n.value = Math.max(n.in.reduce((a, l) => a + l.value, 0), n.out.reduce((a, l) => a + l.value, 0)); });
    // Colonne = plus long chemin depuis une source ; les puits vont tout à droite
    const depth = (n, seen = new Set()) => { if (n.col !== undefined) return n.col; if (seen.has(n)) return 0; seen.add(n); n.col = n.in.length ? 1 + Math.max(...n.in.map((l) => depth(l.s, seen))) : 0; return n.col; };
    nodes.forEach((n) => depth(n));
    const maxCol = Math.max(...nodes.map((n) => n.col));
    nodes.forEach((n) => { if (!n.out.length) n.col = maxCol; });
    const cols = [...Array(maxCol + 1)].map((_, c) => nodes.filter((n) => n.col === c));
    const color = (n) => `var(--sk-${n.color || (n.col % 5) + 1})`;

    plot.setAttribute('role', 'group');
    plot.setAttribute('aria-label', 'Diagramme de flux. Les flux détaillés sont dans le tableau sous le diagramme.');

    // Tableau des flux
    const det = document.createElement('details'); det.className = 'sankey-data';
    det.innerHTML = '<summary>Voir les flux</summary>';
    const table = document.createElement('table');
    const h = table.createTHead().insertRow();
    ['De', 'Vers', 'Montant'].forEach((t) => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = t; h.append(th); });
    const tb = table.createTBody();
    links.forEach((l) => { const r = tb.insertRow(); r.insertCell().textContent = l.s.label; r.insertCell().textContent = l.t.label; r.insertCell().textContent = fmt(l.value); });
    det.append(table); fig.append(det);

    let svg, drawn = false;
    const draw = () => {
      const W = Math.max(plot.clientWidth, 560), H = plot.clientHeight;
      if (!plot.clientWidth) return;
      const animate = !drawn;
      drawn = true;
      plot.classList.toggle('is-anim', animate);
      const NW = 12, PAD = 14, T = 6, B = 6;
      // Marges = largeur réelle des libellés de la première et de la dernière colonne
      const ctx = (draw.c ||= document.createElement('canvas').getContext('2d'));
      ctx.font = '600 12.5px system-ui, sans-serif';
      const wide = (c) => Math.max(...c.map((n) => ctx.measureText(n.label + ' ' + fmt(n.value)).width)) + 10;
      const LEFT = wide(cols[0]), RIGHT = wide(cols[maxCol]);
      const k = Math.min(...cols.map((c) => (H - T - B - PAD * (c.length - 1)) / c.reduce((a, n) => a + n.value, 0)));
      const x0 = LEFT, x1 = W - RIGHT - NW;
      cols.forEach((c, ci) => {
        const used = c.reduce((a, n) => a + n.value * k, 0) + PAD * (c.length - 1);
        let y = T + (H - T - B - used) / 2;
        c.forEach((n) => { n.x = maxCol ? x0 + (ci / maxCol) * (x1 - x0) : x0; n.y = y; n.h = Math.max(n.value * k, 1); y += n.h + PAD; });
      });
      // Ordre des bandes à chaque nœud : selon la position de l'autre extrémité, pour éviter les croisements
      nodes.forEach((n) => {
        let sy = n.y; [...n.out].sort((a, b) => a.t.y - b.t.y).forEach((l) => { l.sy = sy + (l.value * k) / 2; sy += l.value * k; });
        let ty = n.y; [...n.in].sort((a, b) => a.s.y - b.s.y).forEach((l) => { l.ty = ty + (l.value * k) / 2; ty += l.value * k; });
      });

      if (svg) svg.remove();
      svg = mk('svg', { width: W, height: H });
      plot.append(svg);
      const gl = mk('g', { 'aria-hidden': 'true' }, svg);
      links.forEach((l) => {
        const xa = l.s.x + NW, xb = l.t.x, xm = (xa + xb) / 2;
        l.el = mk('path', { class: 'sankey-link', pathLength: '1', d: `M${xa},${l.sy}C${xm},${l.sy} ${xm},${l.ty} ${xb},${l.ty}`, 'stroke-width': Math.max(l.value * k, 1) }, gl);
        l.el.style.setProperty('--col', String(l.s.col));
        // Un flux prend la couleur de sa source, sauf si la source est neutre (couleur 5) : il prend alors celle de sa cible
        l.el.style.stroke = color(Number(l.s.color) === 5 ? l.t : l.s);
      });
      nodes.forEach((n) => {
        const g = mk('g', { class: 'sankey-node', tabindex: 0, role: 'img', 'aria-label': `${n.label} : ${fmt(n.value)}` }, svg);
        g.style.setProperty('--col', String(n.col));
        const r = mk('rect', { x: n.x, y: n.y, width: NW, height: n.h, rx: 2 }, g); r.style.fill = color(n);
        const right = n.col > 0; // première colonne : libellé à gauche ; les autres : à droite
        const t = mk('text', { class: 'sankey-label', x: right ? n.x + NW + 6 : n.x - 6, y: n.y + n.h / 2 + 4, 'text-anchor': right ? 'start' : 'end', 'aria-hidden': 'true' }, g);
        t.textContent = n.label + ' ';
        mk('tspan', {}, t).textContent = fmt(n.value);
        const on = () => { plot.classList.add('is-dim'); [...n.in, ...n.out].forEach((l) => l.el.classList.add('is-on')); };
        const off = () => { plot.classList.remove('is-dim'); links.forEach((l) => l.el.classList.remove('is-on')); };
        g.addEventListener('pointerenter', on); g.addEventListener('pointerleave', off);
        g.addEventListener('focus', on); g.addEventListener('blur', off);
      });
    };
    new ResizeObserver(draw).observe(plot);
  });
})();
