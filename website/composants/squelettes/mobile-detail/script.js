const cree = (balise, props = {}, ...enfants) => { const n = Object.assign(document.createElement(balise), props); n.append(...enfants); return n; };
const sorties = [
  { nom: 'Dîner à douze', quand: 'Samedi, 20 h', texte: 'Une seule table, le marché du matin, et la cuisine ouverte.', image: 'table', prix: 38, libres: 5 },
  { nom: 'Initiation au tour', quand: 'Samedi, 10 h', texte: 'Deux heures de terre, un bol à emporter, cuisson comprise.', image: 'poterie', prix: 45, libres: 3 },
  { nom: 'Nuit au bord de l’eau', quand: 'Vendredi, 19 h', texte: 'Trois groupes, la rivière, et le dernier bus à minuit.', image: 'concert', prix: 12, libres: 8 },
];
const $ = (id) => document.getElementById(id), calme = matchMedia('(prefers-reduced-motion: reduce)').matches; let s = sorties[0]; sorties.forEach((x) => { x.places = 2; });
const afficher = () => {
  $('photo').src = `../images/${s.image}.svg`; $('nom').textContent = s.nom; $('quand').textContent = s.quand; $('texte').textContent = s.texte; $('places').textContent = s.places; $('total').textContent = `${s.places * s.prix} €`;
  $('reste').textContent = s.faite ? 'Réservé, c’est noté' : `${s.libres} places libres`; $('reserver').textContent = s.faite ? 'Annuler' : 'Réserver'; $('detail').classList.toggle('faite', !!s.faite);
  $('moins').disabled = s.faite || s.places < 2; $('plus').disabled = s.faite || s.places >= s.libres; $('coeur').setAttribute('aria-pressed', !!s.gardee);
};
const passer = (vers, sens) => { $('liste').hidden = vers !== 'liste'; $('detail').hidden = vers === 'liste'; if (!calme) $(vers).animate([{ transform: `translateX(${sens * 100}%)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.16, 1, .3, 1)' }); };
$('moins').addEventListener('click', () => { s.places--; afficher(); }); $('plus').addEventListener('click', () => { s.places++; afficher(); });
$('coeur').addEventListener('click', () => { s.gardee = !s.gardee; afficher(); }); $('reserver').addEventListener('click', () => { s.faite = !s.faite; afficher(); });
$('retour').addEventListener('click', () => { passer('liste', -1); $('cartes').children[sorties.indexOf(s)].focus({ preventScroll: true }); });
$('cartes').append(...sorties.map((x) => cree('button', { type: 'button', onclick: () => { s = x; afficher(); passer('detail', 1); $('nom').focus({ preventScroll: true }); } }, cree('img', { src: `../images/${x.image}.svg`, alt: '', width: 900, height: 600 }), x.nom)));
afficher();
