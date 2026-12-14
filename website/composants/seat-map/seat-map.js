document.querySelectorAll('[data-seats]').forEach((section) => {
  const map = section.querySelector('.seats-map');
  const taken = new Set(map.dataset.taken.split(' '));
  const price = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  for (const row of map.dataset.rows.split(' ')) {
    for (let i = 1; i <= 5; i++) {
      const button = document.createElement('button');
      const id = row + i;
      button.type = 'button';
      button.textContent = id;
      button.disabled = taken.has(id);
      button.setAttribute('aria-label', 'Place ' + id + (button.disabled ? ' occupée' : ''));
      if (!button.disabled) button.setAttribute('aria-pressed', 'false');
      map.append(button);
    }
  }
  map.addEventListener('click', (event) => {
    const seat = event.target.closest('button:enabled');
    if (!seat) return;
    seat.setAttribute('aria-pressed', String(seat.getAttribute('aria-pressed') !== 'true'));
    const selection = [...map.querySelectorAll('[aria-pressed="true"]')].map((s) => s.textContent);
    section.querySelector('[role="status"]').textContent = selection.length
      ? selection.join(', ') + ' pour ' + price.format(selection.length * 8)
      : 'Aucune place choisie';
  });
});
