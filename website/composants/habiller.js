/* Pose un style sur une démo déjà chargée : repère surfaces, boutons et champs, puis change data-da.
   Les démos ne connaissent pas les styles ; tout vient d'ici et de habillages.css. */
window.habiller = (frame, style, theme) => {
  const doc = frame?.contentDocument, R = doc?.documentElement; if (!doc?.body) return;
  R.dataset.theme = theme; R.style.colorScheme = theme;
  if (!style) { delete R.dataset.da; doc.__suivi?.disconnect(); doc.__suivi = null; return; }
  const vue = doc.defaultView, vide = (c) => c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
  const marquer = () => {
    const bloc = doc.querySelector('[data-snippet]'); if (!bloc) return;
    // Sonde : la couleur que donnent --ui-surface et --ui-accent à cet instant.
    const sonde = doc.createElement('i'); sonde.style.cssText = 'position:absolute;visibility:hidden;transition:none;background:var(--ui-surface);color:var(--ui-accent)'; doc.body.append(sonde);
    const s = vue.getComputedStyle(sonde), surface = s.backgroundColor, accent = s.color; sonde.remove();
    let large = false;
    for (const n of [bloc, ...bloc.querySelectorAll('div,section,article,li,aside,form,dialog,figure,button,a,input,select,textarea')]) {
      if (n.dataset.hS || n.dataset.hB || n.dataset.hC || n.dataset.hVu) continue; n.dataset.hVu = 1;
      const c = vue.getComputedStyle(n), r = n.getBoundingClientRect(), champ = /^(INPUT|SELECT|TEXTAREA)$/.test(n.tagName);
      if (champ) { if (!/^(range|checkbox|radio|file|color|hidden)$/.test(n.type) && parseFloat(c.borderTopWidth) + (vide(c.backgroundColor) ? 0 : 1) > 0) n.dataset.hC = 1; continue; }
      const arrondi = parseFloat(c.borderTopLeftRadius), trait = parseFloat(c.borderTopWidth) > 0 && !vide(c.borderTopColor);
      if (/^(BUTTON|A)$/.test(n.tagName)) { if (r.height >= 32 && r.height <= 64 && r.width >= 40 && c.position !== 'absolute' && arrondi > 0 && c.borderTopRightRadius === c.borderTopLeftRadius && (trait || c.backgroundColor === accent)) n.dataset.hB = c.backgroundColor === accent ? 'plein' : 'creux'; if (r.height <= 64) continue; }
      if (c.backgroundColor === surface && arrondi >= 10 && r.width >= 150 && r.height >= 60) { n.dataset.hS = 1; if (r.width > innerLargeur() * .6) large = true; }
    }
    const b = bloc.getBoundingClientRect(), p = vue.getComputedStyle(bloc);
    if (!bloc.dataset.hS && !large && !bloc.querySelector('[data-h-s]') && vide(p.backgroundColor) && p.position === 'static' && b.width >= 230 && b.height >= 90 && /^(block|grid|flex)$/.test(p.display)) bloc.dataset.hS = 'seul';
  };
  const innerLargeur = () => doc.querySelector('[data-snippet]').getBoundingClientRect().width;
  if (!R.dataset.da) marquer();
  if (!doc.getElementById('habillages')) { const l = doc.createElement('link'); l.id = 'habillages'; l.rel = 'stylesheet'; l.href = new URL('habillages.css', document.baseURI).href; doc.head.append(l); }
  R.dataset.da = style;
  if (!doc.__suivi) { let t; doc.__suivi = new vue.MutationObserver(() => { clearTimeout(t); t = setTimeout(marquer, 60); }); doc.__suivi.observe(doc.body, { childList: true, subtree: true }); }
};
