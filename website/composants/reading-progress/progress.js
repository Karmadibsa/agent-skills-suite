/* Barre de progression de lecture — repli JS pour les navigateurs sans animation-timeline. */
(() => {
  if (CSS.supports('animation-timeline: scroll()')) return; // le CSS s'en charge seul
  const bars = document.querySelectorAll('[data-reading-progress]');
  if (!bars.length) return;
  let ticking = false;
  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    bars.forEach((b) => b.style.setProperty('--rp-progress', p.toFixed(4)));
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
})();
