/* Atelier visuel des connaissances : rendu interactif des mini-démos et liens vers ../composants/. */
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

  // Thème clair/sombre partagé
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

  // Mini-laboratoires visuels / interactifs par carte
  function buildLab(type) {
    const lab = el('div', { class: 'lab' });
    if (type === 'fitts') {
      const seg = el('div', { class: 'lab-seg', role: 'radiogroup', 'aria-label': 'Choix groupés' });
      ['Jour', 'Semaine', 'Mois'].forEach((lbl, i) => {
        const b = el('button', { type: 'button', role: 'radio', 'aria-checked': i === 0, text: lbl,
          onclick: () => seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', x === b)) });
        seg.append(b);
      });
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: '9 choix en vrac (Hick)' }),
          el('div', { class: 'lab-mini-dots' }, ...['1h', '6h', '12h', '1j', '3j', '7j', '14j', '1m', '1a'].map((t) => el('span', { text: t })))),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: '3 choix ciblés (cliquer)' }),
          seg)));
    } else if (type === 'wcag') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: 'Contraste faible (~1,6:1)' }),
          el('div', { class: 'lab-contrast-bad', text: 'Action principale peu lisible' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Contraste net (≥ 4,5:1)' }),
          el('div', { class: 'lab-contrast-good', text: 'Action principale lisible' }))));
    } else if (type === 'layout') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: 'Colonne étroite + 3 cartes' }),
          el('div', { class: 'lab-wf-center', text: '52 % utile' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Grille large + démo directe' }),
          el('div', { class: 'lab-wf-wide' }, el('span', { text: 'Titre' }), el('span', { text: 'Simulateur' })))));
    } else if (type === 'moodboard') {
      const box = el('div', { class: 'lab-mood', 'data-mood': 'papier' },
        el('strong', { text: 'Carnet de terrain — Aperçu en direct' }),
        el('button', { type: 'button', class: 'lab-mood-btn', text: 'Démarrer' }));
      const row = el('div', { class: 'lab-row' });
      [['papier', 'Papier'], ['tech', 'Technique'], ['nuit', 'Nocturne']].forEach(([m, lbl], i) => {
        const b = el('button', { type: 'button', class: 'lab-btn', 'aria-pressed': i === 0, text: lbl,
          onclick: () => {
            box.dataset.mood = m;
            row.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
          } });
        row.append(b);
      });
      lab.append(row, box);
    } else if (type === 'principles') {
      const DATA = [
        ['Purpose', 'Chaque bloc sert l’action n° 1 de la page.'],
        ['Agency', 'Annuler / confirmer avant toute suppression.'],
        ['Responsibility', 'Zéro fausse urgence, données minimales.'],
        ['Familiarity', 'Commandes connues (Ctrl+K, Échap, Tab).'],
        ['Flexibility', '320 à 1920 px, clavier et mouvement réduit.'],
        ['Simplicity', 'Essentiel dégagé, détails à la demande.'],
        ['Craft', 'États vide/erreur soignés, zéro texte coupé.'],
        ['Delight', 'Réponse tactile nette ≤ 200 ms, zéro confetti.'],
      ];
      const out = el('p', { class: 'lab-out', text: `${DATA[0][0]} : ${DATA[0][1]}` });
      const row = el('div', { class: 'lab-row' });
      DATA.forEach(([k, v], i) => {
        const b = el('button', { type: 'button', class: 'lab-btn', 'aria-pressed': i === 0, text: k,
          onclick: () => {
            out.textContent = `${k} : ${v}`;
            row.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
          } });
        row.append(b);
      });
      lab.append(row, out);
    } else if (type === 'logoTest') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: 'Logo masqué = générique' }),
          el('span', { text: '« Boostez votre espace IA » + 3 icônes carrées.' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Reconnaissable sans logo' }),
          el('span', { text: 'Crochets [N1–N6] et vocabulaire du produit.' }))));
    } else if (type === 'kpiBullet') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: 'Moyenne trompeuse' }),
          el('span', { text: 'Note 3,4 / 5 (sans effectif ni action).' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Cible + décision (n=142)' }),
          el('span', { text: '78 % / obj. 80 % → renforcer support.' }))));
    } else if (type === 'freshness') {
      const strip = el('div', { class: 'lab-bars14', 'aria-label': '14 jours de disponibilité' });
      for (let i = 0; i < 14; i++) strip.append(el('i', { class: i === 4 ? 'w' : i === 10 ? 'd' : '' }));
      const badge = el('p', { class: 'lab-out is-good', text: 'État : À jour · il y a 2 min' });
      const btn = el('button', { type: 'button', class: 'lab-btn', text: 'Simuler donnée périmée',
        onclick: () => {
          const stale = badge.classList.toggle('is-bad');
          badge.classList.toggle('is-good', !stale);
          badge.textContent = stale ? 'État : Périmé (il y a 4 h) — Actualiser' : 'État : À jour · il y a 2 min';
          btn.textContent = stale ? 'Actualiser maintenant' : 'Simuler donnée périmée';
        } });
      lab.append(strip, el('div', { class: 'lab-row' }, badge, btn));
    } else if (type === 'floatState') {
      const out = el('p', { class: 'lab-out', text: 'Cliquez pour tester 0,10 € + 0,20 € et une transition d’état' });
      lab.append(
        el('div', { class: 'lab-row' },
          el('button', { type: 'button', class: 'lab-btn', text: 'Calcul Float JS',
            onclick: () => { out.className = 'lab-out is-bad'; out.textContent = `Float IEEE 754 : 0.1 + 0.2 = ${0.1 + 0.2} €`; } }),
          el('button', { type: 'button', class: 'lab-btn', text: 'Calcul Centimes',
            onclick: () => { out.className = 'lab-out is-good'; out.textContent = `Entiers : 10 + 20 = ${10 + 20} centimes = 0,30 €`; } }),
          el('button', { type: 'button', class: 'lab-btn', text: 'Saut illégal Brouillon→Expédiée',
            onclick: () => { out.className = 'lab-out is-bad'; out.textContent = '409 Conflict : transition interdite avant paiement'; } })),
        out);
    } else if (type === 'acid') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: 'Sans transaction ACID' }),
          el('span', { text: 'Débit écrit, crash avant crédit : 50 € perdus.' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Transaction atomique' }),
          el('span', { text: 'Tout est validé ensemble ou tout annulé.' }))));
    } else if (type === 'audit') {
      lab.append(el('div', { class: 'lab-split' },
        el('div', { class: 'lab-col is-bad' },
          el('span', { class: 'lab-tag', text: '3 / 40 fichiers lus (7 %)' }),
          el('span', { text: 'Annoncé « Audit complet 100 % ».' })),
        el('div', { class: 'lab-col is-good' },
          el('span', { class: 'lab-tag', text: 'Matrice honnête' }),
          el('span', { text: 'Exécuté vs Lu vs Non fait, rien caché.' }))));
    } else if (type === 'contextProof') {
      const meter = el('div', { class: 'lab-meter', role: 'img', 'aria-label': '5 % du corpus chargés pour une tâche' }, el('span', { class: 'lab-meter-fill' }));
      lab.append(meter, el('div', { class: 'lab-row' },
        el('span', { class: 'know-proof', text: '[N1] Loi' }),
        el('span', { class: 'know-proof', text: '[N2] Science' }),
        el('span', { class: 'know-proof', text: '[N4] Ingénierie' }),
        el('span', { class: 'know-proof', text: '[N5] Choix' }),
        el('span', { class: 'know-proof', text: '[N6] À tester' })));
    }
    return lab;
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
    const compLinks = (c.composants || []).map(([slug, label]) =>
      el('a', { class: 'know-comp-link', href: `../composants/#${slug}`, text: `Preuve : ${label} →` }));
    const card = el('article', { class: 'know-card', id: c.slug },
      el('div', { class: 'know-card-top' },
        el('span', { text: c.besoin }),
        el('span', { class: 'know-proof', text: c.niveau })),
      el('h2', { text: c.titre }),
      buildLab(c.demoType),
      el('p', { class: 'know-short', text: c.essentiel }),
      el('p', { class: 'know-limit' }, el('strong', { text: 'Limite : ' }), c.limite),
      el('div', { class: 'know-proofs' },
        ...compLinks,
        el('span', { class: 'know-src', text: c.skill })));
    grid.append(card);
    return { c, card, hay: norm([c.titre, c.besoin, c.essentiel, c.limite, c.skill, ...c.termes, ...(c.composants || []).flat()].join(' ')) };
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
      ? `${CARDS.length} démonstrations visuelles reliées aux composants de la bibliothèque`
      : `${shown} démonstration${shown > 1 ? 's' : ''} sur ${CARDS.length}`;
  }

  qEl.addEventListener('input', render);
  render();
})();
