/* Compteur animé — sans dépendance.
   Le HTML contient déjà la valeur finale (lisible sans JS et par les lecteurs d'écran, via aria-label).
   [data-ticker="12400"] : valeur cible ; data-decimals, data-prefix, data-suffix facultatifs.
   Animation seulement quand le compteur entre à l'écran ; s'il est déjà visible au chargement, il ne bouge pas. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const els = [...document.querySelectorAll('[data-ticker]')];
  if (!els.length) return;
  const fmt = (el, v) => {
    const d = +el.dataset.decimals || 0;
    return (el.dataset.prefix || '') + v.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || '');
  };
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  function run(el) {
    const target = +el.dataset.ticker;
    if (REDUCED.matches) { el.textContent = fmt(el, target); return; }
    const duration = 1200, start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = fmt(el, target * easeOut(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
  }, { threshold: 0.5 });
  for (const el of els) {
    el.setAttribute('aria-label', fmt(el, +el.dataset.ticker));
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { el.textContent = fmt(el, +el.dataset.ticker); continue; }
    el.textContent = fmt(el, 0);
    io.observe(el);
  }
})();
