const modele = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);
// La barre change vraiment d'écran ; chaque écran garde sa position de lecture.
const aller = (nom) => {
  document.querySelectorAll('[data-vue]').forEach((v) => { v.hidden = v.dataset.vue !== nom; });
  document.querySelectorAll('[data-vers]').forEach((b) => { if (b.dataset.vers === nom) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
};
document.querySelectorAll('[data-vers]').forEach((b) => b.addEventListener('click', () => aller(b.dataset.vers)));

const sorties = [
  { nom: 'Nuit au bord de l’eau', quand: 'Vendredi, 19 h', image: 'concert', mots: 'concert musique' },
  { nom: 'Initiation au tour', quand: 'Samedi, 10 h', image: 'poterie', mots: 'poterie atelier' },
  { nom: 'Dîner à douze', quand: 'Samedi, 20 h', image: 'table', mots: 'repas table' },
  { nom: 'Nuit au refuge', quand: 'Dimanche', image: 'montagne', mots: 'marche montagne' },
];
const gardees = new Set(), $ = (id) => document.getElementById(id);
const sansAccent = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ligne = (s) => {
  const n = modele('m-ligne'), coeur = n.querySelector('.coeur');
  n.querySelector('img').src = `../images/${s.image}.svg`; n.querySelector('b').textContent = s.nom; n.querySelector('small').textContent = s.quand;
  coeur.dataset.nom = s.nom; coeur.setAttribute('aria-label', `Garder ${s.nom}`); coeur.setAttribute('aria-pressed', gardees.has(s.nom)); return n;
};
const compteur = document.querySelector('[data-vers="favoris"]').appendChild(document.createElement('i'));
const afficher = () => {
  const mot = sansAccent($('q').value.trim()), vus = sorties.filter((s) => sansAccent(`${s.nom} ${s.quand} ${s.mots}`).includes(mot));
  $('trouve').replaceChildren(...vus.map(ligne)); $('rien').hidden = vus.length > 0;
  $('gardes').replaceChildren(...sorties.filter((s) => gardees.has(s.nom)).map(ligne)); $('aucun').hidden = gardees.size > 0;
  compteur.textContent = gardees.size; compteur.hidden = !gardees.size;
  document.querySelectorAll('.coeur').forEach((c) => c.setAttribute('aria-pressed', gardees.has(c.dataset.nom)));
};
$('une').append(ligne(sorties[0])); $('suite').append(...sorties.slice(1).map(ligne)); afficher();
document.addEventListener('click', (e) => { const c = e.target.closest('.coeur'); if (!c) return; const nom = c.dataset.nom; gardees.has(nom) ? gardees.delete(nom) : gardees.add(nom); const chezFavoris = c.closest('#gardes'); afficher(); if (chezFavoris) document.querySelector('[data-vers="favoris"]').focus(); });
$('q').addEventListener('input', afficher);
$('prenom').addEventListener('input', (e) => { $('salut').textContent = `Bonjour ${e.target.value}`.trim(); });
$('rappel').addEventListener('change', (e) => { $('etat').textContent = e.target.checked ? 'Un rappel la veille de chaque favori.' : 'Aucun rappel prévu.'; });
