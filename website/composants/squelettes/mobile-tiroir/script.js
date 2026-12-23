const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
const commandes = [{ nom: 'Chaise 04', image: 'chaise', etat: 'expedier' }, { nom: 'Table Orme', image: 'table', etat: 'atelier' }, { nom: 'Façades vertes', image: 'cuisine-apres', etat: 'atelier' }];
const NOMS = { atelier: 'En atelier', expedier: 'À expédier', route: 'En route' }, SUITE = { atelier: 'expedier', expedier: 'route' }, ORDRE = { atelier: 'C’est prêt', expedier: 'C’est parti' };
const $ = (id) => document.getElementById(id), boite = $('tiroir'), liens = [...document.querySelectorAll('[data-etat]')], SORTIE = 'translateX(-100%)'; let etat = '';
// La boîte native garde le focus, se ferme avec Échap et rend le focus au bouton.
const fermer = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return boite.close();
  boite.animate([{}, { transform: SORTIE }], { duration: 180, easing: 'ease-in' }).finished.then(() => boite.close());
};
const afficher = () => {
  const vues = commandes.filter((c) => !etat || c.etat === etat);
  $('titre').textContent = etat ? NOMS[etat] : 'Commandes'; $('nombre').textContent = vues.length ? `${vues.length} commande${vues.length > 1 ? 's' : ''}` : 'Rien ici pour le moment';
  $('cartes').replaceChildren(...vues.map((c) => cree('article', { className: 'carte' }, cree('img', { src: `../images/${c.image}.svg`, alt: '', width: 900, height: 600 }), cree('div', {}, cree('p', {}, cree('b', { textContent: c.nom }), cree('span', { className: 'doux', textContent: NOMS[c.etat] })), ORDRE[c.etat] ? cree('button', { type: 'button', textContent: ORDRE[c.etat], onclick: () => { c.etat = SUITE[c.etat]; afficher(); $('titre').focus(); } }) : ''))));
  liens.forEach((b) => { b.querySelector('i').textContent = commandes.filter((c) => !b.dataset.etat || c.etat === b.dataset.etat).length; if (b.dataset.etat === etat) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
};
liens.forEach((b) => b.addEventListener('click', () => { etat = b.dataset.etat; afficher(); fermer(); }));
$('menu').addEventListener('click', () => boite.showModal()); $('fermer').addEventListener('click', fermer);
boite.addEventListener('click', (e) => { if (e.target === boite && e.clientX > boite.getBoundingClientRect().right) fermer(); });
let depart = 0; boite.addEventListener('touchstart', (e) => { depart = e.touches[0].clientX; }, { passive: true }); boite.addEventListener('touchend', (e) => { if (depart - e.changedTouches[0].clientX > 60) fermer(); });
afficher();
