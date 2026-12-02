/* Mot qui change dans une phrase — sans dépendance.
   <span data-rotate="artisans, associations, commerçants"> dans une phrase : les mots tournent toutes les 2,2 s.
   Les lecteurs d'écran entendent une phrase fixe qui cite tous les mots ; un bouton pause est fourni (WCAG 2.2.2).
   Options : data-interval="2200" (ms). La rotation s'arrête quand la phrase sort de l'écran ou que l'onglet est caché. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  const listFr = (w) => (w.length < 2 ? w.join('') : `${w.slice(0, -1).join(', ')} et ${w.at(-1)}`);

  document.querySelectorAll('[data-rotate]').forEach((host) => {
    const words = host.dataset.rotate.split(',').map((w) => w.trim()).filter(Boolean);
    const interval = +host.dataset.interval || 2200;
    const sentence = host.closest('[data-rotate-sentence]') || host.parentElement;

    // Phrase accessible : texte fixe qui cite tous les mots, lu une fois
    const sr = document.createElement('span');
    sr.className = 'rot-sr';
    sr.textContent = sentence.textContent.replace(host.textContent, listFr(words)).trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(...[...sentence.childNodes].map((n) => n.cloneNode(true)));
    const slot = visual.querySelector('[data-rotate]');
    slot.removeAttribute('data-rotate');
    slot.className = 'rot-words';
    const spans = words.map((w, i) => {
      const s = document.createElement('span');
      s.className = 'rot-word no-anim' + (i === 0 ? ' is-current' : '');
      s.textContent = w;
      return s;
    });
    const reduced = document.createElement('span');
    reduced.className = 'rot-reduced';
    reduced.textContent = listFr(words);
    slot.replaceChildren(...spans, reduced);
    sentence.replaceChildren(sr, visual);
    requestAnimationFrame(() => requestAnimationFrame(() => spans.forEach((s) => s.classList.remove('no-anim')))); // rien au premier affichage

    let i = 0, timer = 0, paused = false, visible = true;
    const step = () => {
      const prev = spans[i];
      i = (i + 1) % spans.length;
      prev.classList.remove('is-current');
      prev.classList.add('is-leaving');
      spans[i].classList.add('no-anim');
      spans[i].classList.remove('is-leaving');
      spans[i].getBoundingClientRect(); // repart du bas
      spans[i].classList.remove('no-anim');
      spans[i].classList.add('is-current');
    };
    const sync = () => {
      clearInterval(timer);
      if (!paused && visible && !REDUCED.matches && !document.hidden) timer = setInterval(step, interval);
    };
    const pause = sentence.parentElement.querySelector('.rot-pause');
    pause?.addEventListener('click', () => {
      paused = !paused;
      pause.textContent = paused ? 'Reprendre' : 'Pause';
      pause.setAttribute('aria-pressed', paused);
      sync();
    });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(sentence);
    document.addEventListener('visibilitychange', sync);
    REDUCED.addEventListener('change', sync);
    sync();
  });
})();
