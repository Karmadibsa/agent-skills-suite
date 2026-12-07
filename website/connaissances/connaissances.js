/* Bibliothèque publique des connaissances : recherche FR/EN et filtre par besoin. Sans dépendance. */
(() => {
  const CARDS = window.KNOWLEDGE_CARDS || [];
  const grid = document.getElementById('know-grid');
  const filtersEl = document.getElementById('know-filters');
  const qEl = document.getElementById('know-q');
  const countEl = document.getElementById('know-count');
  const emptyEl = document.getElementById('know-empty');

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const el = (tag, props = {}, ...children) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    n.append(...children.filter(Boolean));
    return n;
  };

  // Thème clair/sombre partagé avec le reste du site
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const cur = () => document.documentElement.getAttribute('data-theme') || 'light';
    const sync = () => {
      const m = cur();
      themeBtn.setAttribute('data-mode', m);
      themeBtn.setAttribute('aria-label', m === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    };
    themeBtn.addEventListener('click', () => {
      const next = cur() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ass-theme', next); } catch { /* stockage indisponible */ }
      sync();
    });
    themeBtn.hidden = false;
    sync();
  }

  const besoins = ['Tous', ...Array.from(new Set(CARDS.map((c) => c.besoin)))];
  let activeBesoin = 'Tous';

  besoins.forEach((b) => {
    filtersEl.append(el('button', {
      type: 'button',
      class: 'know-pill',
      'aria-pressed': b === activeBesoin,
      text: b,
      onclick: () => {
        activeBesoin = b;
        filtersEl.querySelectorAll('.know-pill').forEach((p) => p.setAttribute('aria-pressed', p.textContent === activeBesoin));
        render();
      },
    }));
  });

  const nodes = CARDS.map((c) => {
    const card = el('article', { class: 'know-card', id: c.slug },
      el('div', { class: 'know-card-top' },
        el('span', { text: c.besoin }),
        el('span', { class: 'know-proof', text: c.niveau })),
      el('h2', { text: c.titre }),
      el('p', { class: 'know-def', text: c.definition }),
      el('ul', { class: 'know-list' },
        el('li', {}, el('strong', { text: 'Pourquoi : ' }), c.pourquoi),
        el('li', {}, el('strong', { text: 'Comment appliquer : ' }), c.appliquer)),
      el('p', { class: 'know-limit' }, el('strong', { text: 'Limite : ' }), c.limite),
      el('div', { class: 'know-foot' },
        el('span', { text: c.source }),
        el('a', { href: `../#skills`, text: `Skill : ${c.skill}` })));
    grid.append(card);
    return { c, card, hay: norm([c.titre, c.besoin, c.definition, c.pourquoi, c.appliquer, c.limite, c.source, c.skill, ...c.termes].join(' ')) };
  });

  function render() {
    const words = norm(qEl.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const item of nodes) {
      const okBesoin = activeBesoin === 'Tous' || item.c.besoin === activeBesoin;
      const okWords = words.every((w) => item.hay.includes(w));
      const ok = okBesoin && okWords;
      item.card.hidden = !ok;
      if (ok) shown++;
    }
    emptyEl.hidden = shown > 0;
    countEl.textContent = shown === CARDS.length
      ? `${CARDS.length} fiches disponibles dans ce pilote`
      : `${shown} fiche${shown > 1 ? 's' : ''} sur ${CARDS.length}`;
  }

  qEl.addEventListener('input', render);
  render();
})();
