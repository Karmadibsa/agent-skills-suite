/* Bibliothèque de composants : recherche, démos, code à copier, prompts et lot. Sans dépendance. */
(() => {
  const CATALOG = window.COMPONENT_CATALOG || [];
  const LOT_KEY = 'ass-component-lot';

  const $ = (id) => document.getElementById(id);
  const view = $('view');
  const announce = $('announce');

  // ---------- Thème clair/sombre et démonstration --ui-accent ----------
  let activeAccent = '';
  const themeBtn = $('theme-toggle');
  function syncDemos() {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    document.querySelectorAll('.stage-view iframe').forEach((frame) => {
      const u = new URL(frame.src, location.href);
      u.searchParams.set('theme', theme);
      if (activeAccent) u.searchParams.set('accent', activeAccent);
      else u.searchParams.delete('accent');
      if (frame.src !== u.href) frame.src = u.href;
    });
  }
  if (themeBtn) {
    const currentTheme = () => document.documentElement.getAttribute('data-theme') || 'light';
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
      syncDemos();
    });
    themeBtn.hidden = false;
    refreshTheme();
  }

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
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
  const demoUrl = (c) => new URL(`${c.slug}/demo.html`, location.href).href;

  // ---------- Prompts ----------
  const RULES = [
    "Suis la pile du projet (HTML, CSS et JS sans dépendance si rien n'est imposé) et reprends ses couleurs, polices et espacements.",
    "N'utilise aucun élément d'une autre marque ou d'un autre site : ni icônes, ni polices, ni images, ni code copié ailleurs que dans la démo de référence.",
    "Anime seulement transform et opacity, garde les animations interruptibles et n'anime rien au premier affichage.",
    "Préserve exactement les proportions, la hiérarchie et les jetons : n'ajoute ni néons, ni dégradés génériques, ni effets verre gratuits, ni cartes imbriquées non demandées.",
    "Vérifie le résultat à la souris, au doigt, au clavier et avec prefers-reduced-motion, puis dis précisément ce que tu as testé et ce qui reste à tester.",
  ];

  function details(c, indent = '') {
    const others = c.terms.slice(1);
    return [
      `${indent}Nom de référence : ${c.terms[0]}${others.length ? ` (aussi appelé : ${others.join(', ')})` : ''}.`,
      c.question ? `${indent}Question à laquelle il répond : « ${c.question} »` : '',
      c.twist ? `${indent}Ce qu'il a de différent : ${c.twist}` : '',
      `${indent}Comportement attendu : ${c.what}`,
      `${indent}À utiliser pour : ${c.use}`,
      `${indent}À éviter : ${c.avoid}`,
      `${indent}Sur téléphone : ${c.phone}`,
      `${indent}Mouvement réduit : ${c.reduced}`,
      `${indent}Clavier et accessibilité : ${c.keyboard}`,
      c.status !== 'ready' && c.note ? `${indent}${c.note}` : '',
      c.status === 'ready' ? `${indent}Démo et code de référence : ${demoUrl(c)}` : '',
    ].filter(Boolean).join('\n');
  }

  function promptFor(c) {
    return [
      `Ajoute à ce projet le composant « ${c.name} ».`,
      '',
      details(c),
      '',
      'Contraintes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  }

  function promptForLot(items) {
    return [
      `Ajoute à ce projet les ${items.length} composants suivants, un par un et dans cet ordre. Termine et vérifie chacun avant de passer au suivant.`,
      '',
      ...items.map((c, i) => `${i + 1}. ${c.name}\n${details(c, '   ')}\n`),
      'Contraintes communes :',
      ...RULES.map((r) => `- ${r}`),
    ].join('\n');
  }

  // ---------- Copie ----------
  async function copy(text, button, doneLabel = 'Copié') {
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
    const original = button.textContent;
    button.textContent = doneLabel;
    announce.textContent = doneLabel;
    setTimeout(() => { button.textContent = original; }, 1600);
  }

  // ---------- Lot ----------
  let lot = [];
  try { lot = JSON.parse(localStorage.getItem(LOT_KEY)) || []; } catch { lot = []; }
  lot = lot.filter((slug) => CATALOG.some((c) => c.slug === slug));

  function saveLot() {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(lot)); } catch { /* stockage indisponible */ }
    const bar = $('lot-bar');
    bar.hidden = lot.length === 0;
    const items = lot.map((s) => CATALOG.find((c) => c.slug === s));
    $('lot-count').textContent = `${lot.length} composant${lot.length > 1 ? 's' : ''} dans le lot :`;
    $('lot-names').textContent = items.map((c) => c.name).join(', ');
    document.querySelectorAll('.btn-lot').forEach((b) => {
      const inLot = lot.includes(b.dataset.slug);
      b.setAttribute('aria-pressed', inLot);
      b.textContent = inLot ? 'Dans le lot' : 'Ajouter au lot';
    });
  }
  function toggleLot(slug) {
    lot = lot.includes(slug) ? lot.filter((s) => s !== slug) : [...lot, slug];
    saveLot();
  }
  $('lot-clear').addEventListener('click', () => { lot = []; saveLot(); announce.textContent = 'Lot vidé'; });
  $('lot-copy').addEventListener('click', (e) => {
    copy(promptForLot(lot.map((s) => CATALOG.find((c) => c.slug === s))), e.currentTarget, 'Prompt du lot copié');
  });

  // ---------- Code ----------
  // Le HTML à copier est l'élément [data-snippet] de la démo : une seule source pour la démo et le code.
  async function loadCode(c) {
    const files = [];
    const res = await fetch(`${c.slug}/demo.html`);
    if (!res.ok) throw new Error(res.status);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const snippet = doc.querySelector('[data-snippet]');
    if (snippet) {
      snippet.removeAttribute('data-snippet');
      files.push({ name: 'HTML', text: snippet.outerHTML.replace(/\n {2}/g, '\n').trim() });
    }
    for (const [label, path] of [['CSS', c.code?.css], ['JS', c.code?.js]]) {
      if (!path) continue;
      const r = await fetch(`${c.slug}/${path}`);
      if (r.ok) files.push({ name: label, text: (await r.text()).trim() });
    }
    return files;
  }

  function codePanel(c, id) {
    const panel = el('div', { class: 'code', id, hidden: '' });
    let loaded = false;
    panel.load = async () => {
      if (loaded) return;
      loaded = true;
      panel.replaceChildren(el('p', { class: 'code-note', text: 'Chargement du code…' }));
      let files;
      try { files = await loadCode(c); } catch {
        panel.replaceChildren(el('p', { class: 'code-note', text: "Le code n'a pas pu être chargé. Ouvrez la page depuis un serveur (start.bat) plutôt qu'en double-cliquant sur le fichier." }));
        loaded = false;
        return;
      }
      const pre = el('pre', { role: 'tabpanel', tabindex: '0' });
      const code = el('code');
      pre.append(code);
      let current = 0;
      const tabs = files.map((f, i) => el('button', {
        type: 'button', role: 'tab', 'aria-selected': i === 0, text: f.name,
        onclick: () => select(i),
        onkeydown: (e) => {
          const next = { ArrowRight: (i + 1) % files.length, ArrowLeft: (i - 1 + files.length) % files.length }[e.key];
          if (next !== undefined) { e.preventDefault(); select(next); tabs[next].focus(); }
        },
      }));
      function select(i) {
        current = i;
        tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
        code.textContent = files[i].text;
        pre.setAttribute('aria-label', `Code ${files[i].name}`);
      }
      const copyBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: 'Copier ce fichier',
        onclick: (e) => copy(files[current].text, e.currentTarget) });
      // Un seul fichier HTML autonome (CSS et JS en ligne) : à coller dans un fichier .html et à ouvrir pour essayer
      const single = () => {
        const get = (n) => files.find((f) => f.name === n)?.text || '';
        return [
          '<!doctype html>', '<html lang="fr">', '<head>', '<meta charset="utf-8">',
          '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${c.name}</title>`,
          '<style>', ':root { color-scheme: light dark; }', get('CSS'), '</style>', '</head>', '<body>',
          get('HTML'), get('JS') ? `<script>\n${get('JS')}\n</script>` : '', '</body>', '</html>', '',
        ].filter((l) => l !== '').join('\n');
      };
      const singleBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: 'Tout en un fichier',
        onclick: (e) => copy(single(), e.currentTarget, 'Fichier HTML copié') });
      panel.replaceChildren(
        el('div', { class: 'code-bar' }, el('div', { class: 'code-tabs', role: 'tablist', 'aria-label': 'Fichiers' }, ...tabs),
          el('div', { class: 'code-actions' }, singleBtn, copyBtn)),
        pre,
        c.code.note ? el('p', { class: 'code-note', text: c.code.note }) : null,
      );
      select(0);
    };
    return panel;
  }

  // ---------- Démo ----------
  function stage(c) {
    const s = el('div', { class: 'stage', 'data-device': 'desktop' });
    // La démo prend le thème et l'accent du site (clair par défaut, sombre si choisi)
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const accentParam = activeAccent ? `&accent=${encodeURIComponent(activeAccent)}` : '';
    const frame = el('iframe', { title: `Démo : ${c.name}`, loading: 'lazy', src: `${c.slug}/demo.html?theme=${theme}${accentParam}` });
    const seg = el('div', { class: 'seg', role: 'group', 'aria-label': "Taille d'écran" });
    for (const [device, label] of [['desktop', 'Ordinateur'], ['phone', 'Téléphone']]) {
      seg.append(el('button', {
        type: 'button', 'aria-pressed': device === 'desktop', text: label,
        onclick: (e) => {
          s.dataset.device = device;
          seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget));
        },
      }));
    }
    s.append(
      el('div', { class: 'stage-bar' }, seg, el('a', { class: 'stage-link', href: `${c.slug}/demo.html`, target: '_blank', rel: 'noopener', text: 'Ouvrir en plein écran ↗' })),
      el('div', { class: 'stage-view' }, frame),
    );
    return s;
  }

  // ---------- Intentions (familles) ----------
  const INTENTS = [
    ['Comprendre une donnée', 'Graphiques et chiffres qui répondent à une question : où j\'en suis, est-ce bien, qu\'est-ce qui a changé.'],
    ['Se repérer et naviguer', 'Savoir où l\'on est, aller ailleurs, retrouver quelque chose.'],
    ['Saisir et agir', 'Choisir, filtrer, trier, valider, d\'un geste ou d\'un clic.'],
    ["Informer d'un état", 'Dire ce qui se passe : hors ligne, enregistré, annulable, à jour ou non.'],
    ['Donner du caractère', 'Des effets qui servent un contenu réel, sans faire « généré ».'],
    ['Écrans complets', 'Des mises en page entières, prêtes à adapter.'],
  ];
  const intentOf = (name) => INTENTS.findIndex(([n]) => n === name);
  const slugOf = (name) => norm(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const byIntent = INTENTS.map(([n]) => CATALOG.filter((c) => c.family === n)
    .sort((a, b) => (a.status === 'ready' ? 0 : 1) - (b.status === 'ready' ? 0 : 1)));

  // ---------- Carte de l'index ----------
  function card(c) {
    const ready = c.status === 'ready';
    const a = el('a', { class: `card${ready ? '' : ' card-idea'}`, href: `#${c.slug}` });
    const visual = el('div', { class: 'card-visual', 'aria-hidden': 'true' });
    if (ready) visual.append(el('img', { src: `${c.slug}/preview.jpg`, alt: '', loading: 'lazy', decoding: 'async', width: '640', height: '400' }));
    else visual.append(el('p', { class: 'card-question', text: c.question ? `« ${c.question} »` : c.terms[0] }));
    a.append(visual,
      el('div', { class: 'card-body' },
        el('h3', { class: 'card-title', text: c.name }),
        el('p', { class: 'card-meta' },
          el('span', { class: `badge${ready ? ' badge-ready' : ''}`, text: ready ? 'Démo' : 'À venir' }),
          el('span', { text: c.terms[0] }))));
    return a;
  }

  // ---------- Index ----------
  const indexView = el('div', { class: 'lib-index' });
  const sections = INTENTS.map(([name, desc], i) => {
    const grid = el('div', { class: 'card-grid' });
    const cards = byIntent[i].map((c) => { const k = card(c); k.dataset.slug = c.slug; grid.append(k); return k; });
    const count = el('span', { class: 'sec-count' });
    const sec = el('section', { class: 'lib-sec', id: `famille-${slugOf(name)}`, 'aria-labelledby': `h-${slugOf(name)}` },
      el('header', { class: 'sec-head' },
        el('h2', { id: `h-${slugOf(name)}` }, document.createTextNode(name + ' '), count),
        el('p', { text: desc })),
      grid);
    return { sec, cards, count, i };
  });
  const empty = el('p', { class: 'empty', hidden: '', text: 'Aucun composant ne correspond. Essayez le nom anglais, par exemple « parallax » ou « tabs ».' });

  // Barre d'outils : recherche, intentions, démo seulement
  const q = el('input', { type: 'search', id: 'q', placeholder: 'Rechercher : courbe, onglets, swipe…', autocomplete: 'off' });
  const readyOnly = el('input', { type: 'checkbox', id: 'ready-only' });
  const jump = el('nav', { class: 'lib-jump', 'aria-label': 'Intentions' },
    ...INTENTS.map(([n], i) => el('a', { href: `#famille-${slugOf(n)}` }, document.createTextNode(n + ' '), el('span', { text: String(byIntent[i].length) }))));
  const countEl = el('p', { class: 'lib-count', 'aria-live': 'polite' });
  const ACCENTS = [['', '#a8441a', 'Orange suite'], ['#2f6fde', '#2f6fde', 'Bleu'], ['#1e6b45', '#1e6b45', 'Forêt'], ['#6d28d9', '#6d28d9', 'Prune']];
  const accentPicker = el('div', { class: 'accent-picker', role: 'group', 'aria-label': 'Couleur d’accent (--ui-accent)' },
    el('span', { text: 'Accent :' }),
    ...ACCENTS.map(([val, swatch, label]) => el('button', {
      type: 'button', class: 'accent-swatch', style: `--sw:${swatch}`, 'aria-label': label, 'aria-pressed': val === '',
      onclick: (e) => {
        activeAccent = val;
        if (val) document.documentElement.style.setProperty('--ui-accent', val);
        else document.documentElement.style.removeProperty('--ui-accent');
        accentPicker.querySelectorAll('.accent-swatch').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget));
        syncDemos();
      },
    })));
  indexView.append(
    el('div', { class: 'lib-tools' },
      el('label', { class: 'lib-search' }, el('span', { class: 'visually-hidden', text: 'Rechercher un composant' }), q),
      el('label', { class: 'lib-check' }, readyOnly, document.createTextNode(' Avec démo seulement')),
      accentPicker),
    jump, countEl, ...sections.map((s) => s.sec), empty);

  function filter() {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const s of sections) {
      let n = 0;
      s.cards.forEach((k) => {
        const c = CATALOG.find((x) => x.slug === k.dataset.slug);
        const hay = norm([c.name, c.family, c.what, c.question || '', ...c.terms].join(' '));
        const ok = (!readyOnly.checked || c.status === 'ready') && words.every((w) => hay.includes(w));
        k.hidden = !ok; if (ok) n++;
      });
      s.sec.hidden = n === 0;
      s.count.textContent = String(n);
      shown += n;
    }
    empty.hidden = shown > 0;
    const ready = CATALOG.filter((c) => c.status === 'ready').length;
    countEl.textContent = shown === CATALOG.length
      ? `${CATALOG.length} composants, dont ${ready} avec démo. Les autres sont décrits et suivis, prêts à être construits.`
      : `${shown} sur ${CATALOG.length} composants`;
  }
  q.addEventListener('input', filter);
  readyOnly.addEventListener('change', filter);

  // ---------- Panneau de détail (dialog + transition d'élément partagé) ----------
  const dialog = $('comp-dialog');
  let activeSlug = null;

  const isReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isInViewport = (elNode) => {
    if (!elNode || elNode.hidden) return false;
    const r = elNode.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };
  const cardFor = (slug) => indexView.querySelector(`.card[data-slug="${CSS.escape(slug)}"]`);

  function renderDetailContent(c) {
    const ready = c.status === 'ready';
    const i = intentOf(c.family);
    const sib = byIntent[i];
    const k = sib.indexOf(c);
    const prev = sib[k - 1], next = sib[k + 1];

    const closeBtn = el('button', {
      type: 'button', class: 'btn btn-ghost dialog-close', 'aria-label': 'Fermer le panneau', text: 'Fermer',
      onclick: () => closeDialog(),
    });
    const crumbs = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" },
      el('a', {
        href: '#', text: 'Tous les composants',
        onclick: (e) => { e.preventDefault(); closeDialog(); },
      }),
      el('span', { 'aria-hidden': 'true', text: ' / ' }),
      el('a', {
        href: `#famille-${slugOf(c.family)}`, text: c.family,
        onclick: (e) => {
          e.preventDefault();
          const famId = `famille-${slugOf(c.family)}`;
          closeDialog(() => {
            history.replaceState(null, '', `#${famId}`);
            document.getElementById(famId)?.scrollIntoView();
          });
        },
      }));

    const topBar = el('div', { class: 'dialog-top' }, crumbs, closeBtn);
    const body = el('div', { class: 'dialog-body' });

    body.append(
      el('header', { class: 'detail-head' },
        el('h1', { id: 'd-title', tabindex: '-1', text: c.name }),
        el('p', { class: 'entry-terms' }, el('b', { text: c.terms[0] }), c.terms.length > 1 ? ` · ${c.terms.slice(1).join(' · ')}` : ''),
        el('span', { class: `badge${ready ? ' badge-ready' : ''}`, text: ready ? 'Démo testée' : 'À venir : fiche et prompt prêts' })),
    );
    if (c.question || c.twist) {
      body.append(el('div', { class: 'pitch' },
        c.question ? el('p', { class: 'pitch-q' }, el('span', { text: 'Répond à ' }), el('strong', { text: `« ${c.question} »` })) : null,
        c.twist ? el('p', { class: 'pitch-t' }, el('span', { text: 'Ce qu\'il a de différent ' }), document.createTextNode(c.twist)) : null));
    }
    if (ready) body.append(stage(c));

    // Ordinateur et téléphone côte à côte : même information, deux dispositions
    body.append(el('div', { class: 'devices' },
      el('section', {}, el('h2', { text: 'Sur ordinateur' }), el('p', { text: c.what })),
      el('section', {}, el('h2', { text: 'Sur téléphone' }), el('p', { text: c.phone }))));
    const facts = el('dl', { class: 'facts' });
    for (const [t, v] of [['À utiliser pour', c.use], ['À éviter', c.avoid], ['Clavier et lecteur d\'écran', c.keyboard], ['Mouvement réduit', c.reduced]]) {
      facts.append(el('div', {}, el('dt', { text: t }), el('dd', { text: v })));
    }
    body.append(facts);
    if (!ready && c.note) body.append(el('p', { class: 'idea-note', text: c.note }));

    const actions = el('div', { class: 'entry-actions' },
      el('button', { type: 'button', class: 'btn btn-primary', text: 'Copier le prompt', onclick: (e) => copy(promptFor(c), e.currentTarget, 'Prompt copié') }),
      el('button', { type: 'button', class: 'btn btn-ghost btn-lot', 'data-slug': c.slug, 'aria-pressed': 'false', text: 'Ajouter au lot', onclick: () => toggleLot(c.slug) }));
    if (!ready && c.issue) actions.append(el('a', { class: 'btn btn-ghost', href: `https://github.com/Karmadibsa/agent-skills-suite/issues/${c.issue}`, text: `Suivi : issue n° ${c.issue}` }));
    body.append(actions);
    if (ready && c.code) {
      const panel = codePanel(c, `${c.slug}-code`);
      const toggle = el('button', {
        type: 'button', class: 'btn btn-ghost', 'aria-expanded': 'false', 'aria-controls': `${c.slug}-code`, text: 'Voir le code',
        onclick: () => {
          const open = panel.hidden;
          panel.hidden = !open; toggle.setAttribute('aria-expanded', open);
          toggle.textContent = open ? 'Masquer le code' : 'Voir le code';
          if (open) panel.load();
        },
      });
      actions.insertBefore(toggle, actions.children[1]);
      body.append(panel);
    }
    body.append(el('nav', { class: 'pager', 'aria-label': `Autres composants : ${c.family}` },
      prev ? el('a', { href: `#${prev.slug}`, class: 'pager-prev' }, el('span', { text: 'Précédent' }), el('strong', { text: prev.name })) : el('span'),
      next ? el('a', { href: `#${next.slug}`, class: 'pager-next' }, el('span', { text: 'Suivant' }), el('strong', { text: next.name })) : el('span')));

    dialog.replaceChildren(topBar, body);
    saveLot();
  }

  let busy = false;
  async function openDialog(c) {
    if (busy) return;
    const wasOpen = dialog.open;
    const srcCard = !wasOpen ? cardFor(c.slug) : null;
    const canMorph = !wasOpen && !isReducedMotion() && document.startViewTransition && document.visibilityState === 'visible' && isInViewport(srcCard);

    activeSlug = c.slug;
    document.title = `${c.name} — Bibliothèque de composants`;

    if (canMorph) {
      busy = true;
      srcCard.style.viewTransitionName = 'comp-morph';
      try {
        await document.startViewTransition(() => {
          srcCard.style.viewTransitionName = '';
          dialog.style.viewTransitionName = 'comp-morph';
          renderDetailContent(c);
          if (!dialog.open) dialog.showModal();
        }).finished.catch(() => {});
      } finally {
        dialog.style.viewTransitionName = '';
        srcCard.style.viewTransitionName = '';
        busy = false;
      }
    } else {
      renderDetailContent(c);
      if (!dialog.open) dialog.showModal();
    }
    dialog.scrollTop = 0;
    $('d-title')?.focus({ preventScroll: true });
  }

  function clearHashIfComponent() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (CATALOG.some((x) => x.slug === id)) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  async function closeDialog(after) {
    if (!dialog.open || busy) { if (after) after(); return; }
    const slug = activeSlug;
    activeSlug = null;
    document.title = 'Bibliothèque de composants — Agent Skills Suite';
    clearHashIfComponent();

    const targetCard = slug ? cardFor(slug) : null;
    const canMorph = !isReducedMotion() && document.startViewTransition && document.visibilityState === 'visible' && isInViewport(targetCard);
    if (canMorph) {
      busy = true;
      dialog.style.viewTransitionName = 'comp-morph';
      try {
        await document.startViewTransition(() => {
          dialog.style.viewTransitionName = '';
          targetCard.style.viewTransitionName = 'comp-morph';
          dialog.close();
        }).finished.catch(() => {});
      } finally {
        dialog.style.viewTransitionName = '';
        targetCard.style.viewTransitionName = '';
        busy = false;
      }
    } else {
      dialog.close();
    }
    if (after) after();
  }

  dialog.addEventListener('close', () => {
    dialog.style.viewTransitionName = '';
    if (activeSlug) {
      activeSlug = null;
      document.title = 'Bibliothèque de composants — Agent Skills Suite';
      clearHashIfComponent();
    }
  });

  // Secours pour light-dismiss (closedby="any") quand le navigateur ne le gère pas encore nativement
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) closeDialog(); });
  }

  // ---------- Routage par l'ancre ----------
  view.replaceChildren(indexView);
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const c = CATALOG.find((x) => x.slug === id);
    if (c) {
      openDialog(c);
    } else {
      if (dialog.open) dialog.close();
      activeSlug = null;
      document.title = 'Bibliothèque de composants — Agent Skills Suite';
      if (id) document.getElementById(id)?.scrollIntoView();
    }
    saveLot();
  }
  addEventListener('hashchange', route);
  filter();
  route();
})();
