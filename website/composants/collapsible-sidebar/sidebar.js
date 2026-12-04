/* Barre latérale repliable — sans dépendance.
   [data-sidebar-app] : le bouton .sd-toggle replie la barre en icônes (choix gardé dans le navigateur) ;
   sur téléphone, .sd-mobile-open ouvre la barre par-dessus le contenu, Échap ou un lien la referment.
   En mode replié, chaque lien garde son nom accessible et reçoit une infobulle (title). */
(() => {
  document.querySelectorAll('[data-sidebar-app]').forEach((app) => {
    const KEY = 'sidebar-collapsed:' + (app.id || 'app');
    const toggle = app.querySelector('.sd-toggle');
    const opener = app.querySelector('.sd-mobile-open');
    const MOBILE = matchMedia('(max-width: 760px)');
    const links = [...app.querySelectorAll('.sd a')];
    links.forEach((a) => { const l = a.querySelector('.sd-label'); if (l) a.title = l.textContent.trim(); });

    const setCollapsed = (on) => {
      app.classList.toggle('is-collapsed', on);
      toggle.setAttribute('aria-expanded', String(!on));
      toggle.setAttribute('aria-label', on ? 'Déplier la navigation' : 'Replier la navigation');
      try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* stockage indisponible */ }
    };
    let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) { /* stockage indisponible */ }
    setCollapsed(saved === '1');
    toggle.addEventListener('click', () => {
      if (MOBILE.matches) { setOpen(false); return; }
      setCollapsed(!app.classList.contains('is-collapsed'));
    });

    const setOpen = (on) => {
      app.classList.toggle('is-open', on);
      opener && opener.setAttribute('aria-expanded', String(on));
      if (MOBILE.matches) toggle.setAttribute('aria-label', on ? 'Fermer la navigation' : 'Replier la navigation');
      if (on) links[0] && (links.find((a) => a.getAttribute('aria-current') === 'page') || links[0]).focus();
      else if (MOBILE.matches) opener && opener.focus();
    };
    opener && opener.addEventListener('click', () => setOpen(true));
    app.addEventListener('keydown', (e) => { if (e.key === 'Escape' && app.classList.contains('is-open')) setOpen(false); });
    links.forEach((a) => a.addEventListener('click', () => { if (MOBILE.matches) setOpen(false); }));
    document.addEventListener('pointerdown', (e) => { if (app.classList.contains('is-open') && !app.querySelector('.sd').contains(e.target) && e.target !== opener && !opener.contains(e.target)) setOpen(false); });
  });
})();
