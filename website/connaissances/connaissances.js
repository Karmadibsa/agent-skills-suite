/* Manuel vivant Connaissances : Principes fondamentaux vs Conseils pratiques,
   bouton Copier pour mon IA, sommaire collant, cartes de sources et démos live. */
(() => {
  const FICHES = window.CONNAISSANCES_FICHES || [];
  const NATURES = [
    ['tous', 'Tout'],
    ['principe', 'Principes (10)'],
    ['conseil', 'Conseils (3)']
  ];
  const DOMAINES = ['Tous', 'Interface', 'Données', 'Méthode'];
  const qEl = document.getElementById('know-q');
  const natureEl = document.getElementById('know-natures');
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

  let activeNature = 'tous';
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

  async function copyPromptIA(f, btn) {
    const isP = f.nature !== 'conseil';
    const text = [
      `Applique ce ${isP ? 'principe fondamental (non négociable)' : 'conseil pratique selon contexte'} [${f.niveau.replace(/[\[\]]/g, '')}] sur l'interface en cours :`,
      `— ${f.titre}`,
      `Règle : ${f.article[0]?.p || f.resume}`,
      `Mise en œuvre : ${f.article[1]?.p || ''}`,
      `Limite à respecter : ${f.article[2]?.p || ''}`,
      `Référence : ${f.skill.label} (${f.source})`
    ].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const orig = btn.textContent;
    btn.textContent = 'Copié pour ton IA ✓';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  }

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
      themeBtn.setAttribute('aria-checked', String(m === 'dark'));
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
    const isConseil = f.nature === 'conseil';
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
        text: 'Source directe ↗'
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

    const copyBtn = el('button', {
      type: 'button',
      class: 'know-copy-ia',
      text: 'Copier pour mon IA',
      onclick: (e) => copyPromptIA(f, e.currentTarget)
    });

    const art = el('article', { class: 'know-entry', id: f.id },
      el('header', { class: 'know-entry-head' },
        el('div', {},
          el('div', { class: 'know-entry-meta' },
            el('span', {
              class: `nature-badge ${isConseil ? 'nature-conseil' : 'nature-principe'}`,
              text: `${isConseil ? 'CONSEIL' : 'PRINCIPE'} · ${f.num}`
            }),
            el('span', { text: f.domaine }),
            el('span', { class: 'ev', text: f.niveau })),
          el('h3', { text: f.titre })),
        copyBtn),
      el('p', { class: 'know-resume', text: f.resume }),
      el('div', { class: 'know-cols' }, proseCol, demoCol));

    listEl.append(art);
    entries.push({ f, node: art });
  });

  if (natureEl) {
    NATURES.forEach(([val, label]) => {
      natureEl.append(el('button', {
        type: 'button',
        class: 'know-pill',
        'data-nature': val,
        'aria-pressed': String(val === activeNature),
        text: label,
        onclick: () => {
          activeNature = val;
          natureEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nature === activeNature)));
          applyFilter();
        }
      }));
    });
  }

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
      const natOk = activeNature === 'tous' || (f.nature || 'principe') === activeNature;
      const domOk = activeDomain === 'Tous' || f.domaine === activeDomain;
      const hay = norm([f.titre, f.resume, f.domaine, f.composant.nom, f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '));
      const ok = natOk && domOk && words.every((w) => hay.includes(w));
      node.hidden = !ok;
      if (ok) { shown++; activeChapters.add(f.chapitre); }
    });
    chapters.forEach(({ heading, chap }) => { heading.hidden = !activeChapters.has(chap); });
    countEl.textContent = shown === FICHES.length
      ? `${FICHES.filter((x) => x.nature !== 'conseil').length} principes fondamentaux + ${FICHES.filter((x) => x.nature === 'conseil').length} conseils pratiques`
      : `${shown} sur ${FICHES.length} entrées affichées`;
  }

  qEl.addEventListener('input', applyFilter);
  applyFilter();
})();
