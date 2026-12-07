/* Contrôle segmenté — groupe radio accessible : flèches, Début, Fin, clic. */
(() => {
  document.querySelectorAll('[data-segmented]').forEach((group) => {
    const items = Array.from(group.querySelectorAll('[role="radio"]'));
    if (!items.length) return;
    group.style.setProperty('--seg-n', String(items.length));
    const wrap = group.closest('.seg-wrap');
    const out = wrap ? wrap.querySelector('.seg-out strong') : null;

    const select = (idx, focus = false) => {
      const i = (idx + items.length) % items.length;
      group.style.setProperty('--seg-i', String(i));
      items.forEach((btn, k) => {
        const on = k === i;
        btn.setAttribute('aria-checked', String(on));
        btn.tabIndex = on ? 0 : -1;
      });
      if (out) out.textContent = items[i].textContent.trim();
      if (focus) items[i].focus();
      group.dispatchEvent(new CustomEvent('segmented:change', {
        bubbles: true,
        detail: { index: i, value: items[i].dataset.value || items[i].textContent.trim() },
      }));
    };

    items.forEach((btn, i) => {
      btn.addEventListener('click', () => select(i, false));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select(i + 1, true); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select(i - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); select(items.length - 1, true); }
      });
    });
  });
})();
