/* Méga-menu : ouverture au clic/clavier avec tolérance au survol souris, Échap ferme et rend le focus. */
(() => {
  document.querySelectorAll('[data-mega-menu]').forEach((root) => {
    const triggers = [...root.querySelectorAll('[data-menu-btn]')];
    const panels = [...root.querySelectorAll('[data-menu-panel]')];
    const mobileBtn = root.querySelector('[data-mobile-toggle]');
    const mobileDrawer = root.querySelector('[data-mobile-drawer]');
    const status = root.querySelector('[data-status]');

    let activeName = null;
    let lastTrigger = null;
    let closeTimer = null;

    const clearTimer = () => {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    };

    const openPanel = (name, trigger) => {
      clearTimer();
      activeName = name;
      lastTrigger = trigger || null;
      triggers.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.menuBtn === name)));
      panels.forEach((p) => { p.hidden = p.dataset.menuPanel !== name; });
      if (name) status.textContent = `Panneau « ${trigger ? trigger.textContent : name} » ouvert (Échap pour fermer).`;
      else status.textContent = 'Menu refermé.';
    };

    triggers.forEach((btn) => {
      const name = btn.dataset.menuBtn;
      btn.addEventListener('click', () => {
        openPanel(activeName === name ? null : name, btn);
      });
      btn.addEventListener('mouseenter', () => {
        clearTimer();
        closeTimer = setTimeout(() => openPanel(name, btn), 120);
      });
      btn.addEventListener('mouseleave', () => {
        clearTimer();
        closeTimer = setTimeout(() => { if (activeName === name) openPanel(null); }, 180);
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('mouseenter', clearTimer);
      panel.addEventListener('mouseleave', () => {
        clearTimer();
        closeTimer = setTimeout(() => openPanel(null), 160);
      });
      panel.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          status.textContent = `Navigation simulée vers « ${a.querySelector('strong')?.textContent || a.textContent} ».`;
          openPanel(null);
        });
      });
    });

    root.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (activeName) {
        openPanel(null);
        if (lastTrigger) lastTrigger.focus();
      } else if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!root.contains(e.target) && activeName) openPanel(null);
    });

    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
      status.textContent = open ? 'Menu mobile ouvert.' : 'Menu mobile refermé.';
    });

    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        status.textContent = `Navigation simulée vers « ${a.textContent} ».`;
      });
    });
  });
})();
