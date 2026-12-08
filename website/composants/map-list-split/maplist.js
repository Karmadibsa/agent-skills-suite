/* Carte et liste synchronisées : filtre de secteur, sélection clavier et bascule mobile. */
(() => {
  const PLACES = [
    { id: 'p1', name: 'Librairie du Passage', zone: 'centre', dist: '350 m', hours: 'Jusqu’à 19 h', x: 76, y: 64 },
    { id: 'p2', name: 'Atelier Saint-Jean', zone: 'centre', dist: '520 m', hours: 'Jusqu’à 20 h', x: 162, y: 52 },
    { id: 'p3', name: 'Épicerie Royale', zone: 'centre', dist: '680 m', hours: 'Jusqu’à 21 h', x: 242, y: 108 },
    { id: 'p4', name: 'Presse des Quais', zone: 'rive', dist: '950 m', hours: 'Jusqu’à 18 h 30', x: 92, y: 196 },
    { id: 'p5', name: 'Atelier Beaulieu', zone: 'rive', dist: '1,2 km', hours: 'Jusqu’à 19 h 30', x: 198, y: 208 },
    { id: 'p6', name: 'Relais Sud', zone: 'rive', dist: '1,5 km', hours: 'Jusqu’à 20 h', x: 268, y: 192 },
  ];

  document.querySelectorAll('[data-map-list]').forEach((root) => {
    const listEl = root.querySelector('[data-list]');
    const pinsEl = root.querySelector('[data-pins]');
    const countEl = root.querySelector('[data-count]');
    const sheetEl = root.querySelector('[data-sheet]');
    const splitEl = root.querySelector('[data-split]');
    const viewToggle = root.querySelector('[data-view-toggle]');
    const zoneBtns = [...root.querySelectorAll('[data-zone]')];

    let activeZone = 'all';
    let selectedId = 'p1';

    const getVisible = () => (activeZone === 'all' ? PLACES : PLACES.filter((p) => p.zone === activeZone));

    const updateSheet = (p) => {
      if (!p) return;
      sheetEl.innerHTML = `<strong>${p.name}</strong> · à ${p.dist} · ouvert ${p.hours.toLowerCase()}.`;
    };

    const render = () => {
      const visible = getVisible();
      if (!visible.some((p) => p.id === selectedId)) selectedId = visible[0]?.id || '';
      countEl.textContent = `${visible.length} lieu${visible.length > 1 ? 'x' : ''} dans le secteur affiché`;

      listEl.innerHTML = '';
      pinsEl.innerHTML = '';

      visible.forEach((p, idx) => {
        const isSel = p.id === selectedId;

        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ml-item';
        btn.setAttribute('aria-pressed', String(isSel));
        btn.innerHTML = `<span class="ml-item-top"><strong>${idx + 1}. ${p.name}</strong><span class="ml-item-meta">${p.dist}</span></span>
          <span class="ml-item-meta">${p.hours}</span>`;

        const select = () => {
          selectedId = p.id;
          render();
        };
        btn.addEventListener('mouseenter', () => {
          selectedId = p.id;
          syncHighlight(visible);
        });
        btn.addEventListener('focus', () => {
          selectedId = p.id;
          syncHighlight(visible);
        });
        btn.addEventListener('click', select);
        li.append(btn);
        listEl.append(li);
      });

      syncHighlight(visible);
    };

    const syncHighlight = (visible) => {
      listEl.querySelectorAll('.ml-item').forEach((btn, i) => {
        btn.setAttribute('aria-pressed', String(visible[i]?.id === selectedId));
      });

      pinsEl.innerHTML = '';
      visible.forEach((p, idx) => {
        const isSel = p.id === selectedId;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'ml-pin');
        g.setAttribute('transform', `translate(${p.x}, ${p.y})`);

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', isSel ? '15' : '12');
        circle.setAttribute('fill', isSel ? 'var(--ml-accent)' : 'var(--ml-surface)');
        circle.setAttribute('stroke', 'var(--ml-accent)');
        circle.setAttribute('stroke-width', '2');

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('y', '4');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '11');
        text.setAttribute('font-weight', '700');
        text.setAttribute('fill', isSel ? 'var(--ml-accent-text)' : 'var(--ml-text)');
        text.textContent = String(idx + 1);

        g.append(circle, text);
        g.addEventListener('click', () => {
          selectedId = p.id;
          syncHighlight(visible);
        });
        pinsEl.append(g);
      });

      updateSheet(visible.find((p) => p.id === selectedId));
    };

    zoneBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeZone = btn.dataset.zone;
        zoneBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    viewToggle.addEventListener('click', () => {
      const next = splitEl.dataset.mobileView === 'list' ? 'map' : 'list';
      splitEl.dataset.mobileView = next;
      viewToggle.setAttribute('aria-pressed', String(next === 'map'));
      viewToggle.textContent = next === 'map' ? 'Voir la liste' : 'Voir la carte';
    });

    render();
  });
})();
