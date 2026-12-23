/* Tirer pour actualiser — sans dépendance.
   [data-pull-refresh] contient .ptr-scroll (zone qui défile), .ptr-indicator et un bouton .ptr-refresh.
   Le geste ne part que si la zone est tout en haut. Seuil : 70 px tirés (avec résistance).
   Le chargement est délégué : écoutez « pull-refresh » et appelez event.detail.done() quand c'est fini.
   L'état est annoncé par la zone [data-ptr-status] (rôle status). */
(() => {
  const THRESHOLD = 70, MAX = 110;
  document.querySelectorAll('[data-pull-refresh]').forEach((root) => {
    const scroller = root.querySelector('.ptr-scroll');
    const button = root.querySelector('.ptr-refresh');
    const status = root.querySelector('[data-ptr-status]');
    let start = null, pull = 0, loading = false;

    const set = (px) => {
      pull = px;
      root.style.setProperty('--ptr-pull', `${px}px`);
      root.style.setProperty('--ptr-p', Math.min(1, px / THRESHOLD).toFixed(3));
    };
    function refresh() {
      if (loading) return;
      loading = true;
      root.classList.add('is-loading');
      button.disabled = true;
      if (status) status.textContent = 'Actualisation…';
      let finished = false;
      const done = (message = 'Liste à jour.') => {
        if (finished) return;
        finished = true;
        loading = false;
        root.classList.remove('is-loading');
        button.disabled = false;
        set(0);
        if (status) status.textContent = message;
      };
      root.dispatchEvent(new CustomEvent('pull-refresh', { detail: { done } }));
      setTimeout(() => done('Actualisation trop longue, réessayez.'), 10000); // filet de sécurité
    }

    // Événements tactiles (et non pointer) : le navigateur n'annule pas le geste quand il hésite à faire défiler
    scroller.addEventListener('touchstart', (e) => {
      if (loading || scroller.scrollTop > 0 || e.touches.length > 1) { start = null; return; }
      start = { y: e.touches[0].clientY };
    }, { passive: true });
    scroller.addEventListener('touchmove', (e) => {
      if (!start) return;
      const dy = e.touches[0].clientY - start.y;
      if (dy <= 0 || scroller.scrollTop > 0) { if (pull) set(0); return; }
      if (e.cancelable) e.preventDefault(); // tout en haut, le geste vers le bas est pour nous
      root.classList.add('is-pulling');
      set(Math.min(MAX, dy * 0.5)); // résistance : la liste descend deux fois moins vite que le doigt
    }, { passive: false });
    const end = () => {
      if (!start) return;
      start = null;
      root.classList.remove('is-pulling');
      if (pull >= THRESHOLD) refresh(); else set(0);
    };
    // À la souris : même geste, en gardant le bouton enfoncé
    let souris = null;
    scroller.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !loading && scroller.scrollTop <= 0 && !e.target.closest('a, button')) souris = e.clientY; });
    addEventListener('pointermove', (e) => { if (souris === null) return; const dy = e.clientY - souris; if (dy > 4) { root.classList.add('is-pulling'); set(Math.min(MAX, dy * 0.5)); } });
    addEventListener('pointerup', () => { if (souris === null) return; souris = null; root.classList.remove('is-pulling'); if (pull >= THRESHOLD) refresh(); else if (pull && !loading) set(0); });
    scroller.addEventListener('touchend', end);
    scroller.addEventListener('touchcancel', end);

    button.addEventListener('click', refresh);
  });
})();
