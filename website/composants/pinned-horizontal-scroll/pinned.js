/* Section épinglée qui défile à l'horizontale — sans dépendance.
   La hauteur de [data-pinned] est calculée pour que le défilement vertical couvre toute la largeur de la piste.
   Au clavier, un panneau qui reçoit le focus est amené à l'écran en faisant défiler la page à la bonne hauteur. */
(() => {
  const CAROUSEL = matchMedia('(max-width: 720px), (prefers-reduced-motion: reduce)');
  const sections = [...document.querySelectorAll('[data-pinned]')].map((el) => ({
    el, track: el.querySelector('.pin-track'), sticky: el.querySelector('.pin-sticky'), distance: 0,
  }));
  if (!sections.length) return;

  function layout() {
    for (const s of sections) {
      s.el.classList.toggle('is-carousel', CAROUSEL.matches);
      if (CAROUSEL.matches) { s.el.style.height = ''; s.track.style.transform = ''; continue; }
      s.distance = Math.max(0, s.track.scrollWidth - s.sticky.clientWidth);
      s.el.style.height = `${s.sticky.clientHeight + s.distance}px`;
    }
    update();
  }
  let ticking = false;
  function update() {
    ticking = false;
    if (CAROUSEL.matches) return;
    for (const s of sections) {
      const scrolled = Math.min(s.distance, Math.max(0, -s.el.getBoundingClientRect().top));
      s.track.style.transform = `translate3d(${-scrolled}px, 0, 0)`;
    }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  for (const s of sections) {
    s.track.addEventListener('focusin', (e) => {
      if (CAROUSEL.matches) return;
      const panel = e.target.closest('.pin-panel');
      if (!panel) return;
      s.sticky.scrollLeft = 0; // le navigateur a pu faire défiler la zone masquée pour montrer le focus : on annule
      // position horizontale voulue du panneau -> position verticale de la page
      const x = Math.min(s.distance, Math.max(0, panel.offsetLeft - 24));
      const top = s.el.getBoundingClientRect().top + scrollY + x;
      scrollTo({ top, behavior: 'instant' });
    });
  }
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', layout);
  CAROUSEL.addEventListener('change', layout);
  layout();
})();
