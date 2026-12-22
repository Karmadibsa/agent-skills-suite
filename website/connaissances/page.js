/* Page des fiches : titres et résumés sont dans le HTML ; le texte complet arrive à la première ouverture ou recherche. */
(() => {
  'use strict';
  const { charger, dire, creer, copier, norme } = window.site, $ = (id) => document.getElementById(id);
  const lignes = [...document.querySelectorAll('.know-entry')], q = $('know-q'), sujet = $('know-domaine'), types = [...document.querySelectorAll('[data-nature]')];
  const NIVEAUX = { N1: 'Loi ou norme', N2: 'Étude', N3: 'Standard ou retour de terrain', N4: 'Convention technique', N5: 'Choix motivé', N6: 'Hypothèse à vérifier' };
  const enClair = (n) => [...new Set((n || '').match(/N[1-6]/g) || [])].map((x) => NIVEAUX[x]).join(', ') || n || '';
  let mots = null, S = null, F = null;
  const pret = () => charger('fiches.js').then(() => Promise.all([charger('selection.js'), charger('mouvement.js')])).then(() => {
    if (F) return; F = new Map(window.CONNAISSANCES_FICHES.map((f) => [f.id, f])); S = window.selectionConnaissances;
    mots = new Map([...F.values()].map((f) => [f.id, norme([f.titre, f.resume, f.domaine, f.composant?.nom || '', f.controle?.regle || '', f.source, ...f.article.map((a) => `${a.h} ${a.p}`)].join(' '))]));
    construirePanier(); filtrer();
  }).catch(() => dire('Chargement impossible. Vérifiez votre connexion, puis réessayez.'));

  /* ---------- Une fiche ---------- */
  function remplir(d) {
    if (d.querySelector('.corps')) return; const f = F.get(d.id); if (!f) return;
    const t = f.tableau, c = f.composant;
    const tableau = t && creer('div', { class: 'know-table-wrap', tabindex: '0', role: 'group', 'aria-label': t.caption || 'Tableau' }, creer('table', { class: 'know-table' }, t.caption && creer('caption', { text: t.caption }), creer('thead', {}, creer('tr', {}, ...t.headers.map((h) => creer('th', { scope: 'col', text: h })))), creer('tbody', {}, ...t.rows.map((r) => creer('tr', {}, ...r.map((x, i) => creer(i ? 'td' : 'th', i ? { text: x } : { scope: 'row', text: x })))))));
    const essai = c?.motion ? window.creerDemoMouvement(c.motion, creer) : c && creer('div', { class: 'essai' }, creer('iframe', { title: `Démo : ${c.nom}`, src: `../composants/${c.slug}/demo.html?theme=light` }), creer('p', { text: c.legende }), creer('p', {}, creer('a', { href: `../composants/#${c.slug}`, text: `Ouvrir « ${c.nom} »` })));
    const controle = f.controle && creer('dl', { class: 'controle' }, ...[['La règle', f.controle.regle], ['Comment vérifier', f.controle.verif], ['À éviter', f.controle.eviter]].map(([a, b]) => creer('div', {}, creer('dt', { text: a }), creer('dd', { text: b }))));
    d.append(creer('div', { class: 'corps' },
      creer('div', { class: 'texte' }, creer('p', { class: 'etiquette', text: `${f.nature === 'conseil' ? 'Conseil' : 'Principe'}, ${f.domaine}. Preuve : ${enClair(f.niveau).toLowerCase()}.` }), ...f.article.map((a) => creer('section', {}, creer('h3', { text: a.h }), creer('p', { text: a.p }))),
        ...(f.sources || []).map((s) => creer('div', { class: 'source' }, creer('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.label }), creer('p', { text: `${enClair(s.niveau)}. ${s.ceQuelleDit}` }), creer('p', { text: `Ce qu’on en fait : ${s.application}` })))),
      creer('div', { class: 'cote' }, essai, controle), tableau,
      creer('div', { class: 'rangee know-prompt-row' }, creer('button', { type: 'button', class: 'bouton petit', text: 'Copier pour mon IA', onclick: () => donner(S.consigne([f])) }), creer('button', { type: 'button', class: 'puce know-lot-btn', 'data-id': f.id, 'aria-pressed': 'false', onclick: () => basculer(f.id) }), creer('a', { class: 'puce', href: f.skill.url, target: '_blank', rel: 'noopener', text: 'Lire la fiche du skill' }))));
    marquer();
  }
  document.addEventListener('toggle', (e) => { const d = e.target; if (d.open && d.matches?.('.know-entry')) pret().then(() => { if (F) remplir(d); }); }, true);
  document.addEventListener('pointerover', (e) => { if (e.target.closest?.('.know-entry')) pret(); }, { once: true, passive: true });

  /* ---------- Filtres ---------- */
  function filtrer() {
    const cherche = norme(q.value).split(/\s+/).filter(Boolean), nature = types.find((b) => b.getAttribute('aria-pressed') === 'true').dataset.nature; let n = 0;
    if (cherche.length && !mots) return pret();
    lignes.forEach((d) => { const ok = (!nature || (nature === 'conseil') === d.hasAttribute('data-conseil')) && (!sujet.value || d.dataset.d === sujet.value) && cherche.every((m) => mots.get(d.id)?.includes(m)); d.hidden = !ok; if (ok) n++; });
    document.querySelectorAll('.chapitre').forEach((c) => { c.hidden = !c.querySelector('.know-entry:not([hidden])'); });
    $('know-empty').hidden = n > 0; $('know-count').textContent = n === lignes.length ? `${n} fiches` : `${n} fiche${n > 1 ? 's' : ''} sur ${lignes.length}`;
  }
  q.addEventListener('focus', pret, { once: true }); q.addEventListener('input', filtrer); sujet.addEventListener('change', filtrer);
  types.forEach((b) => b.addEventListener('click', () => { types.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); filtrer(); }));
  const toutRevoir = () => { q.value = ''; sujet.value = ''; types.forEach((x, i) => x.setAttribute('aria-pressed', String(!i))); filtrer(); };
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
    $('basket-title').textContent = seul ? 'Copie à la main' : 'Ma sélection'; $('know-lot-clear').hidden = !!seul;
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
    const d = $(decodeURIComponent(location.hash.slice(1))); if (!d?.matches('.know-entry')) return;
    if (d.hidden) toutRevoir(); d.open = true; pret().then(() => { if (F) { remplir(d); d.scrollIntoView({ block: 'start', behavior: 'instant' }); } });
  }
  addEventListener('hashchange', viser); viser();
  try { if ((JSON.parse(localStorage.getItem('ass-knowledge-lot')) || []).length) pret(); } catch { /* rien d'enregistré */ }
})();
