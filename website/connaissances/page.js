/* Page des fiches : titres et résumés sont dans le HTML ; le texte complet arrive à la première ouverture ou recherche. */
(() => {
  'use strict';
  const { charger, dire, creer, copier, norme, calme } = window.site, $ = (id) => document.getElementById(id);
  const lignes = [...document.querySelectorAll('.know-entry')], q = $('know-q'), outils = document.querySelector('.outils'), croix = outils.querySelector('.croix'), page = $('contenu'), parcours = $('parcours');
  const puces = [...outils.querySelectorAll('nav a')], situations = [...document.querySelectorAll('[data-pour][aria-pressed]')];
  const NIVEAUX = { N1: 'Loi ou norme', N2: 'Étude', N3: 'Standard ou retour de terrain', N4: 'Convention technique', N5: 'Choix motivé', N6: 'Hypothèse à vérifier' };
  const enClair = (n) => [...new Set((n || '').match(/N[1-6]/g) || [])].map((x) => NIVEAUX[x]).join(', ') || n || '';
  let mots = null, S = null, F = null;
  const pret = () => charger('fiches.js').then(() => Promise.all([charger('selection.js'), charger('mouvement.js')])).then(() => {
    if (F) return; F = new Map(window.CONNAISSANCES_FICHES.map((f) => [f.id, f])); S = window.selectionConnaissances;
    mots = new Map([...F.values()].map((f) => [f.id, norme([f.titre, f.nomTechnique || '', f.resume, f.domaine, f.composant?.nom || '', f.controle?.regle || '', f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '))]));
    construirePanier(); filtrer();
  }).catch(() => dire('Chargement impossible. Vérifiez votre connexion, puis réessayez.'));

  /* ---------- Lire une fiche : la carte grandit et devient la page de lecture, puis reprend sa place ---------- */
  const lecture = creer('dialog', { id: 'lecture', 'aria-labelledby': 'lecture-titre' }); document.body.append(lecture); let ouverte = '', tour = 0;
  // Un long paragraphe se lit mieux en deux ou trois respirations.
  const souffler = (p) => p.split(/(?<=[.!?…]) (?=[A-ZÀ-Þ«])/).reduce((l, s) => { if (l.length && l.at(-1).length < 130) l[l.length - 1] += ` ${s}`; else l.push(s); return l; }, []).map((s) => creer('p', { text: s }));
  const pli = (titre, ouvert, ...e) => { const d = creer('details', { class: 'pli' }, creer('summary', { text: titre }), ...e); d.open = ouvert; return d; };
  function remplir(id) {
    const f = F.get(id), t = f.tableau, c = f.composant, k = f.controle, suite = lignes.filter((d) => !d.hidden), i = suite.findIndex((d) => d.id === id);
    const tableau = t && creer('div', { class: 'know-table-wrap', tabindex: '0', role: 'group', 'aria-label': t.caption || 'Tableau' }, creer('table', { class: 'know-table' }, creer('thead', {}, creer('tr', {}, ...t.headers.map((h) => creer('th', { scope: 'col', text: h })))), creer('tbody', {}, ...t.rows.map((r) => creer('tr', {}, ...r.map((x, n) => creer(n ? 'td' : 'th', n ? { text: x, 'data-h': t.headers[n] } : { scope: 'row', text: x })))))));
    const essai = c?.motion ? window.creerDemoMouvement(c.motion, creer) : c && creer('div', { class: 'essai' }, creer('iframe', { title: `Démo : ${c.nom}`, 'data-src': `../composants/${c.slug}/demo.html?theme=light` }), creer('p', {}, `${c.legende} `, creer('a', { href: `../composants/#${c.slug}`, text: `Ouvrir « ${c.nom} »` })));
    const aller = (d, mot, cote) => d ? creer('a', { class: `voisine ${cote}`, href: `#${d.id}`, onclick: (e) => { e.preventDefault(); history.replaceState(history.state, '', `#${d.id}`); ouvrir(d.id, cote); } }, creer('span', { text: mot }), creer('b', { text: d.firstChild.textContent })) : creer('span');
    lecture.replaceChildren(
      creer('div', { class: 'barre' }, creer('button', { type: 'button', class: 'puce retour', text: 'Retour', onclick: refermer }), creer('button', { type: 'button', class: 'puce know-lot-btn', 'data-id': id, 'aria-pressed': 'false', onclick: () => basculer(id) })),
      creer('div', { class: 'annonce-fiche' }, creer('h2', { id: 'lecture-titre', tabindex: '-1', text: f.titre }), creer('p', { text: f.resume })),
      creer('div', { class: 'lire' }, k && creer('div', { class: 'bref' }, creer('h3', { text: 'À retenir' }), creer('p', { text: k.regle })), essai,
        ...f.article.map((a) => creer('section', {}, creer('h3', { text: a.h }), ...souffler(a.p))),
        tableau && pli(t.caption || 'Le tableau', true, tableau),
        k && pli('Vérifier chez vous', false, creer('p', { text: k.verif }), creer('p', {}, creer('b', { text: 'À éviter : ' }), k.eviter)),
        pli('D’où ça vient', false, creer('p', { text: `${f.nature === 'conseil' ? 'Un conseil, à adapter' : 'Un principe solide'}. Preuve : ${enClair(f.niveau).toLowerCase()}.` }), ...(f.sources || []).map((s) => creer('div', { class: 'source' }, creer('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.label }), creer('p', { text: s.ceQuelleDit }), creer('p', { text: `Ce qu’on en fait : ${s.application}` }))), f.nomTechnique && creer('p', { class: 'technique', text: `Dans le métier : ${f.nomTechnique}` }), creer('p', {}, creer('a', { href: f.skill.url, target: '_blank', rel: 'noopener', text: 'Lire la fiche du skill' }))),
        creer('div', { class: 'demander' }, creer('h3', { text: 'Et dans votre projet ?' }), creer('p', { text: 'Collez cette demande dans votre IA : elle reprend la fiche et ses sources.' }), creer('div', { class: 'rangee' }, creer('button', { type: 'button', class: 'bouton petit know-plus', text: 'Copier « Explique-moi »', onclick: () => donner(S.enSavoirPlus([f])) }), creer('button', { type: 'button', class: 'bouton petit', text: 'Copier « Applique-le »', onclick: () => donner(S.consigne([f])) }), creer('button', { type: 'button', class: 'puce', text: 'Lire avant de copier', onclick: () => ouvrirPanier(S.enSavoirPlus([f])) }))),
        creer('nav', { class: 'voisines', 'aria-label': 'Fiches voisines' }, aller(suite[i - 1], 'Avant', 'avant'), aller(suite[i + 1], 'Ensuite', 'apres'))));
    marquer(); lecture.scrollTop = 0;
  }
  // La dernière intention gagne : un nouveau geste coupe le trajet en cours.
  function trajet(sens, carte, agir) {
    const n = ++tour, fini = () => { if (n !== tour) return; [lecture, $('lecture-titre'), carte, carte?.firstChild].forEach((x) => { if (x) x.style.viewTransitionName = ''; }); delete document.documentElement.dataset.trajet; lecture.querySelectorAll('[data-src]').forEach((x) => { x.src = x.dataset.src; x.removeAttribute('data-src'); }); };
    const nommer = (a, b, oui) => { if (a) a.style.viewTransitionName = oui ? 'fiche' : ''; if (b) b.style.viewTransitionName = oui ? 'fiche-titre' : ''; };
    lignes.forEach((d) => nommer(d, d.firstChild, false)); if (calme || !document.startViewTransition) { agir(); return fini(); }
    document.documentElement.dataset.trajet = sens; const versCarte = sens === 'fermer';
    nommer(lecture, $('lecture-titre'), versCarte); nommer(carte, carte?.firstChild, sens === 'ouvrir');
    document.startViewTransition(() => { agir(); if (n !== tour) return; nommer(carte, carte?.firstChild, versCarte); nommer(lecture, $('lecture-titre'), !versCarte); }).finished.then(fini, fini);
  }
  const alEcran = (d) => { const r = d.getBoundingClientRect(); return !d.hidden && r.bottom > outils.offsetHeight && r.top < innerHeight; };
  const ouvrir = (id, sens = 'ouvrir') => pret().then(() => {
    if (!F || ouverte === id) return; const carte = $(id); if (carte.hidden) toutRevoir(); ouverte = id;
    trajet(sens, sens === 'ouvrir' && alEcran(carte) ? carte : null, () => { if (ouverte !== id) return; remplir(id); if (!lecture.open) lecture.showModal(); $('lecture-titre').focus({ preventScroll: true }); });
  });
  function fermer() {
    if (!ouverte) return; const carte = $(ouverte); ouverte = ''; if (!alEcran(carte)) carte.scrollIntoView({ block: 'center', behavior: 'instant' });
    trajet('fermer', carte, () => { if (ouverte) return; lecture.close(); carte.focus({ preventScroll: true }); });
  }
  // « Retour » du navigateur, Échap, bouton et clic à côté font la même chose.
  function refermer() { if (history.state?.lecture) history.back(); else { history.replaceState(null, '', location.pathname); fermer(); } }
  lecture.addEventListener('cancel', (e) => { e.preventDefault(); refermer(); }); lecture.addEventListener('click', (e) => { if (e.target === lecture && (e.clientX < lecture.getBoundingClientRect().left || e.clientX > lecture.getBoundingClientRect().right)) refermer(); });
  document.addEventListener('click', (e) => { const d = e.target.closest('a.know-entry, #parcours a'); if (!d || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); history.pushState({ lecture: 1 }, '', d.hash); ouvrir(d.hash.slice(1)); });
  document.addEventListener('pointerover', (e) => { if (e.target.closest?.('.know-entry')) pret(); }, { once: true, passive: true });

  /* ---------- Trouver : une situation OU un sujet, et la recherche par-dessus ---------- */
  let sujet = '', situation = '';
  function filtrer() {
    const cherche = norme(q.value).split(/\s+/).filter(Boolean), parSujet = {}; let total = 0, n = 0; croix.hidden = !q.value;
    if (cherche.length && !mots) return pret();
    lignes.forEach((d) => {
      const trouve = cherche.every((m) => mots.get(d.id)?.includes(m)) && (!situation || d.dataset.pour.split(' ').includes(situation)), ok = trouve && (!sujet || d.dataset.d === sujet);
      if (trouve) { total++; parSujet[d.dataset.d] = (parSujet[d.dataset.d] || 0) + 1; } d.hidden = !ok; if (ok) n++;
    });
    if (sujet && !n && total) { sujet = ''; return filtrer(); }
    puces.forEach((p) => { const s = p.hash.replace('#sujet-', ''), k = p.hash === '#tout' ? total : parSujet[s] || 0; p.dataset.n = k; p.classList.toggle('vide', !k); if (p.hash === '#tout' ? !sujet : s === sujet) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
    situations.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pour === situation)));
    document.querySelectorAll('.chapitre').forEach((c) => { c.hidden = !c.querySelector('.know-entry:not([hidden])'); });
    page.classList.toggle('trie', !!(sujet || situation || cherche.length)); parcours.hidden = !situation;
    $('know-empty').hidden = n > 0; $('know-count').textContent = n === lignes.length ? '' : `${n} fiche${n > 1 ? 's' : ''} sur ${lignes.length}`;
  }
  const remonter = () => { if (outils.getBoundingClientRect().top <= 0) scrollTo({ top: outils.offsetTop, behavior: 'instant' }); };
  q.addEventListener('focus', pret, { once: true }); q.addEventListener('input', () => { filtrer(); remonter(); });
  croix.addEventListener('click', () => { q.value = ''; filtrer(); q.focus(); });
  outils.querySelector('nav').addEventListener('click', (e) => {
    const p = e.target.closest('a'); if (!p) return; e.preventDefault(); sujet = p.hash === '#tout' ? '' : p.hash.replace('#sujet-', ''); if (!sujet) situation = '';
    history.replaceState(null, '', sujet ? p.hash : location.pathname); filtrer(); remonter(); p.parentElement.scrollLeft = p.offsetLeft - p.parentElement.clientWidth / 2;
  });
  // Un parcours : par quoi commencer, puis tout ce qui s'y rattache.
  function choisir(b) {
    situation = situation === b.dataset.pour ? '' : b.dataset.pour; sujet = ''; q.value = ''; history.replaceState(null, '', situation ? `#pour-${situation}` : location.pathname); filtrer(); if (!situation) return;
    const debut = b.dataset.debut.split(' '), n = lignes.filter((d) => !d.hidden).length;
    parcours.replaceChildren(creer('div', {}, creer('h2', { id: 'parcours-titre', tabindex: '-1', text: `Pour ${b.dataset.titre}` }), creer('p', { text: `Commencez par ces trois fiches. ${n - 3} autres suivent, à ouvrir au besoin.` }),
      creer('button', { type: 'button', class: 'bouton', text: 'Copier ce parcours pour mon IA', onclick: () => pret().then(() => S && donner(S.enSavoirPlus(debut.map((id) => F.get(id)), b.dataset.titre))) })),
      creer('ol', {}, ...debut.map((id) => creer('li', {}, creer('a', { href: `#${id}`, text: $(id).firstChild.textContent })))));
    scrollBy({ top: parcours.getBoundingClientRect().top - outils.offsetHeight, behavior: calme ? 'instant' : 'smooth' }); $('parcours-titre').focus({ preventScroll: true }); document.dispatchEvent(new Event('saluer')); pret();
  }
  situations.forEach((b) => b.addEventListener('click', () => choisir(b)));
  const toutRevoir = () => { q.value = sujet = situation = ''; filtrer(); };
  $('know-reset').addEventListener('click', () => { toutRevoir(); q.focus(); });

  /* ---------- Ma sélection, partagée avec la page des composants ---------- */
  let choix = [], panier, fenetre, zone;
  function construirePanier() {
    choix = S.lire().map((f) => f.id); zone = creer('textarea', { id: 'know-prompt', rows: '9', readonly: '', 'aria-label': 'Demande à copier' });
    panier = creer('div', { class: 'panier', id: 'know-lot-bar', hidden: '' }, creer('span', { id: 'know-lot-count' }), creer('button', { type: 'button', class: 'bouton petit', id: 'know-lot-open', 'aria-haspopup': 'dialog', text: 'Voir ma sélection', onclick: () => ouvrirPanier() }));
    fenetre = creer('dialog', { id: 'know-basket', class: 'feuille', 'aria-labelledby': 'basket-title' }, creer('form', { method: 'dialog' }, creer('button', { class: 'puce fermer', text: 'Fermer' })), creer('h2', { id: 'basket-title', text: 'Ma sélection' }), creer('ul', { id: 'know-lot-names' }), zone,
      creer('div', { class: 'rangee' }, creer('button', { type: 'button', class: 'bouton petit', id: 'know-lot-copy', text: 'Copier la demande', onclick: () => copier(zone.value, zone) }), creer('button', { type: 'button', class: 'puce', id: 'know-lot-clear', text: 'Vider ma sélection', onclick: () => { fenetre.close(); choix = []; marquer(); dire('Sélection vidée'); q.focus(); } }), creer('a', { class: 'puce', href: '../composants/', text: 'Ajouter des composants' })));
    document.body.append(panier, fenetre); marquer();
  }
  function ouvrirPanier(seul) {
    $('basket-title').textContent = seul ? 'La demande à copier' : 'Ma sélection'; $('know-lot-clear').hidden = !!seul;
    const fs = choix.map((id) => F.get(id)); $('know-lot-names').replaceChildren(...(seul ? [] : fs.map((f) => creer('li', { text: f.titre })))); zone.value = seul || S.consigne(fs); fenetre.showModal();
  }
  const donner = async (texte) => { if (!(await copier(texte))) { ouvrirPanier(texte); zone.focus(); zone.select(); } };
  function basculer(id) { choix = choix.includes(id) ? choix.filter((x) => x !== id) : [...choix, id]; marquer(); }
  function marquer() {
    try { localStorage.setItem(S.key, JSON.stringify(choix)); } catch { /* stockage refusé : la sélection vaut pour cette visite */ }
    panier.hidden = !choix.length; $('know-lot-count').textContent = `${choix.length} fiche${choix.length > 1 ? 's' : ''} choisie${choix.length > 1 ? 's' : ''}`;
    document.querySelectorAll('.know-lot-btn').forEach((b) => { const ok = choix.includes(b.dataset.id); b.setAttribute('aria-pressed', String(ok)); b.textContent = ok ? 'Retirer de ma sélection' : 'Ajouter à ma sélection'; });
  }

  /* ---------- Adresses : #une-fiche ---------- */
  function viser() {
    const h = decodeURIComponent(location.hash.slice(1)); if (!$(h)?.matches('.know-entry')) fermer(); const b = situations.find((x) => `pour-${x.dataset.pour}` === h); if (b) { if (situation !== b.dataset.pour) choisir(b); return; }
    if (puces.some((p) => p.hash === `#${h}`) && h !== 'tout') { sujet = h.replace('sujet-', ''); filtrer(); return; }
    const d = $(h); if (d?.matches('.know-entry')) ouvrir(h);
  }
  addEventListener('hashchange', viser); addEventListener('popstate', viser); viser();
  try { if ((JSON.parse(localStorage.getItem('ass-knowledge-lot')) || []).length) pret(); } catch { /* rien d'enregistré */ }
})();
