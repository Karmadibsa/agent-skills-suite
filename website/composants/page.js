/* Page des composants, au démarrage : presque rien. Le catalogue complet (160 Ko) et l'atelier
   n'arrivent qu'au premier geste, à la première recherche ou si l'adresse désigne un composant. */
(() => {
  'use strict';
  const { charger, dire } = window.site;
  const ouvrir = () => charger('catalog.js').then(() => charger('library.js')).catch(() => dire('Chargement impossible. Vérifiez votre connexion, puis réessayez.'));

  // Une planche d'images par famille, demandée quand on s'en approche.
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.style.setProperty('--image', `url("${new URL(`../assets/site/planches/${e.target.dataset.planche}.avif`, location.href)}")`);
  }), { rootMargin: '300px' });
  document.querySelectorAll('.famille').forEach((f) => io.observe(f));

  // Le lien mène à la démo seule ; ici on ouvre la fiche. Ctrl + clic garde le comportement normal du lien.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.specimen'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); location.hash = a.getAttribute('href').split('/')[0]; ouvrir();
  });
  ['pointerover', 'focusin', 'touchstart'].forEach((t) => document.addEventListener(t, (e) => { if (e.target.closest?.('.grille, .cherche, .styles')) ouvrir(); }, { passive: true }));
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-style]'); if (b) ouvrir().then(() => window.bibliotheque?.style(b.dataset.style)); });

  let lot = []; try { lot = JSON.parse(localStorage.getItem('ass-component-lot')) || []; } catch { /* stockage refusé : pas de lot */ }
  const adresse = location.hash.slice(1);
  if (lot.length || (adresse && !adresse.startsWith('famille-') && adresse !== 'contenu')) ouvrir();
  addEventListener('hashchange', () => { if (location.hash.length > 1) ouvrir(); });
})();
