/* Assistant de configuration. Les étapes sont lues dans la page : ajouter une <section data-etape data-nom> suffit.
   data-si="champ=valeur" : l'étape n'apparaît que pour cette réponse. */
document.querySelectorAll('[data-wizard]').forEach((wz) => {
  const $ = (s) => wz.querySelector(s), sections = [...wz.querySelectorAll('[data-etape]')];
  const phase = document.querySelector('[data-phase-nom]'); // légende de la démo, facultative
  let ici = 'accueil', depuisBilan = false, garde = 'velo';

  const val = (n) => new FormData(wz).get(n);
  const etapes = () => sections.filter((s) => { if (!s.dataset.nom) return false; const [n, v] = (s.dataset.si || '').split('='); return !n || val(n) === v; });
  const cree = (t, texte, attrs = {}) => { const n = document.createElement(t); n.textContent = texte; for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };

  function bilan() {
    const lignes = [['Vélo', val('velo'), 'velo'], ...(val('velo') === 'Vélo électrique' ? [['Batterie', val('batterie'), 'batterie']] : []), ['Trajets', `${val('km')} km par semaine${val('pluie') ? ', pluie comprise' : ''}`, 'trajets']];
    $('[data-bilan]').replaceChildren(...lignes.map(([dt, dd, id]) => {
      const d = document.createElement('div'), b = cree('button', 'Modifier', { type: 'button', 'aria-label': `Modifier : ${dt}` });
      b.addEventListener('click', () => { depuisBilan = true; aller(id, -1); }); d.append(cree('dt', dt), cree('dd', dd), b); return d;
    }));
  }
  function resultat() {
    const froid = val('velo') === 'Vélo électrique' && val('batterie') === 'Au garage';
    const jours = Math.max(5, Math.round(200 / val('km') * 7 * (val('pluie') ? .5 : 1))), d = new Date(Date.now() + (froid ? 1 : jours) * 864e5);
    $('[data-quoi]').textContent = froid ? 'Rentrer la batterie au chaud' : 'Graisser la chaîne';
    $('[data-quand]').textContent = `${d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}, ${froid ? 'avant le gel' : 'soit environ 200 km'}`;
  }
  function aller(id, sens = 1, focus = true) {
    ici = id; const plan = etapes(), n = plan.findIndex((s) => s.dataset.etape === id), s = sections.find((x) => x.dataset.etape === id);
    if (id === 'bilan') { bilan(); depuisBilan = false; } if (id === 'fin') resultat();
    sections.forEach((x) => { x.hidden = x !== s; x.classList.remove('vient'); });
    s.style.setProperty('--sens', sens); if (focus) s.classList.add('vient');
    $('[data-etapes]').replaceChildren(...plan.map((x, i) => cree('li', x.dataset.nom, { class: id === 'fin' || (n >= 0 && i < n) ? 'est-fait' : '', ...(i === n ? { 'aria-current': 'step' } : {}) })));
    $('[data-ou]').textContent = n >= 0 ? `Étape ${n + 1} sur ${plan.length}` : { accueil: 'Première ouverture', fin: 'Terminé', pause: 'En attente' }[id];
    $('[data-retour]').hidden = n < 0; $('[data-tard]').hidden = id === 'fin' || id === 'pause';
    $('[data-suite]').textContent = { accueil: 'Commencer', bilan: 'Créer mon rappel', fin: 'Recommencer', pause: 'Reprendre' }[id] || (depuisBilan ? 'Enregistrer' : 'Continuer');
    if (phase) phase.textContent = `Nom de cette phase : ${s.dataset.phase}`;
    if (focus) s.querySelector('h2').focus({ preventScroll: true });
  }
  wz.addEventListener('submit', (e) => {
    e.preventDefault(); const plan = etapes().map((s) => s.dataset.etape), n = plan.indexOf(ici);
    if (ici === 'fin') { wz.reset(); return aller('accueil', -1); }
    if (ici === 'pause') return aller(garde);
    if (depuisBilan) return aller(ici === 'velo' && val('velo') === 'Vélo électrique' ? 'batterie' : 'bilan');
    aller(ici === 'accueil' ? plan[0] : plan[n + 1] || 'fin');
  });
  $('[data-retour]').addEventListener('click', () => { const plan = etapes().map((s) => s.dataset.etape), n = plan.indexOf(ici); depuisBilan = false; aller(n > 0 ? plan[n - 1] : 'accueil', -1); });
  $('[data-tard]').addEventListener('click', () => { garde = ici === 'accueil' ? 'velo' : ici; aller('pause'); });
  wz.addEventListener('change', () => { // le plan change tout de suite si une réponse ajoute une étape
    const plan = etapes(), n = plan.findIndex((s) => s.dataset.etape === ici); if (n < 0) return;
    $('[data-etapes]').replaceChildren(...plan.map((x, i) => cree('li', x.dataset.nom, { class: i < n ? 'est-fait' : '', ...(i === n ? { 'aria-current': 'step' } : {}) }))); $('[data-ou]').textContent = `Étape ${n + 1} sur ${plan.length}`;
  });
  aller('accueil', 1, false);
});
