/* Connaissances : index éditorial simple. Déplier une ligne charge la démo réelle du composant associé. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const DOMAINES = ['Tous', 'Interface', 'Données', 'Méthode'];
  const qEl = document.getElementById('know-q');
  const filtersEl = document.getElementById('know-filters');
  const countEl = document.getElementById('know-count');
  const listEl = document.getElementById('know-list');
  const themeBtn = document.getElementById('theme-toggle');

  let activeDomain = 'Tous';
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    node.append(...children.filter(Boolean));
    return node;
  };

  function syncOpenFrames() {
    const theme = currentTheme();
    listEl.querySelectorAll('iframe[data-slug]').forEach((frame) => {
      const target = `../composants/${frame.dataset.slug}/demo.html?theme=${theme}`;
      if (frame.getAttribute('src') !== target) frame.setAttribute('src', target);
    });
  }

  // Bascule thème clair/sombre + synchronisation des démos déjà ouvertes
  if (themeBtn) {
    const refreshTheme = () => {
      const m = currentTheme();
      themeBtn.setAttribute('data-mode', m);
      themeBtn.setAttribute('aria-label', m === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    };
    themeBtn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ass-theme', next); } catch { /* stockage indisponible */ }
      refreshTheme();
      syncOpenFrames();
    });
    themeBtn.hidden = false;
    refreshTheme();
  }

  function buildItem(f) {
    const details = el('details', { class: 'know-item', id: f.id });
    const summary = el('summary', { class: 'know-row' },
      el('span', { class: 'know-num', text: f.num }),
      el('span', { class: 'know-main' },
        el('span', { class: 'know-title', text: f.titre }),
        el('span', { class: 'know-summary', text: f.resume })),
      el('span', { class: 'know-tags' },
        el('span', { class: 'know-domain', text: f.domaine }),
        el('span', { class: 'know-proof', text: f.niveau })),
      el('span', { class: 'know-cue', 'aria-hidden': 'true' },
        el('span', { class: 'cue-open', text: 'Lire' }),
        el('span', { class: 'cue-close', text: 'Fermer' })));

    const articleCol = el('div', { class: 'know-article' },
      ...f.article.map((sec) => el('section', { class: 'know-sec' },
        el('h2', { text: sec.h }),
        el('p', { text: sec.p }))),
      el('p', { class: 'know-src' },
        el('strong', { text: 'Source : ' }),
        document.createTextNode(f.source),
        document.createTextNode(' · '),
        el('a', { href: f.skill.url, text: f.skill.label })));

    const frameSlot = el('div', { class: 'know-frame-wrap' });
    const demoCol = el('aside', { class: 'know-demo', 'aria-label': `Composant de démonstration : ${f.composant.nom}` },
      el('div', { class: 'know-demo-head' },
        el('p', { class: 'know-demo-name' }, el('span', { text: 'Composant réel : ' }), el('strong', { text: f.composant.nom })),
        el('p', { class: 'know-demo-cap', text: f.composant.legende })),
      frameSlot,
      el('p', { class: 'know-demo-link' },
        el('a', { href: `../composants/#${f.composant.slug}`, text: 'Voir la fiche complète et le code →' })));

    let loaded = false;
    details.addEventListener('toggle', () => {
      if (!details.open || loaded) return;
      loaded = true;
      frameSlot.replaceChildren(el('iframe', {
        class: 'know-frame',
        'data-slug': f.composant.slug,
        title: `Démo : ${f.composant.nom}`,
        loading: 'lazy',
        src: `../composants/${f.composant.slug}/demo.html?theme=${currentTheme()}`,
      }));
    });

    details.append(summary, el('div', { class: 'know-panel' }, articleCol, demoCol));
    return details;
  }

  const items = FICHES.map((f) => {
    const node = buildItem(f);
    listEl.append(node);
    return { f, node };
  });

  // Filtres domaine
  DOMAINES.forEach((dom) => {
    const btn = el('button', {
      type: 'button',
      class: 'know-pill',
      'aria-pressed': String(dom === activeDomain),
      text: dom,
      onclick: () => {
        activeDomain = dom;
        filtersEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === activeDomain)));
        applyFilter();
      },
    });
    filtersEl.append(btn);
  });

  function applyFilter() {
    const words = norm(qEl.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach(({ f, node }) => {
      const hay = norm([f.titre, f.resume, f.domaine, f.composant.nom, f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '));
      const matchDomain = activeDomain === 'Tous' || f.domaine === activeDomain;
      const matchWords = words.every((w) => hay.includes(w));
      const ok = matchDomain && matchWords;
      node.hidden = !ok;
      if (ok) shown++;
    });
    countEl.textContent = shown === FICHES.length
      ? `${FICHES.length} principes · cliquez sur une ligne pour lire l'explication et essayer le composant associé.`
      : `${shown} sur ${FICHES.length} principes`;
  }

  qEl.addEventListener('input', applyFilter);
  applyFilter();

  // Ouvrir automatiquement la fiche ciblée par l'ancre URL
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (target && target.classList.contains('know-item')) {
      target.hidden = false;
      target.open = true;
      target.scrollIntoView();
    }
  }
  addEventListener('hashchange', openFromHash);
  openFromHash();
})();
