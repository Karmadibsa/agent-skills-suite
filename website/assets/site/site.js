/* Commun aux pages : copier, dire que c'est fait, animer sans déranger, charger un script à la demande. */
(() => {
  'use strict';
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, toast = document.getElementById('annonce'), charges = new Map(); let tt;
  const dire = (t) => { (document.querySelector('dialog[open]') || document.body).append(toast); toast.textContent = t; toast.classList.add('vu'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('vu'), 2600); };
  // Copie refusée par le navigateur : on sélectionne le texte, la personne n'a plus que Ctrl + C à faire.
  const copier = async (texte, source, fait = 'Copié. Collez-le dans votre IA.') => {
    try { await navigator.clipboard.writeText(texte); dire(fait); return true; }
    catch {
      if (source?.select) { source.focus(); source.select(); }
      else if (source) { const s = getSelection(), r = document.createRange(); r.selectNodeContents(source); s.removeAllRanges(); s.addRange(r); }
      if (source) dire('Copie bloquée : le texte est sélectionné, faites Ctrl + C.');
      return false;
    }
  };
  const charger = (url) => {
    if (!charges.has(url)) charges.set(url, new Promise((ok, non) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = () => { charges.delete(url); non(new Error(url)); }; document.head.append(s); }));
    return charges.get(url);
  };
  const anime = (el, k, o) => (calme ? null : el.animate(k, { easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards', ...o }));
  const creer = (balise, props = {}, ...enfants) => {
    const n = document.createElement(balise);
    for (const [k, v] of Object.entries(props)) { if (k === 'class') n.className = v; else if (k === 'text') n.textContent = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v); }
    n.append(...enfants.filter(Boolean)); return n;
  };
  const norme = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Le bas de page est mis en place par morceaux, une fois le haut affiché : le téléphone reste réactif.
  const repos = window.requestIdleCallback || ((f) => setTimeout(f, 100));
  const suite = [...document.querySelectorAll('.tard')], poser = () => { const s = suite.shift(); if (s) { s.classList.remove('tard'); requestAnimationFrame(() => repos(poser)); } };
  addEventListener('load', () => repos(poser));
  // Les personnages prennent vie au premier geste, sauf mouvement réduit ou économie de données.
  const ici = document.currentScript.src; let vie = false;
  const vivre = () => { if (vie) return; vie = true; repos(() => charger(ici.replace('site.js', 'vivants.js')).catch(() => {})); };
  if (!calme && !navigator.connection?.saveData) ['pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, vivre, { passive: true, once: true }));
  window.site = { calme, dire, copier, charger, anime, creer, norme };
})();
