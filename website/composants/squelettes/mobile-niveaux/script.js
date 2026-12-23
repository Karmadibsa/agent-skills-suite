const modele = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);
const rayons = { Légumes: { 'De saison': ['Carottes', 'Poireaux', 'Courge', 'Chou'], 'En vrac': ['Pommes de terre', 'Oignons'], 'Herbes fraîches': ['Persil', 'Thym', 'Basilic'] }, Fruits: { 'De saison': ['Pommes', 'Poires', 'Clémentines'], 'Secs': ['Noix', 'Noisettes'] }, Épicerie: { 'Farines': ['Blé', 'Épeautre', 'Seigle'], 'Conserves': ['Tomates', 'Pois chiches'] } };
const $ = (id) => document.getElementById(id), panier = new Set(), calme = matchMedia('(prefers-reduced-motion: reduce)').matches; let chemin = [];
const niveau = () => (chemin.at(-1) === 'Panier' ? [...panier] : chemin.reduce((n, cle) => n[cle], rayons));
const icone = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);
function afficher(sens) {
  const ici = niveau(), produits = Array.isArray(ici);
  $('titre').textContent = chemin.at(-1) || 'Le marché'; $('retour').hidden = !chemin.length; $('retour').setAttribute('aria-label', `Retour à ${chemin.at(-2) || 'Le marché'}`); $('photo').classList.toggle('petite', chemin.length > 0);
  $('liste').replaceChildren(...(produits ? ici : Object.keys(ici)).map((nom) => {
    const li = modele('m-rang'), b = li.querySelector('button'); b.querySelector('span').textContent = nom;
    if (!produits) { b.onclick = () => { chemin.push(nom); afficher(1); }; return li; }
    const etat = () => { const oui = panier.has(nom); b.classList.toggle('dedans', oui); b.setAttribute('aria-pressed', oui); b.lastElementChild.replaceWith(icone(oui ? 'm-ok' : 'm-plus')); };
    b.onclick = () => { panier.has(nom) ? panier.delete(nom) : panier.add(nom); etat(); compter(); }; etat(); return li;
  }));
  if (produits && !ici.length) $('liste').append(Object.assign(document.createElement('li'), { className: 'rien', textContent: 'Votre panier est vide. Ouvrez un rayon et touchez un produit pour l’ajouter.' }));
  if (!sens) return; $('titre').focus({ preventScroll: true });
  if (!calme) [$('liste'), $('titre')].forEach((n) => n.animate([{ transform: `translateX(${sens * 70}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.16, 1, .3, 1)' }));
}
const compter = () => { $('sac').querySelector('i').textContent = panier.size; $('sac').setAttribute('aria-label', panier.size ? `Panier, ${panier.size} : ${[...panier].join(', ')}` : 'Panier, vide'); };
$('retour').addEventListener('click', () => { chemin.pop(); afficher(-1); });
$('sac').addEventListener('click', () => { if (chemin.at(-1) === 'Panier') return; chemin.push('Panier'); afficher(1); });
afficher();
