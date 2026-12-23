/* Page des composants, au démarrage : presque rien. Une carte est d'abord un simple lien ; elle devient
   une vraie démo quand on s'en approche. Les catalogues et l'atelier arrivent à la première demande. */
(() => {
  'use strict';
  const { charger, creer, dire } = window.site;
  const ouvrir = () => charger('catalog.js').then(() => charger('squelettes.js')).then(() => charger('library.js')).catch(() => dire('Chargement impossible. Vérifiez votre connexion, puis réessayez.'));
  const pieces = [...document.querySelectorAll('.piece')], q = document.getElementById('q'), outils = document.querySelector('.outils');
  const vivantes = [], vues = new Set(), MAX = innerWidth < 700 ? 6 : 18;
  const boite = (a) => a.closest('.vive') || a, tel = (a) => 'tel' in a.dataset;
  // La page complète ces deux crochets quand un style ou un réglage est actif.
  const vitrine = window.vitrine = { pieces, boite, vivantes, theme: () => 'light', apres: null };

  /* Un écran de téléphone garde toujours ses vraies proportions, 390 × 844, puis se réduit d'un bloc. */
  function cadrer(coque) {
    const b = coque.parentElement, c = getComputedStyle(b), l = b.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), h = b.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom);
    if (l > 0 && h > 0) coque.style.setProperty('--z', Math.min(1, l / 410, h / 864).toFixed(4));
  }
  /* Le projecteur : tout s'assombrit, sauf la partie dont on parle. Il s'efface dès qu'on touche à la démo. */
  function eclairer(f, sel, montre) {
    const d = f.contentDocument; d?.getElementById('lumiere')?.remove(); if (!d?.body || !sel) return false;
    const n = [...d.querySelectorAll(sel)].find((x) => { const r = x.getBoundingClientRect(); return r.width && r.height && x.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) !== false; });
    if (!n) { const b = montre && d.querySelector(montre); if (b) { b.click(); setTimeout(() => eclairer(f, sel), 520); } return Boolean(b); }
    const ouvert = d.querySelector('dialog[open]'); if (ouvert && !ouvert.contains(n) && !n.contains(ouvert)) ouvert.close();
    n.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const r = n.getBoundingClientRect(), L = d.documentElement.clientWidth, H = d.defaultView.innerHeight, g = 6, x = Math.max(4, r.left - g), y = Math.max(4, r.top - g), a = Math.min(L - 4, r.right + g), b = Math.min(H - 4, r.bottom + g), arrondi = parseFloat(d.defaultView.getComputedStyle(n).borderTopLeftRadius) || 10;
    const l = d.createElement('div'); l.id = 'lumiere'; l.popover = 'manual'; l.dataset.hVu = 1;
    l.style.cssText = `position:fixed;inset:auto;left:${x}px;top:${y}px;width:${a - x}px;height:${b - y}px;margin:0;padding:0;border:0;overflow:visible;background:none;border-radius:${Math.min(arrondi + g, 40)}px;box-shadow:0 0 0 4px #ffc21f,0 0 0 4000px rgb(19 13 27/${f.closest('.vive') ? .4 : .58});pointer-events:none`;
    d.body.append(l); l.showPopover?.();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    const eteindre = () => { l.remove(); f.dispatchEvent(new CustomEvent('eteinte')); }; ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((t) => d.addEventListener(t, eteindre, { once: true, passive: true })); return true;
  }
  function ajuster(f) { // Une démo plus haute que sa carte est réduite, jusqu'à 60 %.
    if (f.parentElement.className === 'coque') return cadrer(f.parentElement);
    const n = f.contentDocument?.querySelector('[data-snippet]'); if (!n || !f.isConnected) return;
    f.style.zoom = 1; const h = Math.max(n.scrollHeight, n.getBoundingClientRect().height) + (n.getBoundingClientRect().left > 4 ? 28 : 0);
    if (h > f.clientHeight + 4) f.style.zoom = Math.max(.6, f.clientHeight / h);
  }
  function animer(a) {
    if (boite(a) !== a) return;
    while (vivantes.length >= MAX) { const loin = vivantes.find((x) => !vues.has(x) && !boite(x).contains(document.activeElement)); if (!loin) return; endormir(loin); }
    const b = creer('div', { class: tel(a) ? 'vive tel' : 'vive', style: a.getAttribute('style') }), f = creer('iframe', { title: `${a.textContent}, démo`, src: `${a.getAttribute('href')}?theme=${vitrine.theme()}` });
    f.addEventListener('load', () => {
      const d = f.contentDocument; if (!d?.body) return; d.body.classList.add('is-preview'); if ('defile' in a.dataset) d.body.classList.add('defile');
      vitrine.apres?.(f, a); ajuster(f); f.classList.add('prete'); if (a.dataset.vise) eclairer(f, a.dataset.vise);
    });
    const actif = document.activeElement; a.before(b); b.append(a, tel(a) ? creer('div', { class: 'coque' }) : f); if (tel(a)) { b.lastChild.append(f); cadrer(b.lastChild); } vivantes.push(a); if (actif === a) a.focus({ preventScroll: true });
  }
  function endormir(a) { const b = boite(a); if (b !== a) b.replaceWith(a); vivantes.splice(vivantes.indexOf(a), 1); }
  Object.assign(vitrine, { ajuster, cadrer, eclairer }); vitrine.rafraichir = () => { vues.forEach((a) => { if (!a.hidden) animer(a); }); };

  // Rien ne démarre sans un vrai geste, ni pendant un défilement rapide.
  let geste = false, attente; const bientot = () => { clearTimeout(attente); if (geste) attente = setTimeout(vitrine.rafraichir, 180); };
  const io = new IntersectionObserver((es) => { es.forEach((e) => { const a = e.target.classList.contains('vive') ? e.target.querySelector('.piece') : e.target; e.isIntersecting ? vues.add(a) : vues.delete(a); }); bientot(); }, { rootMargin: '160px' });
  pieces.forEach((a) => io.observe(a));
  if (!navigator.connection?.saveData) ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, () => { if (!geste) { geste = true; bientot(); } }, { passive: true, once: true }));

  // Le lien mène à la démo seule ; ici il ouvre la fiche en grand. Ctrl + clic garde le comportement normal.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.piece'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); location.hash = a.getAttribute('href').replace('/demo.html', ''); ouvrir();
  });
  ['pointerover', 'focusin', 'touchstart'].forEach((t) => document.addEventListener(t, (e) => { if (e.target.closest?.('.outils, .piece')) ouvrir(); }, { passive: true }));

  /* ---------- Filtres : une famille à la fois, et la recherche par-dessus ---------- */
  const puces = [...outils.querySelectorAll('nav a')], familles = [...document.querySelectorAll('.famille')], croix = outils.querySelector('.croix'), compte = document.getElementById('lib-count');
  let famille = ''; vitrine.texte = (a) => `${a.textContent} ${a.dataset.q}`;
  function filtrer() {
    const { norme } = window.site, mots = norme(q.value).split(/\s+/).filter(Boolean), n = new Map(); let total = 0;
    pieces.forEach((a) => { const ok = mots.every((m) => norme(vitrine.texte(a)).includes(m)), s = a.closest('.famille').id; a.hidden = boite(a).hidden = !ok; if (ok) { n.set(s, (n.get(s) || 0) + 1); total++; } });
    if (famille && !n.get(famille) && mots.length) famille = '';
    familles.forEach((f) => { f.hidden = !n.get(f.id) || (famille && f.id !== famille); f.querySelector('h2 span').textContent = n.get(f.id) || 0; });
    puces.forEach((p) => { const id = p.hash.slice(1), k = id === 'tout' ? total : n.get(id) || 0; p.dataset.n = k; p.classList.toggle('vide', !k); if (id === (famille || 'tout')) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
    document.getElementById('contenu').classList.toggle('apercu', !famille && !mots.length);
    croix.hidden = !q.value; document.getElementById('vide').hidden = total > 0 || !window.bibliotheque; compte.textContent = mots.length || famille ? `${famille ? n.get(famille) || 0 : total} résultats` : '';
    bientot();
  }
  vitrine.filtrer = filtrer;
  const remonter = () => { if (outils.getBoundingClientRect().top <= 0) scrollTo({ top: outils.offsetTop, behavior: 'instant' }); };
  q.addEventListener('input', () => { ouvrir(); filtrer(); remonter(); });
  croix.addEventListener('click', () => { q.value = ''; filtrer(); q.focus(); });
  document.addEventListener('click', (e) => {
    const p = e.target.closest('.outils nav a, .suite'); if (!p) return; e.preventDefault();
    famille = p.hash === '#tout' ? '' : p.hash.slice(1); history.replaceState(null, '', famille ? p.hash : location.pathname); filtrer(); remonter();
    const choisie = outils.querySelector('nav [aria-current]'), rail = choisie.parentElement; rail.scrollLeft = choisie.offsetLeft - rail.clientWidth / 2; if (p !== choisie) choisie.focus({ preventScroll: true });
  });
  document.getElementById('ouvrir-styles').addEventListener('click', () => ouvrir().then(() => window.bibliotheque?.styles()));

  let lot = []; try { lot = JSON.parse(localStorage.getItem('ass-component-lot')) || []; } catch { /* stockage refusé : pas de lot */ }
  const adresse = () => {
    const id = decodeURIComponent(location.hash.slice(1)); if (!id || id === 'contenu' || id === 'tout') return;
    if (familles.some((f) => f.id === id)) { famille = id; filtrer(); outils.scrollIntoView(); } else ouvrir();
  };
  if (lot.length) ouvrir(); if (q.value) filtrer(); adresse(); addEventListener('hashchange', adresse);
})();
