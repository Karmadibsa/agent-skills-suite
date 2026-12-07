/* Badge de fraîcheur — Intl.RelativeTimeFormat en français, états nets et bouton Actualiser. */
(() => {
  const rtf = typeof Intl !== 'undefined' && Intl.RelativeTimeFormat
    ? new Intl.RelativeTimeFormat('fr', { numeric: 'auto' })
    : null;

  const formatAge = (min) => {
    if (min < 1) return "à l'instant";
    if (!rtf) return min < 60 ? `il y a ${min} min` : `il y a ${Math.round(min / 60)} h`;
    return min < 60 ? rtf.format(-min, 'minute') : rtf.format(-Math.round(min / 60), 'hour');
  };

  document.querySelectorAll('[data-freshness]').forEach((bar) => {
    const badge = bar.querySelector('[data-fresh-badge]');
    const label = bar.querySelector('[data-fresh-label]');
    const btn = bar.querySelector('[data-fresh-refresh]');
    const live = bar.querySelector('[data-fresh-live]');
    if (!badge || !label || !btn) return;

    const render = (ageMin, announce) => {
      const state = ageMin <= 10 ? 'fresh' : ageMin <= 60 ? 'aging' : 'stale';
      const prefix = state === 'fresh' ? 'À jour' : state === 'aging' ? 'À vérifier' : 'Périmé';
      badge.dataset.state = state;
      const text = `${prefix} · ${formatAge(ageMin)}`;
      label.textContent = text;
      badge.title = `Dernière synchronisation : ${new Date(Date.now() - ageMin * 60000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
      if (announce && live) live.textContent = `Données actualisées : ${text}`;
    };

    render(Number(bar.dataset.ageMin) || 0, false);
    btn.addEventListener('click', () => {
      bar.dataset.ageMin = '0';
      render(0, true);
    });
  });
})();
