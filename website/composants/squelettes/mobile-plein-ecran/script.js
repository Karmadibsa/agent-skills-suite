const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
const pages = [
  ['Assises', 'La chaise 04', 'Chêne massif, tissu que l’on change soi-même.', 'chaise', '#ffd1dc'],
  ['Tables', 'La grande Orme', 'Douze couverts, deux rallonges, une seule planche.', 'table', '#2b1b46'],
  ['Cuisines', 'Les façades vertes', 'On garde vos meubles, on refait ce qui se voit.', 'cuisine-apres', '#fff3d1'],
  ['Atelier', 'Où tout commence', 'Poussez la porte le jeudi, on vous montre.', 'poterie', '#ffcfa3'],
];
const $ = (id) => document.getElementById(id), boite = $('total'), SORTIE = 'translateY(-100%)';
// La boîte native garde le focus, se ferme avec Échap et rend le focus au bouton.
const fermer = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return boite.close();
  boite.animate([{}, { transform: SORTIE }], { duration: 180, easing: 'ease-in' }).finished.then(() => boite.close());
};
$('rayons').append(...pages.map(([nom, titre, mot, image, fond], i) => {
  const b = cree('button', { type: 'button', textContent: nom, onclick: () => {
    $('rayons').querySelector('[aria-current]').removeAttribute('aria-current'); b.setAttribute('aria-current', 'page');
    $('titre').textContent = titre; $('mot').textContent = mot; document.querySelector('.photo img').src = `../images/${image}.svg`; document.querySelector('.ecran').style.setProperty('--sol', fond); fermer();
  } }); if (!i) b.setAttribute('aria-current', 'page'); return b;
}));
$('menu').addEventListener('click', () => boite.showModal()); $('fermer').addEventListener('click', fermer);
