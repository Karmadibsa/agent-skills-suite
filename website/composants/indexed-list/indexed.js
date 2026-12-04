/* Liste avec index alphabétique — sans dépendance.
   [data-indexed-list] contient .ix-scroll avec des <section data-letter="A"><h3>A</h3><ul>…</ul></section>.
   Le JS crée la colonne de lettres (lettres absentes grisées). Au doigt, on glisse le long des lettres : une bulle
   montre la lettre visée et la liste suit. Au clavier, chaque lettre est un bouton. */
(() => {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  document.querySelectorAll('[data-indexed-list]').forEach((root) => {
    const scroller = root.querySelector('.ix-scroll');
    const sections = Object.fromEntries([...root.querySelectorAll('section[data-letter]')].map((s) => [s.dataset.letter, s]));
    const col = document.createElement('div');
    col.className = 'ix-letters';
    col.setAttribute('role', 'navigation');
    col.setAttribute('aria-label', 'Aller à la lettre');
    const bubble = document.createElement('div');
    bubble.className = 'ix-bubble'; bubble.hidden = true; bubble.setAttribute('aria-hidden', 'true');
    ALPHA.forEach((l) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = l; b.disabled = !sections[l];
      b.setAttribute('aria-label', 'Lettre ' + l);
      col.append(b);
    });
    root.append(col, bubble);

    const go = (l) => {
      // lettre absente : la suivante qui existe
      const target = ALPHA.slice(ALPHA.indexOf(l)).map((x) => sections[x]).find(Boolean);
      if (target) scroller.scrollTop = target.offsetTop - scroller.offsetTop;
    };
    col.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.disabled) go(b.textContent); });
    // Glisser au doigt ou à la souris le long de la colonne
    let dragging = false;
    const pick = (y) => {
      const r = col.getBoundingClientRect();
      const k = Math.max(0, Math.min(ALPHA.length - 1, Math.floor((y - r.top) / r.height * ALPHA.length)));
      bubble.textContent = ALPHA[k]; bubble.hidden = false; go(ALPHA[k]);
    };
    col.addEventListener('pointerdown', (e) => { dragging = true; try { col.setPointerCapture(e.pointerId); } catch (err) { /* déjà relâché */ } pick(e.clientY); });
    col.addEventListener('pointermove', (e) => { if (dragging) pick(e.clientY); });
    const end = () => { dragging = false; bubble.hidden = true; };
    col.addEventListener('pointerup', end); col.addEventListener('pointercancel', end);
  });
})();
