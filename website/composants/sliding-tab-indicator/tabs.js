/* Indicateur d'onglet qui glisse — sans dépendance. Motif d'onglets ARIA (activation manuelle) :
   flèches gauche/droite, Début et Fin pour se déplacer, Entrée ou Espace pour activer, clic ou appui au doigt. */
(() => {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const list = root.querySelector('[role="tablist"]');
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const indicator = document.createElement('span');
    indicator.className = 'tabs-indicator no-anim';
    indicator.setAttribute('aria-hidden', 'true');
    list.append(indicator);

    function place() {
      const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true') || tabs[0];
      indicator.style.setProperty('--tabs-x', `${t.offsetLeft}px`);
      indicator.style.setProperty('--tabs-w', (t.offsetWidth / 100).toFixed(4));
    }
    function select(tab, focus) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      place();
    }
    list.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t, false); });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
      if (next !== undefined) { e.preventDefault(); tabs[next].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(tabs[i], true); }
    });
    new ResizeObserver(place).observe(list);
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => indicator.classList.remove('no-anim'))); // pas d'animation au premier affichage
  });
})();
