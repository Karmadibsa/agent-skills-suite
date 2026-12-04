/* Invite d'installation d'une PWA — sans dépendance.
   - Chrome, Edge, Android : capte « beforeinstallprompt » et n'affiche l'invite qu'après un engagement réel
     (data-after-visits="2" visites, ou un appel à element.showInstall() après une action réussie).
   - iPhone et iPad (Safari) : pas d'événement d'installation ; l'invite explique « Partager, puis Sur l'écran d'accueil ».
   - Jamais si l'appli tourne déjà installée (display-mode: standalone) ; « Plus tard » la masque 30 jours.
   Événement « pwa:installed » sur l'élément quand l'utilisateur a accepté. */
(() => {
  const KEY = 'pwa-install';
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } };

  document.querySelectorAll('[data-pwa-install]').forEach((box) => {
    const state = read();
    state.visits = (state.visits || 0) + 1;
    write(state);
    let deferred = null;
    const snoozed = state.until && Date.now() < state.until;

    function show() {
      if (standalone || snoozed || !box.hidden) return;
      box.querySelector('.pi-install').hidden = ios && !deferred;
      box.querySelector('.pi-ios').hidden = !(ios && !deferred);
      box.hidden = false;
      box.classList.add('is-entering');
      requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove('is-entering')));
    }
    const hide = () => { box.hidden = true; };
    box.showInstall = (ev) => { if (ev) deferred = ev; show(); }; // appel manuel, après une action réussie par exemple

    addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault(); // pas de bandeau automatique du navigateur : on choisit le moment
      deferred = e;
      if (state.visits >= (+box.dataset.afterVisits || 2)) show();
    });
    if (ios && state.visits >= (+box.dataset.afterVisits || 2)) show();

    box.querySelector('.pi-later').addEventListener('click', () => {
      write({ ...read(), until: Date.now() + 30 * 24 * 3600 * 1000 });
      hide();
    });
    box.querySelector('.pi-install').addEventListener('click', async () => {
      if (!deferred) return;
      deferred.prompt();
      const choice = await deferred.userChoice.catch(() => ({ outcome: 'dismissed' }));
      deferred = null;
      hide();
      if (choice.outcome === 'accepted') box.dispatchEvent(new CustomEvent('pwa:installed'));
    });
    addEventListener('appinstalled', hide);
  });
})();
