/* Réglages par blocs : suivi des modifications, sauvegarde dédiée et garde-fou zone de danger. */
(() => {
  document.querySelectorAll('[data-settings-page]').forEach((root) => {
    const scrollBox = root.querySelector('[data-scroll]');
    const links = [...root.querySelectorAll('[data-nav]')];
    const blocks = [...root.querySelectorAll('[data-block]')];

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = root.querySelector(`#${link.dataset.nav}`);
        if (!target) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollBox.scrollTo({ top: target.offsetTop - 16, behavior: reduced ? 'auto' : 'smooth' });
        links.forEach((l) => l.setAttribute('aria-current', l === link ? 'location' : 'false'));
      });
    });

    scrollBox.addEventListener('scroll', () => {
      const top = scrollBox.scrollTop + 48;
      let activeId = links[0].dataset.nav;
      links.forEach((l) => {
        const el = root.querySelector(`#${l.dataset.nav}`);
        if (el && el.offsetTop <= top) activeId = l.dataset.nav;
      });
      links.forEach((l) => {
        if (l.dataset.nav === activeId) l.setAttribute('aria-current', 'location');
        else l.removeAttribute('aria-current');
      });
    }, { passive: true });

    blocks.forEach((block) => {
      const dirty = block.querySelector('[data-dirty]');
      const saveBtn = block.querySelector('[data-save]');
      const msg = block.querySelector('[data-msg]');
      block.querySelectorAll('[data-track]').forEach((input) => {
        input.addEventListener('input', () => {
          dirty.hidden = false;
          msg.textContent = '';
        });
        input.addEventListener('change', () => {
          dirty.hidden = false;
          msg.textContent = '';
        });
      });
      saveBtn.addEventListener('click', () => {
        dirty.hidden = true;
        msg.textContent = 'Enregistré.';
      });
    });

    const confirmInput = root.querySelector('[data-confirm-input]');
    const deleteBtn = root.querySelector('[data-delete-btn]');
    const dangerMsg = root.querySelector('[data-danger-msg]');

    confirmInput.addEventListener('input', () => {
      deleteBtn.disabled = confirmInput.value.trim() !== 'atelier-nord';
      dangerMsg.textContent = '';
    });
    deleteBtn.addEventListener('click', () => {
      dangerMsg.textContent = 'Suppression simulée confirmée.';
      deleteBtn.disabled = true;
    });
  });
})();
