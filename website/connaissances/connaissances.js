/* Manuel vivant Connaissances : lecture continue, sommaire collant, cartes de sources et démos contextualisées. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const DOMAINES = ['Tous', 'Interface', 'Données', 'Méthode'];
  const qEl = document.getElementById('know-q');
  const filtersEl = document.getElementById('know-filters');
  const countEl = document.getElementById('know-count');
  const listEl = document.getElementById('know-list');
  const tocEl = document.getElementById('know-toc-nav');
  const themeBtn = document.getElementById('theme-toggle');

  const srcDlg = document.getElementById('source-dialog');
  const srcNiv = document.getElementById('src-dlg-niv');
  const srcTitle = document.getElementById('src-dlg-title');
  const srcSays = document.getElementById('src-dlg-says');
  const srcApp = document.getElementById('src-dlg-app');
  const srcExt = document.getElementById('src-dlg-ext');
  const srcSkill = document.getElementById('src-dlg-skill');
  const srcClose = document.getElementById('src-dlg-close');

  let activeDomain = 'Tous';
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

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

  function openSourceModal(srcObj, skillObj) {
    if (!srcDlg) return;
    srcNiv.textContent = srcObj.niveau || '[N3]';
    srcTitle.textContent = srcObj.label;
    srcSays.textContent = srcObj.ceQuelleDit;
    srcApp.textContent = srcObj.application;
    srcExt.href = srcObj.url;
    srcSkill.href = skillObj.url;
    srcSkill.textContent = `Fiche ${skillObj.label} ↗`;
    srcDlg.showModal();
  }
  if (srcClose && srcDlg) srcClose.addEventListener('click', () => srcDlg.close());

  function syncFrames() {
    const theme = currentTheme();
    listEl.querySelectorAll('iframe[data-slug]').forEach((frame) => {
      const target = `../composants/${frame.dataset.slug}/demo.html?theme=${theme}`;
      if (frame.getAttribute('src') !== target) frame.setAttribute('src', target);
    });
  }

  if (themeBtn) {
    const refreshTheme = () => {
      const m = currentTheme();
      themeBtn.setAttribute('data-mode', m);
      themeBtn.setAttribute('aria-label', m === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    };
    themeBtn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ass-theme', next); } catch {}
      refreshTheme();
      syncFrames();
    });
    themeBtn.hidden = false;
    refreshTheme();
  }

  let currentChapter = '';
  const chapters = [];
  const entries = [];

  FICHES.forEach((f, idx) => {
    if (f.chapitre !== currentChapter) {
      currentChapter = f.chapitre;
      const chapHeading = el('h2', { class: 'know-chapter-banner', text: currentChapter });
      listEl.append(chapHeading);
      tocEl.append(el('p', { class: 'toc-group-title', text: currentChapter }));
      chapters.push({ heading: chapHeading, chap: currentChapter });
    }

    tocEl.append(el('a', { class: 'toc-link', href: `#${f.id}` },
      el('span', { class: 'toc-num', text: f.num }),
      el('span', { text: f.titre.replace(/\s*\([^)]*\)$/, '') })));

    const sourceChips = (f.sources || []).map((s) =>
      el('button', {
        type: 'button',
        class: 'src-chip src-chip-btn',
        text: `Inspecter : ${s.label} ${s.niveau}`,
        onclick: () => openSourceModal(s, f.skill)
      })
    );
    const extLinks = (f.sources || []).map((s) =>
      el('a', {
        class: 'src-chip',
        href: s.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: `Source directe ↗`
      })
    );
    const skillChip = el('a', {
      class: 'src-chip',
      href: f.skill.url,
      target: '_blank',
      rel: 'noopener noreferrer',
      text: `${f.skill.label} ↗`
    });

    const proseCol = el('div', { class: 'know-prose' },
      ...f.article.map((sec) => el('section', { class: 'know-sec' }, el('h4', { text: sec.h }), el('p', { text: sec.p }))),
      el('div', { class: 'know-sources-bar' }, ...sourceChips, ...extLinks, skillChip));

    const demoCol = el('aside', { class: 'know-demo-card', 'aria-label': `Composant intégré : ${f.composant.nom}` },
      el('div', { class: 'know-demo-top' },
        el('span', { class: 'know-demo-ctx', text: f.composant.contexte || f.composant.nom }),
        el('a', { class: 'know-demo-link', href: `../composants/#${f.composant.slug}`, text: 'Voir fiche & code →' })),
      el('iframe', {
        class: 'know-frame',
        'data-slug': f.composant.slug,
        title: `Démo : ${f.composant.nom}`,
        loading: idx < 2 ? 'eager' : 'lazy',
        src: `../composants/${f.composant.slug}/demo.html?theme=${currentTheme()}`
      }),
      el('p', { class: 'know-demo-foot', text: `${f.composant.nom} — ${f.composant.legende}` }));

    const art = el('article', { class: 'know-entry', id: f.id },
      el('header', { class: 'know-entry-head' },
        el('div', {},
          el('div', { class: 'know-entry-meta' },
            el('span', { text: `PRINCIPES · ${f.num}` }),
            el('span', { text: f.domaine }),
            el('span', { class: 'ev', text: f.niveau })),
          el('h3', { text: f.titre }))),
      el('p', { class: 'know-resume', text: f.resume }),
      el('div', { class: 'know-cols' }, proseCol, demoCol));

    listEl.append(art);
    entries.push({ f, node: art });
  });

  DOMAINES.forEach((dom) => {
    filtersEl.append(el('button', {
      type: 'button',
      class: 'know-pill',
      'aria-pressed': String(dom === activeDomain),
      text: dom,
      onclick: () => {
        activeDomain = dom;
        filtersEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === activeDomain)));
        applyFilter();
      }
    }));
  });

  function applyFilter() {
    const words = norm(qEl.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    const activeChapters = new Set();
    entries.forEach(({ f, node }) => {
      const hay = norm([f.titre, f.resume, f.domaine, f.composant.nom, f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '));
      const ok = (activeDomain === 'Tous' || f.domaine === activeDomain) && words.every((w) => hay.includes(w));
      node.hidden = !ok;
      if (ok) { shown++; activeChapters.add(f.chapitre); }
    });
    chapters.forEach(({ heading, chap }) => { heading.hidden = !activeChapters.has(chap); });
    countEl.textContent = shown === FICHES.length
      ? `${FICHES.length} principes vulgarisés · cliquez sur « Inspecter » pour ouvrir la source exacte`
      : `${shown} sur ${FICHES.length} principes affichés`;
  }

  qEl.addEventListener('input', applyFilter);
  applyFilter();
})();
