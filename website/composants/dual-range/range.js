document.querySelectorAll('[data-range]').forEach((root) => {
  const min = Number(root.dataset.min);
  const max = Number(root.dataset.max);
  const step = Number(root.dataset.step);
  const values = JSON.parse(root.querySelector('.rng-data').textContent);
  const sliders = {};
  const fields = {};
  for (const key of ['low', 'high']) {
    sliders[key] = root.querySelector('[data-bound="' + key + '"]');
    fields[key] = root.querySelector('[data-field="' + key + '"]');
    Object.assign(sliders[key], { min, max, step });
    sliders[key].value = sliders[key].getAttribute('value');
  }
  const headline = root.querySelector('[role="status"]');
  const hint = root.querySelector('.rng-hint');
  const rail = root.querySelector('.rng-rail');
  const chart = root.querySelector('.rng-chart');
  const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

  const counts = [];
  for (let from = min; from < max; from += step) {
    const last = from + step >= max;
    counts.push({ from, n: values.filter((v) => v >= from && (v < from + step || (last && v <= max))).length });
  }
  const top = Math.max(...counts.map((c) => c.n));
  const bars = counts.map((c) => {
    const bar = document.createElement('span');
    bar.style.height = Math.max(3, 100 * c.n / top) + '%';
    chart.append(bar);
    return bar;
  });

  function render() {
    const low = sliders.low.valueAsNumber;
    const high = sliders.high.valueAsNumber;
    const found = values.filter((v) => v >= low && v <= high).length;
    headline.textContent = (found === 0 ? 'Aucun logement' : found === 1 ? '1 logement' : found + ' logements')
      + ' de ' + euros.format(low) + ' à ' + euros.format(high);
    root.style.setProperty('--rng-from', (low - min) / (max - min));
    root.style.setProperty('--rng-to', (high - min) / (max - min));
    bars.forEach((bar, i) => bar.classList.toggle('is-in', counts[i].from >= low && counts[i].from < high));
    sliders.low.setAttribute('aria-valuetext', euros.format(low));
    sliders.high.setAttribute('aria-valuetext', euros.format(high));
    fields.low.value = low;
    fields.high.value = high;
    // Quand les deux poignées se touchent au bord droit, celle du minimum doit rester saisissable.
    sliders.low.style.zIndex = low > (min + max) / 2 ? 2 : 1;
    sliders.high.style.zIndex = 1;
  }
  function set(key, value, explain) {
    const other = key === 'low' ? sliders.high.valueAsNumber : sliders.low.valueAsNumber;
    let next = Math.min(max, Math.max(min, Math.round(value / step) * step));
    next = key === 'low' ? Math.min(next, other) : Math.max(next, other);
    sliders[key].value = next;
    hint.textContent = explain && next !== value ? 'Ajusté à ' + euros.format(next) + ' : pas de 50 €, minimum sous le maximum.' : '';
    render();
  }
  for (const key of ['low', 'high']) {
    sliders[key].addEventListener('input', () => set(key, sliders[key].valueAsNumber));
    fields[key].addEventListener('change', () => {
      const typed = Number(fields[key].value.replace(/[^\d]/g, ''));
      if (fields[key].value.trim() === '' || Number.isNaN(typed)) { render(); hint.textContent = 'Saisissez un montant en chiffres.'; return; }
      set(key, typed, true);
    });
  }
  // Un appui sur le rail déplace la poignée la plus proche.
  rail.addEventListener('pointerdown', (e) => {
    if (e.target.matches('input')) return;
    const box = rail.getBoundingClientRect();
    const value = min + (max - min) * Math.min(1, Math.max(0, (e.clientX - box.left - 22) / (box.width - 44)));
    const key = Math.abs(value - sliders.low.valueAsNumber) <= Math.abs(value - sliders.high.valueAsNumber) ? 'low' : 'high';
    set(key, value);
  });
  render();
});
