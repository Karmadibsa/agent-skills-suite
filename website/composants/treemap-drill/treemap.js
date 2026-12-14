/* Carte proportionnelle navigable à 2 niveaux, avec fil d'Ariane et liste triée sur mobile. */
(() => {
  const TREE = {
    name: 'Budget total',
    children: [
      {
        name: 'Équipe produit',
        tone: 0,
        children: [
          { name: 'Développement', value: 145000, tone: 0 },
          { name: 'Design et recherche', value: 65000, tone: 0 },
          { name: 'Assurance qualité', value: 40000, tone: 0 },
        ],
      },
      {
        name: 'Infrastructure',
        tone: 1,
        children: [
          { name: 'Calcul et API', value: 58000, tone: 1 },
          { name: 'Bases et sauvegardes', value: 32000, tone: 1 },
          { name: 'Réseau et CDN', value: 20000, tone: 1 },
        ],
      },
      {
        name: 'Acquisition',
        tone: 2,
        children: [
          { name: 'Contenus éditoriaux', value: 38000, tone: 2 },
          { name: 'Événements terrain', value: 27000, tone: 2 },
          { name: 'Partenariats', value: 15000, tone: 2 },
        ],
      },
      {
        name: 'Outils et conformité',
        tone: 3,
        children: [
          { name: 'Licences équipe', value: 28000, tone: 3 },
          { name: 'Audits sécurité', value: 22000, tone: 3 },
        ],
      },
    ],
  };

  const sumNode = (n) => (n.value !== undefined ? n.value : n.children.reduce((a, c) => a + sumNode(c), 0));
  const nf = new Intl.NumberFormat('fr-FR');

  /* Découpage binaire proportionnel ordonné sur le rectangle courant. */
  const layoutBinary = (items, x, y, w, h, out) => {
    if (!items.length) return;
    if (items.length === 1) {
      out.push({ item: items[0], x, y, w, h });
      return;
    }
    const total = items.reduce((a, it) => a + it.total, 0) || 1;
    let acc = 0;
    let split = 1;
    for (let i = 0; i < items.length - 1; i++) {
      acc += items[i].total;
      split = i + 1;
      if (acc >= total / 2) break;
    }
    const ratio = acc / total;
    const left = items.slice(0, split);
    const right = items.slice(split);
    if (w >= h) {
      const w1 = w * ratio;
      layoutBinary(left, x, y, w1, h, out);
      layoutBinary(right, x + w1, y, w - w1, h, out);
    } else {
      const h1 = h * ratio;
      layoutBinary(left, x, y, w, h1, out);
      layoutBinary(right, x, y + h1, w, h - h1, out);
    }
  };

  document.querySelectorAll('[data-treemap-drill]').forEach((root) => {
    const crumbEl = root.querySelector('[data-crumb]');
    const upBtn = root.querySelector('[data-up]');
    const canvasEl = root.querySelector('[data-canvas]');
    const mobList = root.querySelector('[data-mobile-list]');
    const readout = root.querySelector('[data-readout]');

    const stack = [TREE];
    const currentView = () => canvasEl.getClientRects().length ? canvasEl : mobList;
    let movement;

    // Reprendre la même branche même quand la carte devient une liste entre deux gestes.
    const navigate = (depth, item, trigger) => {
      if (!item && depth >= stack.length - 1) return;
      movement?.cancel();
      const oldRect = (trigger || currentView()).getBoundingClientRect();
      const previous = stack[depth + 1];
      stack.length = depth + 1;
      if (item) stack.push(item);
      render();
      const view = currentView();
      const branch = [...view.querySelectorAll('button')].find((b) => b.branch === previous);
      const location = crumbEl.querySelector('[aria-current]');
      (item ? location : branch || location).focus();
      if (!view.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Le contour du poste s’ouvre sur le détail puis se replie sur ce même poste.
      const target = item ? view : branch;
      if (!target) return;
      const end = target.getBoundingClientRect();
      if (!end.width || !end.height) return;
      const transform = `translate(${oldRect.left - end.left}px, ${oldRect.top - end.top}px) scale(${oldRect.width / end.width}, ${oldRect.height / end.height})`;
      movement = target.animate([
        { transform, opacity: 0.6, transformOrigin: 'top left' },
        { transform: 'none', opacity: 1, transformOrigin: 'top left' },
      ], { duration: 230, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    };

    const render = () => {
      const current = stack[stack.length - 1];
      const total = sumNode(current) || 1;
      const children = (current.children || [])
        .map((c) => ({ ...c, branch: c, total: sumNode(c) }))
        .sort((a, b) => b.total - a.total);

      crumbEl.innerHTML = '';
      stack.forEach((node, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tm-crumb-btn';
        b.textContent = node.name;
        if (idx === stack.length - 1) b.setAttribute('aria-current', 'location');
        b.addEventListener('click', () => navigate(idx));
        crumbEl.append(b);
      });
      upBtn.hidden = stack.length <= 1;

      const boxes = [];
      layoutBinary(children, 0, 0, 100, 100, boxes);

      canvasEl.innerHTML = '';
      boxes.forEach(({ item, x, y, w, h }) => {
        const pct = Math.round((item.total / total) * 100);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tm-box';
        btn.branch = item.branch;
        btn.dataset.tone = String(item.tone ?? 0);
        btn.style.left = `${x.toFixed(2)}%`;
        btn.style.top = `${y.toFixed(2)}%`;
        btn.style.width = `${w.toFixed(2)}%`;
        btn.style.height = `${h.toFixed(2)}%`;
        btn.setAttribute('aria-label', `${item.name} : ${nf.format(item.total)} € (${pct} %)${item.children ? ', Entrée pour ouvrir' : ''}`);
        btn.innerHTML = `<span class="tm-box-name">${w > 18 && h > 18 ? item.name : ''}</span>
          <span class="tm-box-val">${w > 18 && h > 24 ? `${nf.format(item.total)} € (${pct} %)` : `${pct} %`}</span>`;

        btn.addEventListener('click', () => {
          if (item.children && item.children.length) {
            navigate(stack.length - 1, item.branch, btn);
          } else {
            readout.innerHTML = `<strong>${item.name}</strong> : ${nf.format(item.total)} € (${pct} % de « ${current.name} »).`;
          }
        });
        btn.addEventListener('focus', () => {
          readout.innerHTML = `<strong>${item.name}</strong> : ${nf.format(item.total)} € (${pct} % de « ${current.name} »).`;
        });
        canvasEl.append(btn);
      });

      mobList.innerHTML = '';
      const maxVal = children[0]?.total || 1;
      children.forEach((item) => {
        const pct = Math.round((item.total / total) * 100);
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tm-mob-row';
        btn.branch = item.branch;
        btn.innerHTML = `<span class="tm-mob-top"><strong>${item.name}</strong><span>${nf.format(item.total)} € (${pct} %)</span></span>
          <span class="tm-mob-track" aria-hidden="true"><span class="tm-mob-fill" style="transform:scaleX(${(item.total / maxVal).toFixed(3)})"></span></span>`;
        btn.addEventListener('click', () => {
          if (item.children && item.children.length) {
            navigate(stack.length - 1, item.branch, btn);
          } else {
            readout.innerHTML = `<strong>${item.name}</strong> : ${nf.format(item.total)} € (${pct} %).`;
          }
        });
        li.append(btn);
        mobList.append(li);
      });

      readout.innerHTML = `<strong>${current.name}</strong> : ${nf.format(total)} € (${children.length} postes).`;
    };

    upBtn.addEventListener('click', () => {
      if (stack.length > 1) navigate(stack.length - 2);
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && stack.length > 1) {
        e.preventDefault();
        navigate(stack.length - 2);
      }
    });

    render();
  });
})();
