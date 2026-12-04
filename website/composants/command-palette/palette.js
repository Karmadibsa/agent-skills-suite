/* Palette de commandes — sans dépendance.
   <dialog class="cp" data-command-palette> contenant .cp-input et .cp-list ; les commandes sont les
   <li class="cp-item" data-group="…" data-href="…" ou data-action="…" data-keywords="…">.
   Ouverture : Ctrl + K / ⌘ K, ou tout bouton [data-open-palette]. Flèches pour choisir, Entrée pour lancer,
   Échap pour fermer (le focus revient où il était). Filtre insensible aux accents et à la casse.
   Une action émet l'événement « palette:action » (detail.action) sur le dialog. */
(() => {
  const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  document.querySelectorAll('[data-command-palette]').forEach((dlg) => {
    const input = dlg.querySelector('.cp-input');
    const list = dlg.querySelector('.cp-list');
    const empty = dlg.querySelector('.cp-empty');
    const items = [...list.querySelectorAll('.cp-item')].map((li, i) => {
      li.id = li.id || 'cp-item-' + i;
      li.setAttribute('role', 'option');
      const label = li.querySelector('.cp-label') || li;
      return { li, label, text: label.textContent.trim(), hay: fold(label.textContent + ' ' + (li.dataset.keywords || '')), group: li.dataset.group || '' };
    });
    list.setAttribute('role', 'listbox');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', list.id || (list.id = 'cp-list'));
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-autocomplete', 'list');
    let visible = [];
    let active = 0;
    let returnFocus = null;

    const setActive = (i) => {
      visible.forEach((it, k) => it.li.setAttribute('aria-selected', String(k === i)));
      active = i;
      const it = visible[i];
      if (it) { input.setAttribute('aria-activedescendant', it.li.id); it.li.scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    };

    const render = () => {
      const q = fold(input.value.trim());
      list.querySelectorAll('.cp-group').forEach((g) => g.remove());
      visible = [];
      let lastGroup = null;
      items.forEach((it) => {
        const ok = !q || q.split(/\s+/).every((w) => it.hay.includes(w));
        it.li.hidden = !ok;
        // Surligne la partie tapée dans le libellé, sans injecter de HTML
        const at = q ? fold(it.text).indexOf(q) : -1;
        it.label.innerHTML = at >= 0 ? escapeHtml(it.text.slice(0, at)) + '<mark>' + escapeHtml(it.text.slice(at, at + q.length)) + '</mark>' + escapeHtml(it.text.slice(at + q.length)) : escapeHtml(it.text);
        if (!ok) return;
        if (it.group && it.group !== lastGroup) {
          const g = document.createElement('li');
          g.className = 'cp-group'; g.setAttribute('role', 'presentation'); g.textContent = it.group;
          list.insertBefore(g, it.li);
          lastGroup = it.group;
        }
        visible.push(it);
      });
      if (empty) { empty.hidden = visible.length > 0; if (!visible.length) empty.textContent = `Aucun résultat pour « ${input.value.trim()} ».`; }
      setActive(visible.length ? 0 : -1);
    };

    const run = (it) => {
      if (!it) return;
      const { href, action } = it.li.dataset;
      dlg.close();
      if (href) location.href = href;
      else if (action) dlg.dispatchEvent(new CustomEvent('palette:action', { detail: { action } }));
    };

    const open = () => {
      if (dlg.open) return;
      returnFocus = document.activeElement;
      input.value = '';
      render();
      dlg.showModal();
      input.focus();
    };
    dlg.addEventListener('close', () => { if (returnFocus && returnFocus.focus) returnFocus.focus(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clic sur le fond

    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (!visible.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((active + 1) % visible.length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((active - 1 + visible.length) % visible.length); }
      else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); setActive(0); }
      else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); setActive(visible.length - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); run(visible[active]); }
    });
    list.addEventListener('click', (e) => { const li = e.target.closest('.cp-item'); if (li) run(items.find((it) => it.li === li)); });
    list.addEventListener('pointermove', (e) => { const li = e.target.closest('.cp-item'); if (!li) return; const k = visible.findIndex((it) => it.li === li); if (k >= 0 && k !== active) setActive(k); });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    });
    document.querySelectorAll('[data-open-palette]').forEach((b) => b.addEventListener('click', open));
    // Affiche le bon raccourci selon la plateforme
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    document.querySelectorAll('[data-shortcut-label]').forEach((k) => { k.textContent = mac ? '⌘ K' : 'Ctrl K'; });
    dlg.openPalette = open;
  });
})();
