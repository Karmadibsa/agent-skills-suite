// « Afficher plus » : le nombre est annoncé, la lecture reprend au premier ajout, le rechargement retrouve la place.
// Définissez element.load = async (depuis, combien) => [[date, heure, espèce, lieu, nombre], …].
document.querySelectorAll('[data-load-more]').forEach((root) => {
  const q = (s) => root.querySelector(s);
  const list = q('[data-list]'), button = q('[data-more]'), live = q('[data-live]');
  const step = Number(root.dataset.step) || 10;
  // Données fictives et reproductibles.
  const SPECIES = ['Héron cendré', 'Martin-pêcheur', 'Grèbe huppé', 'Sarcelle d’hiver', 'Busard des roseaux', 'Foulque macroule', 'Bécassine des marais', 'Grande aigrette', 'Bouvreuil pivoine', 'Canard souchet', 'Vanneau huppé', 'Grue cendrée', 'Râle d’eau'];
  const PLACES = ['observatoire nord', 'digue aux saules', 'roselière ouest', 'mare du pont', 'prairie inondée'];
  const all = Array.from({ length: 64 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 11, 20 - Math.floor(i * 0.9)));
    return [date.toISOString().slice(0, 10), `${8 + (i * 5) % 9} h ${String((i * 17) % 60).padStart(2, '0')}`, SPECIES[(i * 5 + 2) % SPECIES.length], PLACES[(i * 3) % PLACES.length], 1 + (i * i * 7) % 23];
  });
  const day = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const demoLoad = async (from, n) => { await new Promise((r) => setTimeout(r, 350)); return all.slice(from, from + n); };
  const total = Number(root.dataset.total) || all.length;
  let shown = 0, busy = false;

  const make = (tag, props) => Object.assign(document.createElement(tag), props);

  function row([date, hour, species, place, n], index) {
    const li = make('li', { tabIndex: -1 });
    li.dataset.row = index + 1;
    const text = make('div', {});
    text.append(make('b', { textContent: species }), make('small', { textContent: `${place} · ${hour}` }));
    const count = make('strong', { textContent: n });
    count.append(make('span', { className: 'lm-sr', textContent: ` individu${n > 1 ? 's' : ''}` }));
    li.append(make('time', { dateTime: date, textContent: day.format(new Date(date)) }), text, count);
    return li;
  }

  function append(rows) {
    if (shown) list.append(make('li', { className: 'lm-lot', textContent: `Observations ${shown + 1} à ${shown + rows.length}` }));
    list.append(...rows.map((r, i) => row(r, shown + i)));
    shown += rows.length;
  }

  function foot() {
    const left = total - shown;
    q('[data-count]').textContent = left ? `${shown} observations sur ${total}` : `Fin du carnet : ${total} observations`;
    q('[data-bar]').style.transform = `scaleX(${shown / total})`;
    button.hidden = !left;
    button.textContent = `Afficher ${Math.min(step, left)} de plus`;
  }

  button.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Chargement…';
    const first = shown + 1;
    let rows = null;
    try { rows = await (root.load || demoLoad)(shown, step); } catch { /* traité ci-dessous */ }
    busy = false;
    button.removeAttribute('aria-disabled');
    if (!rows?.length) {
      button.textContent = 'Échec du chargement. Réessayer';
      live.textContent = 'Le chargement a échoué. La liste affichée reste en place.';
      return;
    }
    // La page ne bouge pas : les ajouts prennent la place du bouton.
    const y = scrollY;
    append(rows);
    foot();
    scrollTo({ top: y, behavior: 'instant' });
    list.querySelector(`[data-row="${first}"]`).focus({ preventScroll: true });
    live.textContent = `${rows.length} observations ajoutées, ${shown} sur ${total}.`;
    history.replaceState({ ...history.state, shown }, '');
  });

  // Rechargement ou retour sur la page : même quantité, donc même position.
  const restore = Math.min(total, Math.max(step, history.state?.shown || step));
  for (let from = 0; from < restore; from += step) append(all.slice(from, from + Math.min(step, restore - from)));
  foot();
});
