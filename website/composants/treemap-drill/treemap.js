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

    let stack = [TREE];

    const render = () => {
      const current = stack[stack.length - 1];
      const total = sumNode(current) || 1;
      const children = (current.children || [])
        .map((c) => ({ ...c, total: sumNode(c) }))
        .sort((a, b) => b.total - a.total);

      crumbEl.innerHTML = '';
      stack.forEach((node, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tm-crumb-btn';
        b.textContent = node.name;
        if (idx === stack.length - 1) b.setAttribute('aria-current', 'location');
        b.addEventListener('click', () => {
          stack = stack.slice(0, idx + 1);
          render();
        });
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
        btn.dataset.tone = String(item.tone ?? 0);
        btn.style.left = `${x.toFixed(2)}%`;
        btn.style.top = `${y.toFixed(2)}%`;
        btn.style.width = `${w.toFixed(2)}%`;
        btn.style.height = `${h.toFixed(2)}%`;
        const montant = `${nf.format(item.total)} €`, valeur = w > 18 && h > 24 ? `${montant} (${pct} %)` : `${pct} %`;
        btn.setAttribute('aria-label', `${item.name} ${valeur}${valeur.includes('€') ? '' : `, ${montant}`}${item.children ? ', Entrée pour ouvrir' : ''}`);
        btn.innerHTML = `<span class="tm-box-name">${w > 18 && h > 18 ? item.name : ''}</span>
          <span class="tm-box-val">${valeur}</span>`;

        btn.addEventListener('click', () => {
          if (item.children && item.children.length) {
            stack.push(item);
            render();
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
        btn.innerHTML = `<span class="tm-mob-top"><strong>${item.name}</strong><span>${nf.format(item.total)} € (${pct} %)</span></span>
          <span class="tm-mob-track" aria-hidden="true"><span class="tm-mob-fill" style="transform:scaleX(${(item.total / maxVal).toFixed(3)})"></span></span>`;
        btn.addEventListener('click', () => {
          if (item.children && item.children.length) {
            stack.push(item);
            render();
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
      if (stack.length > 1) { stack.pop(); render(); }
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && stack.length > 1) {
        e.preventDefault();
        stack.pop();
        render();
      }
    });

    render();
  });
})();
