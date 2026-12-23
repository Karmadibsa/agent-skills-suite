/* Pile de cartes à balayer — sans dépendance.
   [data-swipe-deck] contient .deck-stack (cartes .deck-card, la dernière est au-dessus) et deux boutons
   [data-deck="no"] / [data-deck="yes"]. Clavier : flèches gauche et droite quand la pile a le focus.
   Événement « deck:choice » (detail : { card, choice: "no" | "yes" }) pour brancher l'action. */
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-swipe-deck]').forEach((root) => {
    const stack = root.querySelector('.deck-stack');
    const status = root.querySelector('[data-deck-status]');
    const top = () => [...stack.querySelectorAll('.deck-card:not(.is-gone)')].pop();

    function decide(choice) {
      const card = top();
      if (!card) return;
      card.classList.remove('is-dragging');
      if (!REDUCED.matches) {
        const dir = choice === 'yes' ? 1 : -1;
        card.style.setProperty('--deck-dx', `${dir * 140}%`);
        card.style.setProperty('--deck-rot', `${dir * 18}deg`);
      }
      card.classList.add('is-gone');
      card.setAttribute('aria-hidden', 'true');
      const name = card.querySelector('h2, h3')?.textContent || '';
      if (status) status.textContent = `${name} : ${choice === 'yes' ? 'gardé' : 'passé'}.`;
      root.dispatchEvent(new CustomEvent('deck:choice', { detail: { card, choice } }));
      setTimeout(() => { card.remove(); if (!top()) end(); }, REDUCED.matches ? 150 : 350);
    }
    function end() {
      const done = document.createElement('div');
      done.className = 'deck-end';
      done.innerHTML = '<p>Plus de cartes.</p>';
      stack.append(done);
      root.querySelectorAll('[data-deck]').forEach((b) => { b.disabled = true; });
    }

    // Geste : glisser la carte du dessus
    let drag = null;
    stack.addEventListener('pointerdown', (e) => {
      const card = top();
      if (!card || !card.contains(e.target)) return;
      try { card.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      drag = { card, x: e.clientX, y: e.clientY, dx: 0, t: performance.now() };
      card.classList.add('is-dragging');
    });
    stack.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.dx = e.clientX - drag.x;
      const dy = (e.clientY - drag.y) * 0.2;
      drag.card.style.setProperty('--deck-dx', `${drag.dx}px`);
      drag.card.style.setProperty('--deck-dy', `${dy}px`);
      drag.card.style.setProperty('--deck-rot', `${drag.dx / 20}deg`);
    });
    const release = (e) => {
      if (!drag) return;
      const { card, dx, t } = drag;
      drag = null;
      card.classList.remove('is-dragging');
      const fast = Math.abs(dx) / Math.max(1, performance.now() - t) > 0.6;
      if (e.type !== 'pointercancel' && (Math.abs(dx) > card.offsetWidth * 0.3 || (fast && Math.abs(dx) > 30))) {
        decide(dx > 0 ? 'yes' : 'no');
      } else {
        ['--deck-dx', '--deck-dy', '--deck-rot'].forEach((p) => card.style.removeProperty(p)); // revient au centre
      }
    };
    stack.addEventListener('pointerup', release);
    stack.addEventListener('pointercancel', release);

    root.querySelectorAll('[data-deck]').forEach((b) => b.addEventListener('click', () => decide(b.dataset.deck)));
    stack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); decide('no'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); decide('yes'); }
    });
  });
})();
