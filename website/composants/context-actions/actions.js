document.querySelectorAll('[data-actions]').forEach((root, block) => {
  const status = root.querySelector('[role="status"]');
  let open = null;

  function close(refocus) {
    if (!open) return;
    const { menu, trigger } = open;
    open = null;
    menu.remove();
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-controls');
    if (refocus) trigger.focus();
  }

  root.querySelectorAll('.act-list > li').forEach((li, i) => {
    const name = li.querySelector('strong').textContent;
    const state = li.querySelector('.act-state');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'act-trigger';
    trigger.textContent = 'Actions';
    trigger.setAttribute('aria-label', 'Actions, ' + name);
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    li.append(trigger);

    const actions = [
      { label: 'Prolonger d’une semaine', blocked: () => li.dataset.blocked || (li.dataset.done ? 'Déjà prolongé ou rendu' : ''), run() { li.dataset.done = '1'; state.textContent = 'Prolongé d’une semaine'; return name + ' : prêt prolongé d’une semaine.'; } },
      { label: 'Signaler un défaut', run() { state.textContent = 'Défaut signalé, à montrer au retour'; return name + ' : défaut signalé.'; } },
      { label: 'Voir la référence', run() { return name + ' : référence ' + li.dataset.ref + '.'; } },
      { label: 'Déclarer le retour', blocked: () => li.dataset.back ? 'Retour déjà déclaré' : '', run() { li.dataset.back = '1'; li.dataset.done = '1'; state.textContent = 'Retour déclaré, à déposer au local'; return name + ' : retour déclaré.'; } },
    ];

    function show(last) {
      close(false);
      const menu = document.createElement('div');
      menu.id = 'act-menu-' + block + '-' + i;
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', name);
      for (const action of actions) {
        const item = document.createElement('button');
        item.type = 'button';
        item.tabIndex = -1;
        item.setAttribute('role', 'menuitem');
        item.textContent = action.label;
        const why = action.blocked ? action.blocked() : '';
        if (why) {
          item.setAttribute('aria-disabled', 'true');
          const note = document.createElement('small');
          note.textContent = why;
          item.append(note);
        }
        item.addEventListener('click', () => {
          if (why) { status.textContent = action.label + ' impossible. ' + why + '.'; return; }
          close(true);
          status.textContent = action.run();
        });
        menu.append(item);
      }
      li.append(menu);
      open = { menu, trigger };
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-controls', menu.id);
      // Vers le haut quand le bas de la fenêtre manque.
      if (menu.getBoundingClientRect().bottom > window.innerHeight - 8 && li.getBoundingClientRect().top > menu.offsetHeight) {
        menu.style.top = 'auto';
        menu.style.bottom = 'calc(100% - .5rem)';
      }
      const items = menu.children;
      items[last ? items.length - 1 : 0].focus();
      menu.addEventListener('keydown', (e) => {
        const at = [...items].indexOf(document.activeElement);
        let next = null;
        if (e.key === 'ArrowDown') next = (at + 1) % items.length;
        else if (e.key === 'ArrowUp') next = (at - 1 + items.length) % items.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = items.length - 1;
        else if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
        else if (e.key === 'Tab') { close(true); return; }
        else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && e.key !== ' ') {
          const order = [...Array(items.length).keys()].map((k) => (at + 1 + k) % items.length);
          next = order.find((k) => items[k].textContent.toLowerCase().startsWith(e.key.toLowerCase())) ?? null;
        }
        if (next !== null) { e.preventDefault(); items[next].focus(); }
      });
    }
    trigger.addEventListener('click', () => (open && open.trigger === trigger ? close(true) : show()));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(e.key === 'ArrowUp'); }
    });
    li.addEventListener('contextmenu', (e) => { e.preventDefault(); show(); });
  });
  document.addEventListener('pointerdown', (e) => {
    if (open && !open.menu.contains(e.target) && !open.trigger.contains(e.target)) close(false);
  });
});
