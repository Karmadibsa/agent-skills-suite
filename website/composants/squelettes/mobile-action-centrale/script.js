const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
// La barre change vraiment d'écran ; chaque écran garde sa position de lecture.
const aller = (nom) => {
  document.querySelectorAll('[data-vue]').forEach((v) => { v.hidden = v.dataset.vue !== nom; });
  document.querySelectorAll('[data-vers]').forEach((b) => { if (b.dataset.vers === nom) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
};
document.querySelectorAll('[data-vers]').forEach((b) => b.addEventListener('click', () => aller(b.dataset.vers)));

const plats = [['Œuf, tomates, basilic', 'Inès', 'plat'], ['Le marché de jeudi', 'Bilal', 'legumes'], ['Dîner de samedi', 'Vous', 'table']], $ = (id) => document.getElementById(id);
const tuile = ([nom, par, image], neuve) => cree('div', { className: neuve ? 'tuile neuve' : 'tuile' }, cree('img', { src: `../images/${image}.svg`, alt: '', width: 900, height: 600 }), cree('b', { textContent: nom }), cree('small', { textContent: par === 'Vous' ? 'Par vous' : `Par ${par}` }));
const afficher = (neuf) => {
  $('plats').replaceChildren(...plats.map((p, i) => tuile(p, neuf && i === 0)));
  document.querySelectorAll('[data-jour]').forEach((s, i) => { const choix = s.value || (i < 2 ? plats[plats.length - 1 - i][0] : ''); s.replaceChildren(cree('option', { value: '', textContent: 'On verra' }), ...plats.map(([n]) => cree('option', { value: n, textContent: n }))); s.value = choix; });
  const gens = {}; plats.forEach(([, par]) => { gens[par] = (gens[par] || 0) + 1; }); $('gens').replaceChildren(...Object.entries(gens).map(([g, n]) => cree('p', {}, g, cree('span', { className: 'doux', textContent: `${n} plat${n > 1 ? 's' : ''}` }))));
};
const courses = [...document.querySelectorAll('.courses input')], compter = () => { const n = courses.filter((c) => !c.checked).length; $('reste').textContent = n ? `Encore ${n} à prendre` : 'Tout est dans le panier'; };
courses.forEach((c) => c.addEventListener('change', compter)); compter(); afficher();
$('ajouter').addEventListener('click', () => $('fiche').showModal()); $('annuler').addEventListener('click', () => $('fiche').close());
$('fiche').addEventListener('click', (e) => { if (e.target === $('fiche')) $('fiche').close(); });
$('formulaire').addEventListener('submit', (e) => { const nom = $('nom').value.trim(); if (!nom) { e.preventDefault(); return; } plats.unshift([nom, 'Vous', new FormData(e.target).get('image')]); e.target.reset(); aller('carnet'); afficher(true); });
