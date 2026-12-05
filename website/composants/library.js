/* Bibliothèque de composants : recherche, démos, code à copier, prompts et lot. Sans dépendance. */
(() => {
  const CATALOG = window.COMPONENT_CATALOG || [];
  const LOT_KEY = 'ass-component-lot';

  const $ = (id) => document.getElementById(id);
  const list = $('list');
  const q = $('q');
  const readyOnly = $('ready-only');
  const familiesEl = $('families');
  const announce = $('announce');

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
    "Vérifie le résultat à la souris, au doigt, au clavier et avec prefers-reduced-motion, puis dis précisément ce que tu as testé et ce qui reste à tester.",
  ];

  function details(c, indent = '') {
    const others = c.terms.slice(1);
    return [
      `${indent}Nom de référence : ${c.terms[0]}${others.length ? ` (aussi appelé : ${others.join(', ')})` : ''}.`,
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
    // La démo prend le thème du site (clair par défaut, sombre si l'utilisateur l'a choisi)
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const frame = el('iframe', { title: `Démo : ${c.name}`, loading: 'lazy', src: `${c.slug}/demo.html?theme=${theme}` });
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

  // ---------- Fiche ----------
  function entry(c) {
    const ready = c.status === 'ready';
    const art = el('article', { class: 'entry', id: c.slug, 'aria-labelledby': `${c.slug}-title` });
    const terms = el('p', { class: 'entry-terms' }, el('b', { text: c.terms[0] }), c.terms.length > 1 ? ` · ${c.terms.slice(1).join(' · ')}` : '');
    art.append(
      el('div', { class: 'entry-head' },
        el('h2', { id: `${c.slug}-title`, text: c.name }),
        el('span', { class: `badge${ready ? ' badge-ready' : ''}`, text: ready ? 'Démo prête' : 'Idée, sans démo' }),
        el('span', { class: 'entry-family', text: c.family })),
      terms,
      el('p', { class: 'entry-what', text: c.what }),
    );
    if (ready) art.append(stage(c));

    const facts = el('dl', { class: 'facts' });
    for (const [k, v] of [['À utiliser pour', c.use], ['À éviter', c.avoid], ['Sur téléphone', c.phone], ['Mouvement réduit', c.reduced], ['Clavier', c.keyboard]]) {
      facts.append(el('div', {}, el('dt', { text: k }), el('dd', { text: v })));
    }
    art.append(facts);
    // Idée pas encore construite : comportement attendu et issue de suivi
    if (!ready && c.note) art.append(el('p', { class: 'code-note', text: c.note }));
    if (!ready && c.issue) art.append(el('p', { class: 'code-note' }, el('a', { href: `https://github.com/Karmadibsa/agent-skills-suite/issues/${c.issue}`, text: `Suivi : issue n° ${c.issue}` })));

    const actions = el('div', { class: 'entry-actions' },
      el('button', { type: 'button', class: 'btn btn-primary', text: 'Copier le prompt', onclick: (e) => copy(promptFor(c), e.currentTarget, 'Prompt copié') }),
      el('button', { type: 'button', class: 'btn btn-ghost btn-lot', 'data-slug': c.slug, 'aria-pressed': 'false', text: 'Ajouter au lot', onclick: () => toggleLot(c.slug) }),
    );
    art.append(actions);

    if (ready && c.code) {
      const panelId = `${c.slug}-code`;
      const panel = codePanel(c, panelId);
      const toggle = el('button', {
        type: 'button', class: 'btn btn-ghost', 'aria-expanded': 'false', 'aria-controls': panelId, text: 'Voir le code',
        onclick: () => {
          const open = panel.hidden;
          panel.hidden = !open;
          toggle.setAttribute('aria-expanded', open);
          toggle.textContent = open ? 'Masquer le code' : 'Voir le code';
          if (open) panel.load();
        },
      });
      actions.insertBefore(toggle, actions.lastChild);
      art.append(panel);
    }
    return art;
  }

  // ---------- Filtres ----------
  const families = ['Toutes', ...new Set(CATALOG.map((c) => c.family))];
  let family = 'Toutes';
  families.forEach((f) => familiesEl.append(el('button', {
    type: 'button', 'aria-pressed': f === family, text: f,
    onclick: (e) => {
      family = f;
      familiesEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget));
      render();
    },
  })));

  // Les fiches sont construites une fois puis montrées ou cachées : les démos déjà chargées restent en place.
  const nodes = new Map(CATALOG.map((c) => [c.slug, entry(c)]));
  // Les fiches prêtes d'abord, puis les idées, dans l'ordre du catalogue
  const ordered = [...CATALOG].sort((a, b) => (a.status === 'ready' ? 0 : 1) - (b.status === 'ready' ? 0 : 1));
  list.append(...ordered.map((c) => nodes.get(c.slug)));
  const empty = el('p', { class: 'empty', hidden: '', text: 'Aucun composant ne correspond. Essayez le nom anglais, par exemple « parallax » ou « tabs ».' });
  list.append(empty);

  function render() {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const c of ordered) {
      const hay = norm([c.name, c.family, c.what, ...c.terms].join(' '));
      const ok = (family === 'Toutes' || c.family === family)
        && (!readyOnly.checked || c.status === 'ready')
        && words.every((w) => hay.includes(w));
      nodes.get(c.slug).hidden = !ok;
      if (ok) shown++;
    }
    empty.hidden = shown > 0;
    const ready = CATALOG.filter((c) => c.status === 'ready').length;
    $('count').textContent = shown === CATALOG.length
      ? `${CATALOG.length} composants, dont ${ready} avec démo`
      : `${shown} sur ${CATALOG.length} composants`;
  }
  q.addEventListener('input', render);
  readyOnly.addEventListener('change', render);

  render();
  saveLot();
})();
