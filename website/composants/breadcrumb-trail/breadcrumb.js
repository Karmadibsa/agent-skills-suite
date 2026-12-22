// Fil d'Ariane : complet tant qu'il tient sur une ligne, replié au milieu sinon.
document.querySelectorAll('[data-breadcrumb]').forEach((root, index) => {
  const nav = root.querySelector('.bc-nav');
  const list = nav.querySelector('ol');
  const items = [...list.children];
  if (items.length < 3) return;

  const more = document.createElement('li');
  more.className = 'is-more';
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', `bc-panel-${index}`);
  const panel = document.createElement('ol');
  panel.className = 'bc-panel';
  panel.id = `bc-panel-${index}`;
  panel.hidden = true;
  more.append(button);
  items.at(-1).classList.add('is-current');
  items.at(-2).classList.add('is-parent');

  function toggle(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function collapse(hidden) {
    items.forEach((li) => { li.hidden = hidden.includes(li); });
    panel.replaceChildren(...hidden.map((li, depth) => {
      const row = document.createElement('li');
      row.style.setProperty('--depth', depth);
      const link = li.querySelector('a').cloneNode(true);
      link.append(Object.assign(document.createElement('small'), { textContent: li.dataset.kind || '' }));
      row.append(link);
      return row;
    }));
    button.textContent = `… ${hidden.length} niveau${hidden.length > 1 ? 'x' : ''}`;
  }

  const oneLine = () => new Set([...list.children].filter((li) => !li.hidden).map((li) => Math.round((li.offsetTop + li.offsetHeight / 2) / 8))).size === 1;

  let width = -1;
  function fit() {
    if (nav.clientWidth === width) return;
    width = nav.clientWidth;
    const hadFocus = nav.contains(document.activeElement);
    toggle(false);
    more.remove();
    panel.remove();
    nav.removeAttribute('data-compact');
    items.forEach((li) => { li.hidden = false; });
    if (oneLine()) return;
    // Écran étroit : premier niveau, bouton, puis les deux derniers.
    items[0].after(more);
    nav.append(panel);
    collapse(items.slice(1, -2));
    if (!oneLine()) {
      nav.dataset.compact = '';
      list.prepend(more);
      collapse(items.slice(0, -2));
    }
    if (hadFocus) button.focus();
  }

  button.addEventListener('click', () => toggle(panel.hidden));
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) { e.preventDefault(); toggle(false); button.focus(); }
  });
  nav.addEventListener('focusout', (e) => {
    if (e.relatedTarget && e.relatedTarget !== button && !panel.contains(e.relatedTarget)) toggle(false);
  });
  document.addEventListener('click', (e) => { if (!more.contains(e.target) && !panel.contains(e.target)) toggle(false); });
  panel.addEventListener('click', () => toggle(false));
  // La liste repliée suit le bouton dans l'ordre de tabulation.
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey && !panel.hidden) { e.preventDefault(); panel.querySelector('a').focus(); }
  });
  panel.addEventListener('keydown', (e) => {
    const links = [...panel.querySelectorAll('a')];
    if (e.key === 'Tab' && e.shiftKey && e.target === links[0]) { e.preventDefault(); button.focus(); }
    else if (e.key === 'Tab' && !e.shiftKey && e.target === links.at(-1)) {
      const after = items.filter((li) => !li.hidden && (more.compareDocumentPosition(li) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (!after.length) return;
      e.preventDefault();
      toggle(false);
      after[0].querySelector('a').focus();
    }
  });
  new ResizeObserver(fit).observe(nav);
  document.fonts?.ready.then(() => { width = -1; fit(); });
});
