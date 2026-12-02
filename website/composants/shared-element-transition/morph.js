/* Transition d'élément partagé — sans dépendance.
   [data-morph] contient une liste de .morph-thumb (data-id) et une vue .morph-detail.
   Le nom de transition n'est posé que sur l'image concernée, juste avant la transition, pour qu'il reste unique.
   Le focus va au titre de la vue détaillée, puis revient sur la vignette au retour. */
(() => {
  document.querySelectorAll('[data-morph]').forEach((root) => {
    const list = root.querySelector('.morph-grid');
    const detail = root.querySelector('.morph-detail');
    const dImg = detail.querySelector('.morph-img');
    const dTitle = detail.querySelector('h2');
    const dText = detail.querySelector('p');
    let current = null;

    const transition = (update) => {
      // Sans support, ou onglet en arrière-plan (la transition n'y est pas rendue) : changement direct
      if (!document.startViewTransition || document.visibilityState === 'hidden') { update(); return Promise.resolve(); }
      // Une transition interrompue rejette « finished » : le changement de vue a quand même eu lieu
      return document.startViewTransition(update).finished.catch(() => {});
    };
    let busy = false;
    const guard = (fn) => async (...args) => { if (busy) return; busy = true; try { await fn(...args); } finally { busy = false; } };
    async function open(thumb) {
      current = thumb;
      const img = thumb.querySelector('.morph-img');
      img.style.viewTransitionName = 'morph-hero';
      await transition(() => {
        img.style.viewTransitionName = '';
        dImg.style.viewTransitionName = 'morph-hero';
        dImg.style.setProperty('--morph-art', getComputedStyle(img).getPropertyValue('--morph-art'));
        dTitle.textContent = thumb.querySelector('.morph-title').textContent;
        dText.textContent = thumb.dataset.text || '';
        list.hidden = true;
        detail.hidden = false;
      });
      dTitle.focus();
    }
    async function close() {
      const img = current?.querySelector('.morph-img');
      await transition(() => {
        dImg.style.viewTransitionName = '';
        if (img) img.style.viewTransitionName = 'morph-hero';
        detail.hidden = true;
        list.hidden = false;
      });
      if (img) img.style.viewTransitionName = '';
      current?.focus();
    }
    const openOnce = guard(open), closeOnce = guard(close); // un seul changement de vue à la fois
    list.addEventListener('click', (e) => { const t = e.target.closest('.morph-thumb'); if (t) openOnce(t); });
    detail.querySelector('.morph-back').addEventListener('click', closeOnce);
    detail.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOnce(); });
  });
})();
