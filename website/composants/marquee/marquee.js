/* Défilement infini de logos — sans dépendance.
   Duplique la liste pour une boucle sans couture et branche le bouton pause/lecture.
   Option : data-speed="40" (pixels par seconde). */
(() => {
  document.querySelectorAll('[data-marquee]').forEach((root) => {
    const track = root.querySelector('.mq-track');
    const list = track.querySelector('.mq-list');
    const copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true'); // la copie n'est là que pour la boucle visuelle
    copy.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
    track.append(copy);
    const speed = +root.dataset.speed || 40;
    const setDuration = () => track.style.setProperty('--mq-duration', `${(list.scrollWidth / speed).toFixed(1)}s`);
    new ResizeObserver(setDuration).observe(list);

    const toggle = root.querySelector('.mq-toggle');
    toggle?.addEventListener('click', () => {
      const paused = root.classList.toggle('is-paused');
      toggle.textContent = paused ? 'Lecture' : 'Pause';
      toggle.setAttribute('aria-pressed', paused);
    });
  });
})();
