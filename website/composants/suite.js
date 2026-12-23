/* Décor des démos : la suite de chaque lien. Dans votre projet, ce sont de vraies pages ; ici, le contenu arrive sur place.
   Données : <script type="application/json" id="suite"> { "Texte du lien": ["Titre", "Texte", image | lignes | { choix, fin }] } */
(() => {
  const DONNEES = JSON.parse(document.getElementById('suite')?.textContent || '{}'), norme = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const COMMUNES = {
    'Mentions légales': ['Mentions légales', 'Qui édite le site, qui l’héberge et comment nous joindre.'],
    Confidentialité: ['Confidentialité', 'Les données demandées, leur usage, leur durée, et comment les faire effacer.'],
    'Mon compte': ['Mon compte', 'Vous êtes connecté.', ['Mes informations', 'Mes réservations', 'Mes adresses']],
    Contact: ['Nous joindre', 'Du mardi au samedi, 9 h à 18 h. Réponse écrite sous deux jours.'],
  };
  const cree = (b, p = {}, ...e) => { const n = Object.assign(document.createElement(b), p); n.append(...e.filter(Boolean)); return n; };
  const nom = (n) => n.getAttribute('aria-label') || n.dataset.nom || n.querySelector('strong, b')?.textContent || [...n.querySelectorAll('span:not([aria-hidden])')].map((x) => x.firstChild?.textContent).find(Boolean) || n.textContent.trim().replace(/\s+/g, ' ');
  document.head.append(cree('style', { textContent: `
.suite-boite { position: fixed; inset: 0; margin: auto; width: min(92vw, 440px); max-height: 92vh; overflow: auto; padding: 24px; border: 0; border-radius: 28px; background: var(--ui-surface); color: var(--ui-text); font: 400 17px/1.45 var(--ui-font-ui); } .suite-boite::backdrop { background: rgb(10 8 16 / .6); }
.suite-boite h2 { margin: 0 0 6px; font: 700 26px/1.1 var(--ui-font-display); letter-spacing: -.02em; } .suite-boite h2:focus { outline: 0; } .suite-boite p { margin: 0; } .suite-boite ul, .suite-boite fieldset { display: grid; gap: 8px; margin: 16px 0 0; padding: 0; border: 0; list-style: none; } .suite-boite li { font-weight: 700; }
.suite-boite label { position: relative; display: flex; align-items: center; min-height: 48px; padding: 0 16px; border: 2px solid var(--ui-text); border-radius: 16px; font-weight: 700; cursor: pointer; } .suite-boite input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; } .suite-boite label:has(:checked) { background: var(--ui-text); color: var(--ui-on-text); } .suite-boite :is(button, label:has(:focus-visible)):focus-visible, .suite-boite label:has(:focus-visible) { outline: 3px solid var(--ui-accent); outline-offset: 2px; }
.suite-boite button { min-height: 50px; margin: 18px 8px 0 0; padding: 0 22px; border: 0; border-radius: 16px; background: var(--ui-accent); color: var(--ui-accent-text); font: 700 16px/1 var(--ui-font-ui); cursor: pointer; } .suite-boite .retour { background: color-mix(in srgb, var(--ui-text) 9%, var(--ui-surface)); color: var(--ui-text); }` }));
  let boite, depuis;
  function montrer([titre, texte, plus]) { // Une destination hors de l'écran courant : elle s'ouvre par-dessus, Échap ou Retour ramènent au lien.
    if (!boite) { boite = cree('dialog', { className: 'suite-boite' }); boite.setAttribute('aria-labelledby', 'suite-t'); boite.addEventListener('close', () => depuis?.focus({ preventScroll: true })); boite.addEventListener('click', (e) => { if (e.target === boite) { const r = boite.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) boite.close(); } }); document.body.append(boite); }
    const h = cree('h2', { id: 'suite-t', tabIndex: -1, textContent: titre }), retour = cree('button', { type: 'button', className: 'retour', textContent: plus?.fin === undefined ? 'Retour' : 'Annuler', onclick: () => boite.close() });
    if (plus?.choix) {
      const f = cree('form', {}, h, cree('p', { textContent: texte }), cree('fieldset', {}, ...plus.choix.map((c, i) => cree('label', {}, cree('input', { type: 'radio', name: 'c', value: c, checked: !i }), c))), cree('button', { type: 'submit', textContent: plus.bouton || 'Valider' }), retour);
      f.addEventListener('submit', (e) => { e.preventDefault(); const v = new FormData(f).get('c'); montrer([plus.titre || 'C’est noté', plus.fin.replace('{}', v)]); }); boite.replaceChildren(f);
    } else boite.replaceChildren(h, cree('p', { textContent: texte }), Array.isArray(plus) && cree('ul', {}, ...plus.map((x) => cree('li', { textContent: Array.isArray(x) ? `${x[0]} : ${x[1]}` : x }))) || '', retour);
    if (!boite.open) boite.showModal(); h.focus();
  }
  const page = document.querySelector('.page, .fond'), titre = page?.querySelector('h2, h1'), texte = page?.querySelector('p'), image = page?.querySelector('img'), rangs = page?.querySelector('.rgs');
  const debut = page && [titre?.textContent, texte?.textContent, rangs ? [...rangs.children].map((l) => [l.querySelector('b').textContent, l.querySelector('small').textContent, l.querySelector('em')?.textContent || '']) : image?.getAttribute('src').match(/([\w-]+)\.svg/)[1]];
  function remplir([t, x, plus]) {
    titre.textContent = t; if (texte) texte.textContent = x || '';
    if (rangs && Array.isArray(plus)) rangs.replaceChildren(...plus.map(([a, b, c]) => cree('li', {}, cree('span', {}, cree('b', { textContent: a }), cree('small', { textContent: b })), c && cree('em', { textContent: c }))));
    if (image && typeof plus === 'string') image.src = `../images/${plus}.svg`;
  }
  const chercher = (mot) => { const m = norme(mot.trim()), l = DONNEES.recherche.filter(([a, b]) => norme(`${a} ${b}`).includes(m)); montrer(l.length ? [`${l.length} résultat${l.length > 1 ? 's' : ''} pour « ${mot} »`, '', l] : ['Rien à ce nom', `Essayez « ${DONNEES.recherche[0][0].toLowerCase()} ».`]); };
  document.addEventListener('click', (e) => {
    const n = e.target.closest('a[href^="#"], [data-suite]'); if (!n || n.closest('.suite-boite') || e.defaultPrevented && !n.closest('.sq') || (n.hash?.length > 1 && document.getElementById(decodeURIComponent(n.hash.slice(1))))) return; e.preventDefault(); const cle = nom(n); depuis = n;
    if (DONNEES.recherche && n.closest('.aides')) { const c = document.querySelector('input'); c.value = n.textContent; return chercher(n.textContent); }
    const dansPage = page && titre && (n.matches('.logo') || (n.closest('nav, .cote, .panneau') && !n.matches('.btn, .rond:not([data-un] *)')));
    const d = DONNEES[cle] || (dansPage && (n.matches('.logo') || cle === accueil || cle === debut[0]) ? debut : COMMUNES[cle]); if (!d) return console.warn(`Lien sans suite : ${cle}`);
    if (!dansPage) return montrer(d); remplir(d);
    const vise = n.matches('.logo') ? accueil : cle; document.querySelectorAll('nav a, .rail2 button').forEach((x) => { if (x.closest('nav, .rail2').querySelector('[aria-current]') || x === n) { if (nom(x) === vise) x.setAttribute('aria-current', 'page'); else if ([...x.closest('nav, .rail2').querySelectorAll('a, button')].some((y) => nom(y) === vise)) x.removeAttribute('aria-current'); } });
    const menu = n.closest('.volet, .panneau, .total'); if (menu) { const b = document.querySelector(`[data-ouvre="${menu.id}"]`); menu.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus({ preventScroll: true }); }
  });
  const accueil = (() => { const n = document.querySelector('nav [aria-current]'); return n && nom(n); })();
  document.addEventListener('submit', (e) => {
    const f = e.target; if (f.closest('.suite-boite')) return; e.preventDefault(); depuis = f.querySelector('button, input'); const champs = [...f.querySelectorAll('input:not([type=checkbox], [type=radio])')], vide = champs.find((c) => !c.value.trim());
    if (vide) { vide.focus(); return montrer(['Il manque une réponse', `Remplissez « ${vide.labels[0].textContent.trim()} », puis recommencez.`]); }
    if (DONNEES.recherche) return chercher(champs[0].value); if (DONNEES.envoi) { montrer([DONNEES.envoi[0], DONNEES.envoi[1].replace('{}', champs[0].value)]); f.reset(); }
  });
})();
