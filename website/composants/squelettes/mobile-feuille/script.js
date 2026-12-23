const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
const sorties = [['Nuit au bord de l’eau', 'Vendredi, 19 h', 'concert', 'Écouter'], ['Initiation au tour', 'Samedi, 10 h', 'poterie', 'Fabriquer'], ['Dîner à douze', 'Samedi, 20 h', 'table', 'Manger'], ['Le marché de jeudi', 'Jeudi, 8 h', 'legumes', 'Manger'], ['Nuit au refuge', 'Dimanche', 'montagne', 'Marcher']];
const envies = [['Tout voir', 'plan'], ['Écouter', 'concert'], ['Fabriquer', 'poterie'], ['Manger', 'table'], ['Marcher', 'montagne']];
const $ = (id) => document.getElementById(id), boite = $('feuille'), SORTIE = 'translateY(100%)', image = (nom) => cree('img', { src: `../images/${nom}.svg`, alt: '', width: 900, height: 600 }), garder = (e) => sorties.filter((s) => e === 'Tout voir' || s[3] === e);
// La boîte native garde le focus, se ferme avec Échap et rend le focus au bouton.
const fermer = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return boite.close();
  boite.animate([{}, { transform: SORTIE }], { duration: 180, easing: 'ease-in' }).finished.then(() => boite.close());
};
const choisir = (envie) => {
  $('cartes').replaceChildren(...garder(envie).map(([nom, quand, img]) => cree('article', { className: 'carte' }, image(img), cree('p', {}, cree('b', { textContent: nom }), cree('span', { className: 'doux', textContent: quand })))));
  $('menu').querySelector('span').textContent = envie === 'Tout voir' ? 'Où aller ?' : envie; $('titre').textContent = envie === 'Tout voir' ? 'À Vauclair' : envie;
  $('lieux').querySelectorAll('button').forEach((b) => { if (b.dataset.envie === envie) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); document.querySelector('.vue').scrollTop = 0;
};
$('lieux').append(...envies.map(([nom, img]) => { const b = cree('button', { type: 'button', onclick: () => { choisir(nom); fermer(); } }, image(img), nom, cree('i', { textContent: garder(nom).length })); b.dataset.envie = nom; return b; })); choisir('Tout voir');
$('menu').addEventListener('click', () => boite.showModal()); $('fermer').addEventListener('click', fermer); boite.addEventListener('click', (e) => { if (e.target === boite && e.clientY < boite.getBoundingClientRect().top) fermer(); });
// La feuille suit le doigt : relâchée assez bas, elle part ; sinon elle remonte.
let y0 = null; const poignee = $('poignee');
poignee.addEventListener('pointerdown', (e) => { y0 = e.clientY; poignee.setPointerCapture(e.pointerId); });
poignee.addEventListener('pointermove', (e) => { if (y0 !== null) boite.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
const lacher = (e) => { if (y0 === null) return; const d = e.clientY - y0; y0 = null; boite.style.transform = ''; if (d > 110) fermer(); else boite.animate([{ transform: `translateY(${Math.max(0, d)}px)` }, { transform: 'none' }], { duration: 200, easing: 'ease-out' }); };
poignee.addEventListener('pointerup', lacher); poignee.addEventListener('pointercancel', lacher);
