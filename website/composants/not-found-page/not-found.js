// Page 404 : montre où l'adresse se rompt et propose les pages les plus proches.
document.querySelectorAll('[data-not-found]').forEach((root) => {
  // Plan du site fictif : remplacez par le vôtre.
  const PAGES = [
    ['/', 'Accueil', 'musée'],
    ['/expositions', 'Toutes les expositions', 'exposition programme'],
    ['/expositions/indigo', 'Indigo, la couleur patiente', 'teinture bleu indigo exposition'],
    ['/expositions/dentelles-mecaniques', 'Dentelles mécaniques', 'dentelle métier exposition'],
    ['/visiter/billets', 'Billets et tarifs', 'billet prix réservation entrée'],
    ['/visiter/horaires', 'Horaires et accès', 'ouverture venir adresse train'],
    ['/ateliers', 'Ateliers de tissage', 'atelier enfant stage métier'],
    ['/collections', 'Collections', 'objets archives échantillons'],
  ];
  const q = (s) => root.querySelector(s);
  const fold = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const words = (s) => fold(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !/^\d+$/.test(w));
  // En production, retirez data-path : l'adresse réelle est utilisée.
  const path = root.dataset.path || location.pathname;
  const parts = path.split('/').filter(Boolean);

  const item = ([url, name]) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + url;
    a.append(Object.assign(document.createElement('b'), { textContent: name }), Object.assign(document.createElement('span'), { textContent: url }));
    li.append(a);
    return li;
  };

  let broken = false, first = true;
  const steps = [['Accueil', '/', true]];
  parts.forEach((part, i) => {
    const url = '/' + parts.slice(0, i + 1).join('/');
    const known = !broken && PAGES.some((p) => p[0] === url);
    if (!known) broken = true;
    steps.push([part, url, known]);
  });
  q('[data-thread]').replaceChildren(...steps.map(([label, url, known]) => {
    const li = document.createElement('li');
    const el = document.createElement(known ? 'a' : 'span');
    if (known) el.href = '#' + url;
    el.append(Object.assign(document.createElement('b'), { textContent: label }), Object.assign(document.createElement('small'), { textContent: known ? 'existe' : 'introuvable' }));
    if (!known) {
      li.className = first ? 'is-missing is-break' : 'is-missing';
      first = false;
    }
    li.append(el);
    return li;
  }));

  const asked = words(path);
  const score = (p) => words(`${p[0]} ${p[1]} ${p[2]}`).filter((w) => asked.some((a) => a.startsWith(w) || w.startsWith(a))).length;
  const guesses = PAGES.slice(1).map((p) => [p, score(p)]).filter(([, s]) => s).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([p]) => p);
  q('[data-guesses]').replaceChildren(...(guesses.length ? guesses : PAGES.slice(1, 4)).map(item));

  const input = q('#nf-q');
  input.addEventListener('input', () => {
    const text = fold(input.value.trim());
    const found = text ? PAGES.filter((p) => fold(p.join(' ')).includes(text)) : [];
    q('[data-results]').replaceChildren(...found.map(item));
    q('[data-count]').textContent = !text ? '' : found.length ? `${found.length} page${found.length > 1 ? 's' : ''} trouvée${found.length > 1 ? 's' : ''}` : 'Aucune page avec ce mot. Essayez « billets » ou « atelier ».';
  });
  q('form').addEventListener('submit', (e) => { e.preventDefault(); q('[data-results] a')?.focus(); });
});
